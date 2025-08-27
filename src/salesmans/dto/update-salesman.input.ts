import { CreateSalesmanInput } from './create-salesman.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateSalesmanInput extends PartialType(CreateSalesmanInput) {
}
