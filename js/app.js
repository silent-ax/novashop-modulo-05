"use strict";

(() => {
  document.addEventListener("DOMContentLoaded", () => {
    init();
  });

  const productList = document.querySelector("[data-js='product-list']");
  const productItemTemplate = document.querySelector(
    "[data-js='product-item-template']",
  );
  const cartItems = document.querySelector("[data-js='cart-items']");
  const cartItemTemplate = document.querySelector(
    "[data-js='cart-item-template']",
  );
  const cartCount = document.querySelector("[data-js='cart-count']");
  const headerCartCount = document.querySelector(
    "[data-js='header-cart-count']",
  );

  const currencyFormatter = new Intl.NumberFormat("es-PE", {
    style: "currency",
    currency: "PEN",
  });

  const products = new Map([
    [1, { id: 1, name: "Teclado", price: 80 }],
    [2, { id: 2, name: "Audifonos", price: 60 }],
    [3, { id: 3, name: "Mouse", price: 70 }],
  ]);

  const cart = new Map();

  function addProduct(productId) {
    const product = products.get(productId);

    if (!product) return;

    cart.set(productId, product);
  }

  function removeProduct(productId) {
    const productExists = products.has(productId);

    if (!productExists) return;

    cart.delete(productId);
  }

  function formatCurrency(value) {
    return currencyFormatter.format(value);
  }

  function createProductItem(product) {
    const item = productItemTemplate.content.firstElementChild.cloneNode(true);

    const productItem = item.querySelector("[data-product-id]");
    const productName = item.querySelector("[data-product-item='name']");
    const productPrice = item.querySelector("[data-product-item='price']");
    const productAddButton = item.querySelector("[data-product-item='button']");

    productItem.dataset.productId = product.id;

    productName.textContent = product.name;
    productPrice.value = product.price;
    productPrice.textContent = formatCurrency(product.price);

    productAddButton.setAttribute(
      "aria-label",
      `Agregar ${product.name} al carrito`,
    );
    return item;
  }

  function createCartItem(product) {
    const cartItem = cartItemTemplate.content.firstElementChild.cloneNode(true);

    const cartItemName = cartItem.querySelector("[data-cart-item='name']");
    const cartItemPrice = cartItem.querySelector("[data-cart-item='price']");
    const cartItemRemoveButton = cartItem.querySelector(
      "[data-cart-item='button']",
    );

    cartItemName.textContent = product.name;

    cartItemPrice.value = product.price;
    cartItemPrice.textContent = formatCurrency(product.price);

    cartItemRemoveButton.dataset.cartItemId = product.id;

    cartItemRemoveButton.setAttribute(
      "aria-label",
      `Eliminar ${product.name} del carrito`,
    );

    return cartItem;
  }

  function renderCartItems(cart, cartItems, cartCount, headerCartCount) {
    cartCount.textContent = `${cart.size} productos`;
    headerCartCount.textContent = cart.size;

    if (cart.size === 0) {
      const message = document.createElement("li");

      message.className = "cart__empty-message";
      message.textContent = "Tu carrito está vacío";

      cartItems.replaceChildren(message);

      return;
    }

    const items = cart.values().map(createCartItem);

    cartItems.replaceChildren(...items);
  }

  function renderProducts(products, productList) {
    const productItems = products.values().map(createProductItem);

    productList.replaceChildren(...productItems);
  }

  productList.addEventListener("click", (e) => {
    const button = e.target.closest("[data-product-item='button']");

    if (!button) return;

    const product = button.closest("[data-product-id]");

    const productId = Number(product.dataset.productId);

    addProduct(productId);

    renderCartItems(cart, cartItems, cartCount, headerCartCount);
  });

  cartItems.addEventListener("click", (e) => {
    const button = e.target.closest("[data-cart-item='button']");

    if (!button) return;

    const productId = Number(button.dataset.cartItemId);

    removeProduct(productId);

    renderCartItems(cart, cartItems, cartCount, headerCartCount);
  });

  function init() {
    renderProducts(products, productList);
    renderCartItems(cart, cartItems, cartCount, headerCartCount);
  }
})();
