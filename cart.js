let cart = [];
let cartCount =0;
let cartTotal =0;

function addToCart(product) {

  let existingProduct = cart.find(function(item) {
    return item.name === product.name;
  });

  if (existingProduct) {
    existingProduct.quantity++;
  } else {
    cart.push({...product, quantity: 1});
  }
  cartCount++;
  cartTotal += product.price;

  document.querySelector("#count").textContent = cartCount;
  document.querySelector("#total").textContent =
    "Total: " + cartTotal + " ₪";
}
// Show Cart
function showCart() {
  showPage('cart');

  let container = document.querySelector("#cartItems");
  container.innerHTML = "";

  for (let i = 0; i < cart.length; i++) {
    let item = document.createElement("div");

    let img = document.createElement("img");
    img.src = cart[i].image;
    img.width = 120;

    let name = document.createElement("h3");
    name.textContent = cart[i].name;

    let quantity = document.createElement("p");
    quantity.textContent = "Quantity: " + cart[i].quantity;

    let price = document.createElement("p");
    price.textContent =
      "Price: " + (cart[i].price * cart[i].quantity) + " ₪";

    item.appendChild(img);
    item.appendChild(name);
    item.appendChild(quantity);
    item.appendChild(price);
    container.appendChild(item);
  }

  document.querySelector("#cartTotal").textContent =
    "Total: " + cartTotal + " ₪";
}
