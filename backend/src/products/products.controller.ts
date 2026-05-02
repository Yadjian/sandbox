import { Controller, Get, Post, Delete, Patch, Body, Param } from '@nestjs/common';
import { ProductsService } from './products.service'
import type { Product } from './products.interface'

@Controller('products')
export class ProductsController {
    constructor (private readonly productsService: ProductsService) { }

    @Get()
    findAll(): Product[] {
        return this.productsService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string): Product | undefined {
        return this.productsService.findOne(Number(id));
    }

    @Post()
    create(@Body() product: Omit<Product, 'id'>): Product {
        return this.productsService.create(product);
    }

    @Delete(':id')
    delete(@Param('id') id: string): { deleted: boolean } {
        return this.productsService.delete(Number(id));
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() data: Omit<Product, 'id'>): Product | null {
        return this.productsService.update(Number(id), data);
    }
}
