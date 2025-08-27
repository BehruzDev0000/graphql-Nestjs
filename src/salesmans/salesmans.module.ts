import { Module } from '@nestjs/common';
import { SalesmansService } from './salesmans.service';
import { SalesmansResolver } from './salesmans.resolver';
import { ProductsModule } from './../products/products.module';

@Module({
  providers: [SalesmansResolver, SalesmansService],
  exports:[SalesmansService],
  imports:[ProductsModule]
})
export class SalesmansModule {}
