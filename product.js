let products = [
  { name: "Tulip", categories: "Flowers", price: 10, image: "images/tulip.webp.webp", colors: ["pink", "white", "red", "blue"] },
  { name: "Rose", categories: "Flowers", price: 15, image: "images/Rose Bouquet.webp.webp", colors: ["pink", "white", "red", "blue"] },
  { name: "Lavender", categories: "Flowers", price: 10, image: "images/lavender.webp.webp", colors: ["pink", "white", "red", "blue"] },
  { name: "orchid", categories: "Flowers", price: 12, image: "images/orchid.webp.webp", colors: ["pink", "white", "red", "blue"] },
  { name: "Colorful Spring Bouquet", categories: "Bouquets", price: 160, image: "images/Colorful Spring Bouquet.webp.webp", colors: ["pink", "white", "red", "blue"] },
  { name: "Sunflower Bouquet", categories: "Bouquets", price: 12, image: "images/Sunflowers.webp.webp", colors: ["pink", "white", "red", "blue"] }
];

let productsContainer = document.querySelector("#productsContainer");
let categoriesButtons = document.querySelectorAll(".categories [data-category]");

function displayProducts(selectedCategory = "all") {
  if (!productsContainer) return;
  productsContainer.innerHTML = "";

  let filteredProducts = selectedCategory === "all"
    ? products
    : products.filter(function(item) {
        return item.categories === selectedCategory;
      });

  for (let i = 0; i < filteredProducts.length; i++) {
    let card = document.createElement("div");
    card.classList.add("product-card");

    // Product image
    let img = document.createElement("img");
    img.src = filteredProducts[i].image;
    img.alt = filteredProducts[i].name;
    img.classList.add("product-img");

    // Product name
    let name = document.createElement("h3");
    name.textContent = filteredProducts[i].name;

    // Product price
    let price = document.createElement("p");
    price.classList.add("product-price");
    price.textContent = filteredProducts[i].price + " ₪";

    // Add to Cart button
    let button = document.createElement("button");
    button.textContent = "Add to Cart ♡";
    button.addEventListener("click", function() {
      addToCart(filteredProducts[i]);
    });

    card.appendChild(img);
    card.appendChild(name);
    card.appendChild(price);
    card.appendChild(button);

    productsContainer.appendChild(card);
  }
}

categoriesButtons.forEach(function(btn) {
  btn.addEventListener("click", function() {
    let selectedCategory = btn.dataset.category;
    displayProducts(selectedCategory);

    categoriesButtons.forEach(function(b) {
      b.classList.remove("active");
    });
    btn.classList.add("active");
  });
});

let bestSeller = document.querySelector("#bestSeller");

function displayBestSeller() {
  if (!bestSeller) return;
  bestSeller.innerHTML = "";

  for (let i = 0; i < products.length; i++) {
    // Create a card for each product
    let card = document.createElement("div");
    card.classList.add("card");

    // product image
    let img = document.createElement("img");
    img.setAttribute("src", products[i].image);
    img.setAttribute("alt", products[i].name);
    card.appendChild(img);

    // Navigate to the product details page
    img.addEventListener("click", function() {
      openProductDetails(products[i]);
    });

    // product name
    let name = document.createElement("h3");
    name.innerText = products[i].name;
    card.appendChild(name);

    // product price
    let price = document.createElement("p");
    price.innerText = products[i].price + "₪";
    card.appendChild(price);

    // Add to Cart button
    let button = document.createElement("button");
    button.textContent = "Add to Cart ♡";
    button.addEventListener("click", function() {
      addToCart(products[i]);
    });
    card.appendChild(button);
    bestSeller.appendChild(card);
  }
}

let productDetails = document.querySelector("#productDetails");
let detailsImage = document.querySelector("#detailsImage");
let detailsName = document.querySelector("#detailsName");
let detailsPrice = document.querySelector("#detailsPrice");
let colorOptions = document.querySelector("#colorOptions");
let backBtn = document.querySelector("#backBtn");
let addToCartBtn = document.querySelector("#addToCartBtn");
let selectedColor = "";
let selectedProduct = null;

function openProductDetails(product) {
  bestSeller.style.display = "none";
  productDetails.style.display = "block";
  detailsImage.src = product.image;
  detailsName.innerText = product.name;
  detailsPrice.innerText = product.price + "₪";
  colorOptions.innerHTML = "";
  selectedColor = "";
  selectedProduct = product;

  for (let i = 0; i < product.colors.length; i++) {
    let color = document.createElement("button");
    color.innerText = product.colors[i];
    color.addEventListener("click", function() {
      selectedColor = product.colors[i];
      let allColors = colorOptions.querySelectorAll("button");
      allColors.forEach(function(b) {
        b.classList.remove("selected-color");
      });
      color.classList.add("selected-color");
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
    addToCart(selectedProduct, selectedColor);
    alert("Added to Cart!");
  }
});

displayProducts("all");
displayBestSeller();