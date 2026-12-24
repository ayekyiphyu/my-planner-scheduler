import { Injectable, BadRequestException, Logger } from '@nestjs/common';
import { CreateOrderDto, EphemeralOrder } from '@planner/shared';
import { ProductsService } from '../products/products.service';
import { OrdersService } from '../orders/orders.service';
import { NotificationsService } from '../notifications/notifications.service';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const PAYPAY = require('@paypayopa/paypayopa-sdk-node');

@Injectable()
export class PaymentsService {
  private readonly logger = new Logger(PaymentsService.name);

  constructor(
    private readonly productsService: ProductsService,
    private readonly ordersService: OrdersService,
    private readonly notificationsService: NotificationsService,
  ) {
    if (process.env.PAYPAY_API_KEY && process.env.PAYPAY_API_SECRET) {
      PAYPAY.Configure({
        clientId: process.env.PAYPAY_API_KEY,
        clientSecret: process.env.PAYPAY_API_SECRET,
        merchantId: process.env.PAYPAY_MERCHANT_ID,
        productionMode: process.env.PAYPAY_PRODUCTION === 'true',
      });
    }
  }

  async createCheckoutSession(dto: CreateOrderDto): Promise<{
    merchantPaymentId: string;
    redirectUrl: string;
    mode: string;
  }> {
    if (!dto.items || dto.items.length === 0) {
      throw new BadRequestException('Cart cannot be empty');
    }

    const resolvedItems = dto.items.map((item) => {
      const product = this.productsService.findById(item.productId);
      if (!product) {
        throw new BadRequestException(`Unknown product: ${item.productId}`);
      }
      return {
        productId: product.id,
        name: product.name,
        priceJpy: product.priceJpy,
        quantity: Math.max(1, item.quantity),
      };
    });

    const totalAmountJpy = resolvedItems.reduce(
      (sum, item) => sum + item.priceJpy * item.quantity,
      0,
    );

    const merchantPaymentId = `ord_2027_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const now = new Date();
    const expiresAt = new Date(now.getTime() + 48 * 60 * 60 * 1000);
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';

    const order: EphemeralOrder = {
      merchantPaymentId,
      status: 'PENDING',
      customerName: dto.customerName,
      customerEmail: dto.customerEmail,
      shippingAddress: dto.postalCode
        ? {
            postalCode: dto.postalCode,
            prefecture: dto.prefecture || '',
            addressLine: dto.addressLine || '',
          }
        : undefined,
      items: resolvedItems,
      totalAmountJpy,
      emailSent: false,
      createdAt: now.toISOString(),
      expiresAt: expiresAt.toISOString(),
    };

    const paymentMode = process.env.PAYMENT_MODE || 'mock';

    // Phase 1: Mock checkout before PayPay merchant approval
    if (paymentMode !== 'paypay') {
      order.status = 'COMPLETED';
      order.paypayPaymentId = `mock_pp_${Date.now()}`;
      await this.ordersService.saveEphemeralOrder(order);
      await this.fulfillOrderIdempotent(merchantPaymentId);

      return {
        merchantPaymentId,
        redirectUrl: `${frontendUrl}/order/success?orderId=${merchantPaymentId}`,
        mode: 'mock',
      };
    }

    // Phase 2: Live PayPay Web Cashier / QR Code creation
    const payload = {
      merchantPaymentId,
      amount: {
        amount: totalAmountJpy,
        currency: 'JPY',
      },
      codeType: 'ORDER_QR',
      orderDescription: '2027 Calendar Planner',
      isAuthorization: false,
      redirectUrl: `${frontendUrl}/order/success?orderId=${merchantPaymentId}`,
      redirectType: 'WEB_LINK',
    };

    const response = await PAYPAY.QRCodeCreate(payload);
    const webUrl = response?.BODY?.data?.url;

    if (!webUrl) {
      this.logger.error('PayPay QRCodeCreate failed', response?.BODY);
      throw new BadRequestException('Failed to initialize PayPay payment');
    }

    order.paypayUrl = webUrl;
    await this.ordersService.saveEphemeralOrder(order);

    return {
      merchantPaymentId,
      redirectUrl: webUrl,
      mode: 'paypay',
    };
  }

  async handlePayPayWebhook(body: Record<string, any>): Promise<{ ok: boolean }> {
    const merchantPaymentId = body?.merchant_order_id || body?.merchantPaymentId;
    const state = body?.state;

    if (!merchantPaymentId) {
      return { ok: true };
    }

    if (state === 'COMPLETED') {
      await this.ordersService.updateOrder(merchantPaymentId, {
        status: 'COMPLETED',
        paypayPaymentId: body?.payment_id,
      });
      await this.fulfillOrderIdempotent(merchantPaymentId);
    } else if (state === 'FAILED' || state === 'EXPIRED') {
      await this.ordersService.updateOrder(merchantPaymentId, {
        status: state,
      });
    }

    return { ok: true };
  }

  private async fulfillOrderIdempotent(merchantPaymentId: string): Promise<void> {
    const order = await this.ordersService.getOrder(merchantPaymentId);
    if (!order || order.emailSent) {
      return;
    }
    await this.notificationsService.sendOrderEmails(order);
    await this.ordersService.updateOrder(merchantPaymentId, { emailSent: true });
  }
}
