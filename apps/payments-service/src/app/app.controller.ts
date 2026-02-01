import { Controller, Get, Inject } from '@nestjs/common';
import { AppService } from './app.service';
import { ClientProxy, MessagePattern, Payload } from '@nestjs/microservices';
import { NOTIFICATIONS_SERVICE_RABBITMQ } from '../constants';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    @Inject(NOTIFICATIONS_SERVICE_RABBITMQ)
    private readonly client: ClientProxy,
  ) {}

  @Get()
  getData() {
    return this.appService.getData();
  }

  @MessagePattern('process_payment')
  handleProcessPayment(@Payload() order: any) {
    console.log('Processing payment for order:', order);

    this.client.emit('payment_processed', {
      orderId: order.id,
      status: 'paid',
    });
  }
}
