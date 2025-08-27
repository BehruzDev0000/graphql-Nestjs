import { Resolver, Query, Mutation, Args, Int, ResolveField, Parent } from '@nestjs/graphql';
import { SalesmansService } from './salesmans.service';
import { Salesman } from './entities/salesman.entity';
import { CreateSalesmanInput } from './dto/create-salesman.input';
import { UpdateSalesmanInput } from './dto/update-salesman.input';
import { ProductsService } from '../products/products.service';
import { Product } from '../products/entities/product.entity';

@Resolver(() => Salesman)
export class SalesmansResolver {
  constructor(
    private readonly salesmansService: SalesmansService,
    private readonly productService:ProductsService
    ) {}

  @Mutation(() => Salesman)
  createSalesman(@Args('createSalesmanInput') createSalesmanInput: CreateSalesmanInput) {
    return this.salesmansService.create(createSalesmanInput);
  }

  @Query(() => [Salesman], { name: 'salesmans' })
  findAll() {
    return this.salesmansService.findAll();
  }

  @Query(() => Salesman, { name: 'salesman' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.salesmansService.findOne(id);
  }

  @Mutation(() => Salesman)
  updateSalesman(
    @Args('id',{type:()=>Int})id:number,
    @Args('updateSalesmanInput') updateSalesmanInput: UpdateSalesmanInput) {
    return this.salesmansService.update(id, updateSalesmanInput);
  }

  @Mutation(() => Salesman)
  removeSalesman(@Args('id', { type: () => Int }) id: number) {
    return this.salesmansService.remove(id);
  }
@ResolveField(() => [Product], { name: 'products' })
getProducts(@Parent() salesman: Salesman) {
  return this.productService.findOne(salesman.id);
}

}