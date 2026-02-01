import { Controller, Get, Inject } from '@nestjs/common';
import { AppService } from './app.service';
import { ClientProxy, MessagePattern, Payload } from '@nestjs/microservices';
import {
  NOTIFICATION_SERVICE_RABBITMQ,
  PAYMENTS_SERVICE_RABBITMQ,
} from '../constants';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    @Inject(PAYMENTS_SERVICE_RABBITMQ)
    private readonly paymentsClient: ClientProxy,
    @Inject(NOTIFICATION_SERVICE_RABBITMQ)
    private readonly notificationsClient: ClientProxy,
  ) {}

  @Get()
  getData() {
    return this.appService.getData();
  }

  @MessagePattern('order_created')
  handleOrderCreated(@Payload() order: any) {
    console.log('Order created event received:', order);

    this.paymentsClient.emit('process_payment', order);
    this.notificationsClient.emit('send_notification', {
      message: `Your order with ID ${order.id} has been created.`,
      orderId: order.id,
    });
  }
}
