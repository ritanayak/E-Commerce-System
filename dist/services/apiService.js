const response = await fetch('https://dummyjson.com/products?sortBy=title&order=asc');
import { ApiError } from '../utils/errorHandler.js';
const API_URL = 'https://dummyjson.com/products';
export async function fetchProducts() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new ApiError('Failed to fetch products', response.status);
        }
        const data = await response.json();
        return data.products; // DummyJSON API returns { products: [...] }
    }
    catch (error) {
        throw new ApiError(error instanceof Error ? error.message : 'Unknown fetch error');
    }
}
//# sourceMappingURL=apiService.js.map