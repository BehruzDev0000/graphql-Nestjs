import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductInput } from './dto/create-product.input';
import { UpdateProductInput } from './dto/update-product.input';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductsService {
  private  products:Product[]=[]
  private  lastId=0

  create(createProductInput: CreateProductInput) {
   const newProduct:Product={
    id:this.lastId+1,
    ...createProductInput
   }
   this.products.push(newProduct)
  }

  findAll() {
    return this.products
  }

  findOne(id: number) {
    const product=this.products.find((p)=>p.id===id)
    if(!product){
      throw new NotFoundException('Product not found')
    }
    return product
  }

  update(id: number, updateProductInput: UpdateProductInput) {
  const product = this.findOne(id);
  if(!product){
    throw new NotFoundException('Product not found')
  }
  Object.assign(product, updateProductInput);
  return product;}

  remove(id: number) {
    const product=this.products.findIndex((p)=>p.id===id)
    if(!product){
      throw new NotFoundException('Product not found')
    }
    this.products.splice(product,1)
  }
}
