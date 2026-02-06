const API_URL = 'https://dummyjson.com/products';

const button = document.getElementById('loadProductsBtn');
const container = document.getElementById('productsContainer');

button.addEventListener('click', async () => {
  container.innerHTML = '<p>Loading products...</p>';

  try {
    const response = await fetch(API_URL);
    const data = await response.json();

    container.innerHTML = '';
    data.products.forEach(product => {
      const card = document.createElement('div');
      card.className = 'product-card';

      const discount = product.price * (product.discountPercentage / 100);
      const taxRate = product.category === 'groceries' ? 0.03 : 0.0475;
      const tax = product.price * taxRate;
      const finalPrice = product.price - discount + tax;

      card.innerHTML = `
        <h3>${product.title}</h3>
        <p>${product.description}</p>
        <p><strong>Category:</strong> ${product.category}</p>
        <p><strong>Price:</strong> $${product.price.toFixed(2)}</p>
        <p><strong>Discount:</strong> $${discount.toFixed(2)}</p>
        <p><strong>Tax:</strong> $${tax.toFixed(2)}</p>
        <p class="final-price">Final Price: $${finalPrice.toFixed(2)}</p>
      `;

      container.appendChild(card);
    });
  } catch (error) {
    container.innerHTML = '<p class="error">Failed to load products.</p>';
    console.error(error);
  }
});
