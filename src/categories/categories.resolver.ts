import { Resolver, Query, Mutation, Args, Int, ResolveField, Parent } from '@nestjs/graphql';
import { CategoriesService } from './categories.service';
import { Category } from './entities/category.entity';
import { CreateCategoryInput } from './dto/create-category.input';
import { UpdateCategoryInput } from './dto/update-category.input';
import { ProductsService } from 'src/products/products.service';
import { Product } from 'src/products/entities/product.entity';


@Resolver(() => Category)
export class CategoriesResolver {
  constructor(
    private readonly categoriesService: CategoriesService,
    private readonly productsService:ProductsService
  ) {}

  @Mutation(() => Category)
  createCategory(@Args('createCategoryInput') createCategoryInput: CreateCategoryInput) {
    return this.categoriesService.create(createCategoryInput);
  }

  @Query(() => [Category], { name: 'categories' })
  findAll() {
    return this.categoriesService.findAll();
  }

  @Query(() => Category, { name: 'category' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.categoriesService.findOne(id);
  }

 @Mutation(() => Category)
updateCategory(
  @Args('id', { type: () => Int }) id: number,
  @Args('updateCategoryInput') updateCategoryInput: UpdateCategoryInput,
) {
  return this.categoriesService.update(id, updateCategoryInput);
}


  @Mutation(() => Category)
  removeCategory(@Args('id', { type: () => Int }) id: number) {
    return this.categoriesService.remove(id);
  }
  @ResolveField('owner', () => require('./../categories/entities/category.entity').Category)
  getOwner(@Parent() product: Product) {
    return this.productsService.findOne(product.category_id);
  }
}
