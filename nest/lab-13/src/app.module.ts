import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { StudentController } from './a1_a2_student/student.controller';
import { FacultyController } from './c3_faculty/faculty.controller';
import { ProductController } from './c1_product/product.controller';
import { CartController } from './c2_cart/cart.controller';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'lab-13',
    }),
  ],
  controllers: [AppController, StudentController, FacultyController, ProductController, CartController],
  providers: [AppService],
})
export class AppModule {}
