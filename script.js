document.addEventListener("DOMContentLoaded", function () {
  const products = [
    { id: 1, name: "Product 1", price: 10 },
    { id: 2, name: "Product 2", price: 20 },
    { id: 3, name: "Product 3", price: 30 },
    { id: 4, name: "Product 4", price: 40 },
    { id: 5, name: "Product 5", price: 50 },
    { id: 6, name: "Product 6", price: 60 },
    { id: 7, name: "Product 7", price: 70 },
    { id: 8, name: "Product 8", price: 80 },
    { id: 9, name: "Product 9", price: 90 },
    { id: 10, name: "Product 10", price: 100 },
  ];

  const cart = [];

  const storedCart = localStorage.getItem("cart");
  if (storedCart) {
    cart.push(...JSON.parse(storedCart));
  }

  const productContainer = document.getElementById("productContainer");
  const productList = document.getElementById("productList");
  const cartContainer = document.getElementById("cartContainer");
  const cartList = document.getElementById("cartList");
  const total = document.getElementById("total");
  const checkoutButton = document.getElementById("checkout");
  const cartTotal = document.getElementById("total");

  products.forEach((product) => {
    const li = document.createElement("li");
    li.innerHTML = `${product.name} - $${product.price}`;
    const addBtn = document.createElement("button");
    addBtn.innerHTML = `Add to Cart`;
    addBtn.dataset.productId = product.id;
    li.appendChild(addBtn);
    productList.appendChild(li);
    addBtn.addEventListener("click", (e) => {
      const id = parseInt(e.target.dataset.productId);
      addToCart(id);
    });
  });

  function addToCart(id) {
    const product = products.find((p) => p.id === id);
    if (product) {
      cart.push(product);
      // console.log(product);

      updateCartDisplay();
      localStorage.setItem("cart", JSON.stringify(cart));
    }
  }
  function updateCartDisplay() {
    cartList.innerHTML = "";
    cart.forEach((product) => {
      const li = document.createElement("li");
      li.textContent = `${product.name} - $${product.price}`;
      cartList.appendChild(li);
      console.log(cartList);
    });
    const totalPrice = cart.reduce((sum, product) => sum + product.price, 0);
    total.textContent = `Total: $${totalPrice}`;
    checkoutButton.disabled = cart.length === 0;
  }
  checkoutButton.addEventListener("click", () => {
    if (cart.length > 0) {
      alert(
        `Thank you for your purchase! Total amount: $${cart.reduce(
          (sum, p) => sum + p.price,
          0
        )}`
      );
      cart.length = 0; // Clear cart
      updateCartDisplay();
    }
  });
});
