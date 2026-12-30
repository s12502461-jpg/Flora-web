 let products = [
{  name : "Tulip", price: 10,image: "images/tulip.webp.webp",colors:["pink","white","red","blue"]},
    {name: "Rose", price: 15, image: "images/Rose Bouquet.webp.webp",colors:["pink","white","red","blue"]},
    {name: "Lavender", price: 10, image: "images/lavender.webp.webp",colors:["pink","white","red","blue"]},
    {name:"orchid",price:12,image:"images/orchid.webp.webp",colors:["pink","white","red","blue"]},
    {name:"Colorful Spring Bouquet",price:160,image:"images/Colorful Spring Bouquet.webp.webp",colors:["pink","white","red","blue"]},
    {name:"Sunflower Bouquet",price:12,image:"images/Sunflowers.webp.webp",colors:["pink","white","red","blue"]},
 ]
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
    let allColors = colorOptions.querySelectorAll("button");

    allColors.forEach(function(button) {
        button.classList.remove("selected-color");
    });

    color.classList.add("selected-color");
});

    card.appendChild(img);
    card.appendChild(name);
    card.appendChild(price);
    card.appendChild(button);

    productsContainer.appendChild(card);
  }
}
let bestSeller= document.querySelector("#bestSeller");
function displayBestSeller(){
    if (!bestSeller)return;
}
for(let i=0; i<products.length; i++){
  // Create a card for each product
let card =document.createElement("div");
card.classList.add("card");

//product image
let img =document.createElement("img")
img.setAttribute("src", products[i].image)
img.setAttribute("alt", products[i].name)
card.appendChild(img);
// Navigate to the product details page
img.addEventListener("click", function() {
  openProductDetails(products[i]);
});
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
bestSeller.appendChild(card);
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
        alert("please select a color!");
    } else {
addToCart(selectedProduct,selectedColor);
alert("Added to Cart!");
    }
      
  });
  displayProducts();
  displayBestSeller();
