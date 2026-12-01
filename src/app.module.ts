import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { EquipmentsModule } from './equipments/equipments.module.js';
import { MenusModule } from './menus/menus.module.js';
import { BookingsModule } from './bookings/bookings.module.js';

@Module({
  imports: [EquipmentsModule, MenusModule, BookingsModule],   // เอา BooksModule ออก
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}