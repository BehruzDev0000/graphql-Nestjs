import { ObjectType, Field, Int, Float } from '@nestjs/graphql';
import {Category} from './../../categories/entities/category.entity'
import {Salesman} from '../../salesmans/entities/salesman.entity'
@ObjectType()
export class Product {
  @Field(() => Int)
  id: number;

  @Field()
  name:string

  @Field(()=>Float)
  price:number

  @Field(()=>Int)
  quantity:number

  @Field()
  color:string

  @Field(()=>Int)
  category_id:number

  @Field(()=>Category)
  categories?:Category

  @Field(()=>Int)
  salesman_id:number

  @Field(()=>Salesman)
  salesmans?:Salesman
}
