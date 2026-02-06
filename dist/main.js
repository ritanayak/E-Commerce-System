// src/main.ts
import { fetchProducts } from './services/apiService.js';
import { Product } from './models/Product.js';
import { handleError } from './utils/errorHandler.js';
try {
    const productsData = await fetchProducts();
    const products = productsData.map((data) => new Product(data));
    products.forEach(p => p.displayDetails());
}
catch (error) {
    handleError(error);
}
//# sourceMappingURL=main.js.map