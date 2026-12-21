//our product data
let products = [
{  name : "Tulip", price: 10,image: "images/tulip.webp.webp" },
    {name: "Rose", price: 15, image: "images/Rose Bouquet.webp.webp"},
    {name: "Lavender", price: 10, image: "images/lavender.webp.webp"},
    {name:"orchid",price:12,image:"images/orchid.webp.webp"},
    {name:"Colorful Spring Bouquet",price:160,image:"images/Colorful Spring Bouquet.webp.webp"},
    {name:"Sunflower Bouquet",price:12,image:"images/Sunflowers.webp.webp"},

]
// the empty box in the html
let shop = document.querySelector("#shop")
// our card for each products
for (let i=0; i<products.length;i++){
    let card= document.createElement("div")
    card.classList.add("card")
    let img= document.createElement("img")
    img.setAttribute("src", products[i].image)
    img.setAttribute("alt", products[i].name)
    let name= document.createElement("h3")
    name.innerText= products[i]. name
    let price=document.createElement("p")
    price.innerText=products[i].price+"₪"
    card.appendChild(img)
    card.appendChild(name)
    card.appendChild(price)
    shop.appendChild(card)
}


