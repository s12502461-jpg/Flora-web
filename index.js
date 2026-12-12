console.log("hello world")
let products = [
{  name : "Tulip", price: 10,image: "images/tulip.webp.webp" },
    {name: "Rose", price: 15, image: "images/Rose Bouquet.webp.webp"},
    {name: "Lavender", price: 10, image: "images/lavender.webp.webp"},
    {name:"orchid",price:12,image:"images/orchid.webp.webp"},
    {name:"Colorful Spring Bouquet",price:160,image:"images/Colorful Spring Bouquet.webp.webp"},
    {name:"Sunflower Bouquet",price:12,image:"images/Sunflower Bouquet.webp.webp"},
    
]
    let bestseller= document.querySelector("#bestSeller")
    for(let i=0; i<products.length; i++){
    let card= document.createElement("div")
    card.classList.add("photo-card")
    let img= document.createElement("img")
    img.setAttribute("src", products[i].image)
    img.setAttribute("alt", products[i].name)
    card.appendChild(img)
    bestseller.appendChild(card)
    }

