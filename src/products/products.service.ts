import { Injectable } from '@nestjs/common';

interface Product {
	id: number;
	name: string;
	quantity: number;
}

@Injectable()
export class ProductsService {
    private products = [
        {id: 1, name: 'poire', quantity: 5},
        {id: 2, name: 'pomme', quantity: 8},
        {id: 3, name: 'carotte', quantity: 10},
    ];

    findAll(): Product [] {
        return this.products;
    }

    findOne(id: number) {
    	return this.products.find(item => item.id === id);
    }

	create(data: { name: string, quantity: number }) : Product {
		const lastProduct = this.products[this.products.length - 1];
		const nextId = lastProduct ? lastProduct.id + 1 : 1;
		const newProduct: Product = {
			id: nextId,
			...data
		}; 
		this.products.push(newProduct);
		return newProduct;
	}

	delete(id: number) {
		this.products = this.products.filter(item => item.id !== id);
		return { deleted: true}
	}

	update(id: number, data: { name: string, quantity: number }) : Product | null {
		const index = this.products.findIndex(i => i.id === id);

		if (index === -1) {
			return null;
		}
		
		const newData : Product = {
			...this.products[index],
			...data
		};
		
		this.products[index] = newData;
		return this.products[index]	
	}
}