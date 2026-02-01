import { Body, Controller, Get, Inject, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { ORDER_SERVICE_RABBITMQ } from '../constants';
import { ClientProxy } from '@nestjs/microservices';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    @Inject(ORDER_SERVICE_RABBITMQ) private readonly client: ClientProxy,
  ) {}

  @Get()
  getData() {
    return this.appService.getData();
  }

  @Post()
  async createOrder(@Body() order: any) {
    this.client.emit('order_created', order);
    return { message: 'Order creation event sent', order };
  }
}
