export function calculateTax(price: number, category: string): number {
    const standardTax = 4.75 / 100;
    const groceriesTax = 3 / 100;

    const taxRate = category.toLowerCase() === 'groceries' ? groceriesTax : standardTax;
    return price * taxRate;
}
