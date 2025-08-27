import { Module } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CategoriesResolver } from './categories.resolver';
import { ProductsModule } from 'src/products/products.module';

@Module({
  providers: [CategoriesResolver, CategoriesService],
  imports:[ProductsModule],
  exports:[CategoriesService]
})
export class CategoriesModule {}
