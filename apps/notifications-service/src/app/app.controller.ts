import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getData() {
    return this.appService.getData();
  }

  @MessagePattern('send_notification')
  handleSendNotification(@Payload() notification: any) {
    console.log('Sending notification:', notification);
  }

  @MessagePattern('payment_processed')
  handlePaymentProcessed(@Payload() paymentInfo: any) {
    console.log('Payment processed event received:', paymentInfo);
  }
}
