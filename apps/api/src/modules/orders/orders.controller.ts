import { Controller, Get, Param, NotFoundException } from '@nestjs/common';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get(':merchantPaymentId')
  async getOrderStatus(@Param('merchantPaymentId') merchantPaymentId: string) {
    const order = await this.ordersService.getOrder(merchantPaymentId);
    if (!order) {
      throw new NotFoundException('Order not found or temporary 48h record has expired.');
    }
    return order;
  }
}
