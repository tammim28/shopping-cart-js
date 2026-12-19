let label = document.getElementById("label");
let shoppingCart = document.getElementById("shopping-cart");

let basket = JSON.parse(localStorage.getItem("data")) || [];

let calculation = () => {
  let cartIcon = document.getElementById("cartAmount");
  cartIcon.innerHTML = basket.map((x) => x.item).reduce((x, y) => x + y, 0);
  // console.log();
};

calculation();

let generateCartItems = () => {
  if (basket.length !== 0) {
    return shoppingCart.innerHTML = basket.map((x) =>{
      return `
        
      
      `
    })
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
