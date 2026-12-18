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

let basket = JSON.parse(localStorage.getItem("data")) || []; 

let generateShop = () => {
  return (shop.innerHTML = shopItemData
    .map((x) => {
      let { id, name, price, desc, img } = x;
      let search = basket.find((x) => x.id === id) || [];
      return `
    <div id= product-id-${id} class="item">
            <img width="220" src=${img} alt="">
            <div class="details">
                <h3>${name}</h3>
                <p>${desc}</p>
                <div class="price-quantity">
                    <h2>$ ${price}</h2>
                    <div class="buttons">
                        <i onclick = "decrement(${id})" class="fa-solid fa-minus"></i>
                        <div id = ${id} class="quantity">
                          ${search.item === undefined ? 0 : search.item}
                        </div>
                        <i onclick = "increment(${id})" class="fa-solid fa-plus"></i>
                    </div>
                </div>
            </div>
        </div>
    `;
    })
    .join(""));
};

generateShop();

let increment = (id) => {
  let selectedItem = id;
  let search = basket.find((x) => x.id === selectedItem.id);
  if (search === undefined) {
    basket.push({
      id: selectedItem.id,
      item: 1,
    });
  } else {
    search.item += 1;
  }

  localStorage.setItem("data", JSON.stringify(basket));
  update(selectedItem.id);
};

let decrement = (id) => {
  let selectedItem = id;
  let search = basket.find((x) => x.id === selectedItem.id);
  if (search.item === 0) return;
  else {
    search.item -= 1;
  }
  localStorage.setItem("data", JSON.stringify(basket));
  update(selectedItem.id);
};

let update = (id) => {
  let search = basket.find((x) => x.id === id);
  // console.log(search.item);
  document.getElementById(id).innerHTML = search.item;
  calculation();
};

let calculation = () => {
  let cartIcon = document.getElementById("cartAmount");
  cartIcon.innerHTML = basket.map((x) => x.item).reduce((x, y) => x + y, 0);
  // console.log();
};

calculation();
