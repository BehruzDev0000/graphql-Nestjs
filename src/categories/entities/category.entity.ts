import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Product } from 'src/products/entities/product.entity';

@ObjectType()
export class Category {
  @Field(() => Int)
  id: number;

  @Field(()=>String)
  name:string

  @Field(()=>String)
  description:string

   @Field(()=>[Product],{nullable:true})
    products?:Product[]
}
