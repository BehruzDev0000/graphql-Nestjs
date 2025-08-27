import { InputType, Int, Field } from '@nestjs/graphql';

@InputType()
export class CreateSalesmanInput {
  @Field()
  username!:string

  @Field()
  full_name!:string

  @Field()
  phone!:string

  @Field()
  address!:string

  @Field()
  email!:string
}
