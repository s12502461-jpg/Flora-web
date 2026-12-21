console.log("hello world")
  let products = [
{  name : "Tulip", price: 10,image: "images/tulip.webp.webp" },
    {name: "Rose", price: 15, image: "images/Rose Bouquet.webp.webp"},
    {name: "Lavender", price: 10, image: "images/lavender.webp.webp"},
    {name:"orchid",price:12,image:"images/orchid.webp.webp"},
    {name:"Colorful Spring Bouquet",price:160,image:"images/Colorful Spring Bouquet.webp.webp"},
    {name:"Sunflower Bouquet",price:12,image:"images/Sunflowers.webp.webp"},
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

      cartCount++;
      cartTotal += products[i].price;

      document.querySelector("#count").textContent = cartCount;

      document.querySelector("#total").textContent =
        "Total: " + cartTotal + " ₪";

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
card.appendChild(button) ;
}
