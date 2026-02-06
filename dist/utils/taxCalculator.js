export function calculateTax(price, category) {
    const standardTax = 4.75 / 100;
    const groceriesTax = 3 / 100;
    const taxRate = category.toLowerCase() === 'groceries' ? groceriesTax : standardTax;
    return price * taxRate;
}
//# sourceMappingURL=taxCalculator.js.map