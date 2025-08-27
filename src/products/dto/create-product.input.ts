import { InputType, Int, Field, Float } from '@nestjs/graphql';

@InputType()
export class CreateProductInput {
  @Field(() => Int)
  name:string

  @Field(()=>Float)
  price:number
  
  @Field()
  color:string

  @Field(()=>Int)
  quantity:number

  @Field()
  category_id:number

  @Field()
  salesman_id:number
}
