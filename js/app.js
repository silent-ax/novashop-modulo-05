"use strict";

(() => {
  document.addEventListener("DOMContentLoaded", () => {
    init();
  });

  const productList = document.querySelector("[data-js='product-list']");
  const productItemTemplate = document.querySelector(
    "[data-js='product-item-template']",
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

  function renderProducts(products, productList) {
    const productItems = products.values().map(createProductItem);

    productList.replaceChildren(...productItems);
  }

  function init() {
    renderProducts(products, productList);
  }
})();
