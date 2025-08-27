import { Injectable, NotFoundException } from '@nestjs/common';
import { Category } from './entities/category.entity';
import { CreateCategoryInput } from './dto/create-category.input';
import { UpdateCategoryInput } from './dto/update-category.input';

@Injectable()
export class CategoriesService {
  private categories: Category[] = [];
  private lastId = 0;

  create(createCategoryInput: CreateCategoryInput): Category {
    const category: Category = {
      id: this.lastId++,
      ...createCategoryInput,
    };
    this.categories.push(category);
    return category;
  }

  findAll(): Category[] {
    return this.categories;
  }

  findOne(id: number): Category {
    const category = this.categories.find((c) => c.id === id);
    if (!category) {
      throw new NotFoundException(`Category with ID ${id} not found`);
    }
    return category;
  }

  update(id: number, updateCategoryInput: UpdateCategoryInput): Category {
    const category = this.findOne(id);
    if(!category){
      throw new NotFoundException('Category not found')
    }
    Object.assign(category, updateCategoryInput);
    return category;
  }

  remove(id: number): Category {
    const category = this.findOne(id);
    this.categories = this.categories.filter((c) => c.id !== id);
    return category;
  }
}
