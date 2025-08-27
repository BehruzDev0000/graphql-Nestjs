import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateSalesmanInput } from './dto/create-salesman.input';
import { UpdateSalesmanInput } from './dto/update-salesman.input';
import { Salesman } from './entities/salesman.entity';

@Injectable()
export class SalesmansService {
  private salesmans:Salesman[]=[]
  private lastId=0
  create(createSalesmanInput: CreateSalesmanInput) {
    const newSalesman:Salesman={
      id:this.lastId+1,
      ...createSalesmanInput
    }
    this.salesmans.push(newSalesman)
    return newSalesman
  }

  findAll() {
    return this.salesmans
  }

  findOne(id: number) {
    const salesman=this.salesmans.find((s)=>s.id===id)
    if(!salesman){
      throw new NotFoundException('Salesman not found')
    }
    return salesman
  }

  update(id: number, updateSalesmanInput: UpdateSalesmanInput) {
   const index=this.salesmans.findIndex((s)=>s.id===id)
   if(!index){
    throw new NotFoundException('Salesman not found')
    }
    Object.assign(index, updateSalesmanInput);
    return this.salesmans[index]
  }

  remove(id: number) {
    const index=this.salesmans.findIndex((s)=>s.id===id)
     if(!index){
    throw new NotFoundException('Salesman not found')
    }
    this.salesmans.splice(index,1)
    return {}
  }
}
