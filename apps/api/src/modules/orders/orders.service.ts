import { Injectable, Logger } from '@nestjs/common';
import { Redis } from '@upstash/redis';
import { EphemeralOrder } from '@planner/shared';

// 48 hours TTL in seconds — no permanent customer database is maintained
const ORDER_TTL_SECONDS = 60 * 60 * 48;

@Injectable()
export class OrdersService {
  private readonly logger = new Logger(OrdersService.name);
  private readonly redis: Redis | null;
  private readonly memoryFallback = new Map<string, EphemeralOrder>();

  constructor() {
    if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
      this.redis = new Redis({
        url: process.env.UPSTASH_REDIS_REST_URL,
        token: process.env.UPSTASH_REDIS_REST_TOKEN,
      });
    } else {
      this.redis = null;
      this.logger.warn(
        'Upstash Redis env vars not set — using in-memory ephemeral store for local development.',
      );
    }
  }

  private key(merchantPaymentId: string): string {
    return `order:${merchantPaymentId}`;
  }

  async saveEphemeralOrder(order: EphemeralOrder): Promise<void> {
    if (this.redis) {
      await this.redis.set(this.key(order.merchantPaymentId), JSON.stringify(order), {
        ex: ORDER_TTL_SECONDS,
      });
    } else {
      this.memoryFallback.set(order.merchantPaymentId, order);
    }
  }

  async getOrder(merchantPaymentId: string): Promise<EphemeralOrder | null> {
    if (this.redis) {
      const raw = await this.redis.get<string | EphemeralOrder>(this.key(merchantPaymentId));
      if (!raw) return null;
      return typeof raw === 'string' ? (JSON.parse(raw) as EphemeralOrder) : raw;
    }
    return this.memoryFallback.get(merchantPaymentId) ?? null;
  }

  async updateOrder(
    merchantPaymentId: string,
    patch: Partial<EphemeralOrder>,
  ): Promise<EphemeralOrder | null> {
    const existing = await this.getOrder(merchantPaymentId);
    if (!existing) return null;
    const updated: EphemeralOrder = { ...existing, ...patch };
    await this.saveEphemeralOrder(updated);
    return updated;
  }
}
