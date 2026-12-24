import { Injectable, Logger } from '@nestjs/common';
import { Resend } from 'resend';
import { EphemeralOrder } from '@planner/shared';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);
  private readonly resend: Resend | null;

  constructor() {
    this.resend = process.env.RESEND_API_KEY
      ? new Resend(process.env.RESEND_API_KEY)
      : null;
  }

  async sendOrderEmails(order: EphemeralOrder): Promise<void> {
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
    const itemLines = order.items
      .map((i) => `<li>${i.name} × ${i.quantity} — ¥${(i.priceJpy * i.quantity).toLocaleString()}</li>`)
      .join('');

    const customerHtml = `
      <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; color: #1c1917;">
        <h2>ご注文ありがとうございます (Order Confirmed)</h2>
        <p>${order.customerName} 様</p>
        <p>2027 Calendar Planner のご購入ありがとうございます。PayPayでのお支払いが完了しました。</p>
        <p><strong>注文番号 (Order ID):</strong> ${order.merchantPaymentId}</p>
        <ul>${itemLines}</ul>
        <p><strong>合計金額 (税込):</strong> ¥${order.totalAmountJpy.toLocaleString()}</p>
        <p style="margin: 24px 0;">
          <a href="${frontendUrl}/planner" style="background:#1c1917;color:#fff;padding:12px 20px;text-decoration:none;border-radius:6px;">
            2027 Planner &amp; ダウンロードページを開く
          </a>
        </p>
        <p style="font-size: 12px; color: #78716c;">
          ※プライバシー保護のため、注文データは48時間後に自動削除されます。
        </p>
      </div>
    `;

    if (!this.resend) {
      this.logger.log(
        `[SIMULATED EMAIL] Sent confirmation for ${order.merchantPaymentId} to ${order.customerEmail}`,
      );
      return;
    }

    const from = process.env.EMAIL_FROM || 'orders@example.com';
    const merchantEmail = process.env.MERCHANT_NOTIFY_EMAIL;

    await this.resend.emails.send({
      from,
      to: order.customerEmail,
      subject: `【2027 Planner】ご注文完了のお知らせ (${order.merchantPaymentId})`,
      html: customerHtml,
    });

    if (merchantEmail) {
      await this.resend.emails.send({
        from,
        to: merchantEmail,
        subject: `[New PayPay Order] ${order.merchantPaymentId} — ¥${order.totalAmountJpy.toLocaleString()}`,
        html: `<p>New paid order from ${order.customerName} (${order.customerEmail})</p><ul>${itemLines}</ul>`,
      });
    }
  }
}
