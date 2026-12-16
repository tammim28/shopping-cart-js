let shop = document.getElementById("shop");

let shopItemData = [
  {
    id: "aaa",
    name: "Casual Shirt",
    price: 100,
    desc: "lorem ipsum dollor sit concectator adipte",
    img: "./images/img-1.jpg",
  },
  {
    id: "bbb",
    name: "Office Shirt",
    price: 200,
    desc: "lorem ipsum dollor sit concectator adipte",
    img: "./images/img-2.jpg",
  },
  {
    id: "ccc",
    name: "T Shirt",
    price: 50,
    desc: "lorem ipsum dollor sit concectator adipte",
    img: "./images/img-3.jpg",
  },
  {
    id: "ddd",
    name: "Mens Suit",
    price: 300,
    desc: "lorem ipsum dollor sit concectator adipte",
    img: "./images/img-4.jpg",
  },
];

let generateShop = () => {
  return (shop.innerHTML = shopItemData
    .map((x) => {
      let { id, name, price, desc, img } = x;
      return `
    <div id= product-id-${id} class="item">
            <img width="220" src=${img} alt="">
            <div class="details">
                <h3>${name}</h3>
                <p>${desc}</p>
                <div class="price-quantity">
                    <h2>$ ${price}</h2>
                    <div class="buttons">
                        <i class="fa-solid fa-minus"></i>
                        <div id = ${id} class="quantity">0</div>
                        <i class="fa-solid fa-plus"></i>
                    </div>
                </div>
            </div>
        </div>
    `;
    })
    .join(""));
};

generateShop();
