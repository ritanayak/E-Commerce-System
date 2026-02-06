import { calculateDiscount } from '../utils/discountCalculator.js';
import { calculateTax } from '../utils/taxCalculator.js';

export class Product {
    id: number;
    title: string;
    description: string;
    price: number;
    discountPercentage: number;
    category: string;

    constructor(data: any) {
        this.id = data.id;
        this.title = data.title;
        this.description = data.description;
        this.price = data.price;
        this.discountPercentage = data.discountPercentage;
        this.category = data.category;
    }

    displayDetails(): void {
        console.log(`Product ID: ${this.id}`);
        console.log(`Title: ${this.title}`);
        console.log(`Description: ${this.description}`);
        console.log(`Category: ${this.category}`);
        console.log(`Price: $${this.price.toFixed(2)}`);
        console.log(`Discount: ${this.discountPercentage}% ($${calculateDiscount(this.price, this.discountPercentage).toFixed(2)})`);
        console.log(`Tax: $${calculateTax(this.price, this.category).toFixed(2)}`);
        console.log(`Price after Discount & Tax: $${(this.price - calculateDiscount(this.price, this.discountPercentage) + calculateTax(this.price, this.category)).toFixed(2)}`);
        console.log('-------------------------');
    }

    getPriceWithDiscount(): number {
        return this.price - calculateDiscount(this.price, this.discountPercentage);
    }
}
