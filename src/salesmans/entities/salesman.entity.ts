import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Product } from 'src/products/entities/product.entity';

@ObjectType()
export class Salesman {
  @Field(()=>Int)
  id:number
  
  @Field()
  username:string

  @Field()
  full_name:string

  @Field()
  phone:string

  @Field()
  address:string

  @Field()
  email:string

  @Field(()=>[Product],{nullable:true})
  products?:Product[]

}
