import { Controller, Post, Body, HttpCode } from '@nestjs/common';
import { CreateOrderDto } from '@planner/shared';
import { PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('checkout')
  async createCheckout(@Body() dto: CreateOrderDto) {
    return this.paymentsService.createCheckoutSession(dto);
  }

  @Post('webhooks/paypay')
  @HttpCode(200)
  async paypayWebhook(@Body() payload: Record<string, any>) {
    return this.paymentsService.handlePayPayWebhook(payload);
  }
}
