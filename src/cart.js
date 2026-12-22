let label = document.getElementById("label");
let shoppingCart = document.getElementById("shopping-cart");
// console.log(shopItemData);

let basket = JSON.parse(localStorage.getItem("data")) || [];

let calculation = () => {
  let cartIcon = document.getElementById("cartAmount");
  cartIcon.innerHTML = basket.map((x) => x.item).reduce((x, y) => x + y, 0);
  // console.log();
};

calculation();

let generateCartItems = () => {
  if (basket.length !== 0) {
    return (shoppingCart.innerHTML = basket
      .map((x) => {
        let { id, item } = x;
        let search = shopItemData.find((y) => y.id === id) || [];
        return `
       <div class= "cart-item">
          <img width="100" src=${search.img} alt="">
          <div class= "details">
            <div class= "title-price-x">
                <h4 class= "title-price">
                  <p>${search.name}</p>
                  <p class="cart-item-price">$ ${search.price}</p>
                </h4>
                <i class="fa-solid fa-x"></i>
            </div>

                    <div class="buttons">
                        <i onclick = "decrement(${id})" class="fa-solid fa-minus"></i>
                        <div id = ${id} class="quantity">
                          ${item}
                        </div>
                        <i onclick = "increment(${id})" class="fa-solid fa-plus"></i>
                    </div>

            <h3></h3>
          </div>
       </div> 

      
      `;
      })
      .join(""));
  } else {
    shoppingCart.innerHTML = ``;
    label.innerHTML = `
    <h2>cart is Empty</h> <br>
    <a href = "index.html">
      <button class = "HomeBtn">Back to Homepage</button>
    </a>
    `;
  }
};

generateCartItems();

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

  update(selectedItem.id);
  localStorage.setItem("data", JSON.stringify(basket));
};

let decrement = (id) => {
  let selectedItem = id;
  let search = basket.find((x) => x.id === selectedItem.id);
  if (search === undefined) return;
  else if (search.item === 0) return;
  else {
    search.item -= 1;
  }
  update(selectedItem.id);
  basket = basket.filter((x) => x.item !== 0);

  localStorage.setItem("data", JSON.stringify(basket));
};

let update = (id) => {
  let search = basket.find((x) => x.id === id);
  // console.log(search.item);
  document.getElementById(id).innerHTML = search.item;
  calculation();
};
