console.log("hello world")
//procuct array
  let products = [
{  name : "Tulip", price: 10,image: "images/tulip.webp.webp",colors:["pink","white","red","blue"]},
    {name: "Rose", price: 15, image: "images/Rose Bouquet.webp.webp",colors:["pink","white","red","blue"]},
    {name: "Lavender", price: 10, image: "images/lavender.webp.webp",colors:["pink","white","red","blue"]},
    {name:"orchid",price:12,image:"images/orchid.webp.webp",colors:["pink","white","red","blue"]},
    {name:"Colorful Spring Bouquet",price:160,image:"images/Colorful Spring Bouquet.webp.webp",colors:["pink","white","red","blue"]},
    {name:"Sunflower Bouquet",price:12,image:"images/Sunflowers.webp.webp",colors:["pink","white","red","blue"]},
]
// Display products in Shop

let productsContainer = document.querySelector("#productsContainer");

function displayProducts() {

  for (let i = 0; i < products.length; i++) {

    let card = document.createElement("div");
    card.classList.add("product-card");

    // Product image
    let img = document.createElement("img");
    img.src = products[i].image;
    img.alt = products[i].name;
    img.classList.add("product-img");

    // Product name
    let name = document.createElement("h3");
    name.textContent = products[i].name;

    // Product price
    let price = document.createElement("p");
    price.classList.add("product-price");
    price.textContent = products[i].price + " ₪";

    // Add to Cart button
    let button = document.createElement("button");
    button.textContent = "Add to Cart ♡";
    button.addEventListener("click", function() {
    addToCart(products[i]);
    });

    card.appendChild(img);
    card.appendChild(name);
    card.appendChild(price);
    card.appendChild(button);

    productsContainer.appendChild(card);
  }
}

// Cart variables
let cartCount = 0;
let cartTotal = 0;
//add to cart function
function addToCart(product) {
  cartCount++;
  cartTotal += product.price;
  document.querySelector("#count").textContent =cartCount;
  document.querySelector("#total").textContent =
  "Total: " + cartTotal + " ₪";
}

// Show products
displayProducts();

// Navigate between pages
function showPage(pageId) {

  let pages = document.querySelectorAll(".page");

  pages.forEach(function(page) {
    page.classList.remove("active");
  });

  document.getElementById(pageId).classList.add("active");
   let navButtons = document.querySelectorAll(".main-nav button");

  navButtons.forEach(function(button) {
    button.classList.remove("active");

    if (button.getAttribute("onclick") === "showPage('" + pageId + "')") {
      button.classList.add("active");
    }
  });

}
let bestSeller= document.querySelector("#bestSeller")
for(let i=0; i<products.length; i++){
  // Create a card for each product
let card =document.createElement("div")
card.classList.add("card")
//product image
let img =document.createElement("img")
img.setAttribute("src", products[i].image)
img.setAttribute("alt", products[i].name)
// Navigate to the product details page
img.addEventListener("click", function() {
  openProductDetails(products[i]);
});
card.appendChild(img)
bestSeller.appendChild(card)
//product name
let name =document.createElement("h3")
name.innerText= products[i]. name
card.appendChild(name)
//product price
let price=document.createElement("p")
price.innerText=products[i].price+"₪"
card.appendChild(price)
// Add to Cart button
let button = document.createElement("button");
button.textContent = "Add to Cart ♡";
button.addEventListener("click", function() {
    addToCart(products[i]);
});
card.appendChild(button) ;
}
let productDetails =document.querySelector("#productDetails");
let detailsImage = document.querySelector ("#detailsImage");
let detailsName = document.querySelector ("#detailsName");
let detailsPrice = document.querySelector ("#detailsPrice");
let colorOptions = document.querySelector ("#colorOptions");
let backBtn = document.querySelector ("#backBtn");
let addToCartBtn = document.querySelector("#addToCartBtn");
let selectedColor = "";
let selectedProduct = null;
function openProductDetails(product){
bestSeller.style.display ="none";
productDetails.style.display="block";
detailsImage.src =product.image;
detailsName.innerText = product.name;
detailsPrice.innerText = product.price +"₪";
colorOptions.innerHTML="";
selectedColor="";
selectedProduct= product;
for (let i =0; i<product.colors.length; i++){
  let color =document.createElement("button");
  color.innerText=product.colors[i];
  color.addEventListener("click",function(){
    selectedColor=product.colors[i];
  });
  colorOptions.appendChild(color);
   }
}

backBtn.addEventListener("click", function() {

    productDetails.style.display = "none";

    bestSeller.style.display = "block";

});

addToCartBtn.addEventListener("click", function() {

    if (selectedColor == "") {
    } else {

addToCart(selectedProduct);
alert("Added to Cart!");
        

        alert("Added to Cart!");

    }

});
let cart = [];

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
