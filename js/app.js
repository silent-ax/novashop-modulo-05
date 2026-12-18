"use strict";

(() => {
  document.addEventListener("DOMContentLoaded", () => {
    initialize();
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
  const headerCart = document.querySelector("[data-js='header-cart']");
  const cartTotal = document.querySelector("[data-js='cart-total']");
  const checkoutButton = document.querySelector("[data-js='checkout-button']");

  const currencyFormatter = new Intl.NumberFormat("es-PE", {
    style: "currency",
    currency: "PEN",
  });

  const products = new Map([
    [1, { id: 1, name: "Teclado", price: 90 }],
    [2, { id: 2, name: "Audífonos", price: 60 }],
    [3, { id: 3, name: "Mouse", price: 85 }],
  ]);

  const cart = new Map();

  function addProduct(productId) {
    const product = products.get(productId);

    if (!product) return;

    const cartItem = cart.get(productId);

    if (cartItem) {
      cartItem.quantity += 1;
      return;
    }

    cart.set(productId, { ...product, quantity: 1 });
  }

  function getCartItemSubtotal(cartItem) {
    return cartItem.price * cartItem.quantity;
  }

  function decreaseProductQuantity(productId) {
    const cartItem = cart.get(productId);

    if (!cartItem || cartItem.quantity <= 1) return;

    cartItem.quantity -= 1;
  }

  function removeProduct(productId) {
    cart.delete(productId);
  }

  function getCartTotal(cart) {
    return cart
      .values()
      .reduce((total, item) => total + getCartItemSubtotal(item), 0);
  }

  function getCartCount(cart) {
    return cart.values().reduce((total, item) => total + item.quantity, 0);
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

    const cartItemQuantity = cartItem.querySelector(
      "[data-cart-item='quantity']",
    );

    const cartItemSubtotal = cartItem.querySelector(
      "[data-cart-item='subtotal']",
    );

    const decreaseButton = cartItem.querySelector(
      "[data-cart-item='decrease']",
    );

    const increaseButton = cartItem.querySelector(
      "[data-cart-item='increase']",
    );

    const quantityGroup = cartItem.querySelector(".cart-item__quantity");

    decreaseButton.disabled = product.quantity <= 1;

    cartItemName.textContent = product.name;

    cartItemPrice.value = product.price;
    cartItemPrice.textContent = formatCurrency(product.price);

    cartItemQuantity.textContent = product.quantity;

    const subtotal = getCartItemSubtotal(product);

    cartItemSubtotal.value = subtotal;
    cartItemSubtotal.textContent = formatCurrency(subtotal);

    cartItem.dataset.cartItemId = product.id;

    cartItemRemoveButton.setAttribute(
      "aria-label",
      `Eliminar ${product.name} del carrito`,
    );

    quantityGroup.setAttribute("aria-label", `Cantidad de ${product.name}`);

    decreaseButton.setAttribute(
      "aria-label",
      `Disminuir cantidad de ${product.name}`,
    );

    increaseButton.setAttribute(
      "aria-label",
      `Aumentar cantidad de ${product.name}`,
    );

    return cartItem;
  }

  function renderCartItems(cart, cartItems) {
    if (cart.size === 0) {
      const message = document.createElement("li");

      message.className = "cart__empty-message";
      message.textContent =
        "Tu carrito está vacío. Agrega un producto para empezar.";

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

  function renderSummary(
    cart,
    cartCount,
    headerCart,
    headerCartCount,
    cartTotal,
    checkoutButton,
  ) {
    const count = getCartCount(cart);
    const total = getCartTotal(cart);

    const productLabel = count === 1 ? "producto" : "productos";

    cartCount.textContent = `${count} ${productLabel}`;
    headerCartCount.textContent = count;

    headerCart.setAttribute(
      "aria-label",
      `Mi carrito: ${count} ${productLabel}`,
    );

    cartTotal.value = total;
    cartTotal.textContent = formatCurrency(total);

    checkoutButton.disabled = count === 0;
  }

  function renderCart(
    cart,
    cartItems,
    cartCount,
    headerCart,
    headerCartCount,
    cartTotal,
    checkoutButton,
  ) {
    renderCartItems(cart, cartItems);
    renderSummary(
      cart,
      cartCount,
      headerCart,
      headerCartCount,
      cartTotal,
      checkoutButton,
    );
  }

  productList.addEventListener("click", (e) => {
    const button = e.target.closest("[data-product-item='button']");

    if (!button) return;

    const product = button.closest("[data-product-id]");

    const productId = Number(product.dataset.productId);

    addProduct(productId);

    renderCart(
      cart,
      cartItems,
      cartCount,
      headerCart,
      headerCartCount,
      cartTotal,
      checkoutButton,
    );
  });

  cartItems.addEventListener("click", (e) => {
    const button = e.target.closest("button[data-cart-item]");

    if (!button) return;

    const cartItem = button.closest("[data-cart-item-id]");

    if (!cartItem) return;

    const productId = Number(cartItem.dataset.cartItemId);
    const action = button.dataset.cartItem;

    const hadFocus = document.activeElement === button;

    switch (action) {
      case "increase":
        console.log("entro");
        addProduct(productId);
        break;
      case "decrease":
        decreaseProductQuantity(productId);
        break;
      case "button":
        removeProduct(productId);

        break;
      default:
        return;
    }
    renderCart(
      cart,
      cartItems,
      cartCount,
      headerCart,
      headerCartCount,
      cartTotal,
      checkoutButton,
    );

    if (hadFocus && action !== "button") {
      const updatedItem = cartItems.querySelector(
        `[data-cart-item-id="${productId}"]`,
      );

      const updatedButton = updatedItem?.querySelector(
        `[data-cart-item="${action}"]`,
      );

      if (updatedButton?.disabled) {
        updatedItem.querySelector("[data-cart-item='increase']")?.focus();
      } else {
        updatedButton?.focus();
      }
    }
  });

  checkoutButton.addEventListener("click", (e) => {
    if (cart.size === 0) return;

    const total = formatCurrency(getCartTotal(cart));

    const confirmed = confirm(`¿Deseas confirmar tu compra por ${total}?`);

    if (!confirmed) return;

    cart.clear();
    renderCart(
      cart,
      cartItems,
      cartCount,
      headerCart,
      headerCartCount,
      cartTotal,
      checkoutButton,
    );

    window.alert("¡Compra realizada correctamente!");
  });

  function initialize() {
    renderProducts(products, productList);

    renderCart(
      cart,
      cartItems,
      cartCount,
      headerCart,
      headerCartCount,
      cartTotal,
      checkoutButton,
    );
  }
})();
