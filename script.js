// /* Image Filter Section */
// /*
// const allFilterItems = document.querySelectorAll('.filter-item');
// const allFilterBtns = document.querySelectorAll('.filter-btn');

// window.addEventListener('DOMContentLoaded', () => {
//     allFilterBtns[1].classList.add('active-btn');
// });

// allFilterBtns.forEach((btn) => {
//     btn.addEventListener('click', () => {
//         showFilteredContent(btn);
//     });
// });

// function showFilteredContent(btn){
//     allFilterItems.forEach((item) => {
//         if(item.classList.contains(btn.id)){
//             resetActiveBtn();
//             btn.classList.add('active-btn');
//             item.style.display = "block";
//         } else {
//             item.style.display = "none";
//         }
//     });
// }

// function resetActiveBtn(){
//     allFilterBtns.forEach((btn) => {
//         btn.classList.remove('active-btn');
//     });
// }


// /* Shopping Cart Section */
// if (document.readyState == 'loading'){
//     document.addEventListener('DOMContentLoaded' , ready);
// }

// else{
//     ready();
// }


//  function ready(){
//     var removeCartItemButton = document.getElementsByClassName('btn-danger');
//     for (var i = 0 ; i < removeCartItemButton.length; i++){
//         var button = removeCartItemButton[i];
//         button.addEventListener('click', removeCartItem)
//     }

//     var quantityInputs = document.getElementsByClassName('cart-quantity-input');
//     for(var i = 0 ;i < quantityInputs.length ; i++){
//         var input = quantityInputs[i];
//         input.addEventListener('change', quantityChanged);
//     }
    
//     var addToCartButtons = document.getElementsByClassName('shop-item-button');
//     for(var i = 0; i< addToCartButtons.length; i++){
//         var button = addToCartButtons[i];
//         button.addEventListener('click',addToCartClicked)
//     }

//     document.getElementsByClassName('btn-purchase')[0].addEventListener('click', purchaseClicked)
//  }


//  function purchaseClicked(){
//      alert('Thank you for your purchase!!!');
//      var cartItems = document.getElementsByClassName('cart-items')[0];
//      while(cartItems.hasChildNodes()){
//          cartItems.removeChild(cartItems.firstChild)
//      }
//      updateCartTotal();
//  }

// function removeCartItem(event){
//     var buttonClicked = event.target;
//     buttonClicked.parentElement.parentElement.remove();
//     updateCartTotal();
    
// }

// function  quantityChanged(event){
//     var input = event.target;
//     if(isNaN(input.value) || input.value <= 0 ){
//         input.value = 1;
//     }
//     updateCartTotal();
// }


// function addToCartClicked(event){
//     var button = event.target;
//     var shopItem = button.parentElement.parentElement;
//     var title = shopItem.getElementsByClassName('shop-item-title')[0].innerText;
//     var price = shopItem.getElementsByClassName('shop-item-price')[0].innerText;
//     var imageSrc = shopItem.getElementsByClassName('shop-item-image')[0].src;
//     addItemToCart(title,price,imageSrc);
//     updateCartTotal();
// }

// function addItemToCart(title, price, imageSrc){
//     var cartRow = document.createElement('tr');
//     cartRow.classList.add('cart-row');
//     var cartItems = document.getElementsByClassName('cart-items')[0];
//     var cartItemNames = cartItems.getElementsByClassName('cart-item-title');

//     for (i = 0; i< cartItemNames.length ; i++){
//         if(cartItemNames[i].innerText == title){
//             alert('This item already has added to the cart!');
//             return
//         }
//     }
//     var cartRowContents = `

//         <td class="cart-item cart-column">
//             <img class="cart-item-image" src="${imageSrc}" width="50" height="50">
//             <span class="cart-item-title">${title}</span>                  
//         </td>
//         <td class="cart-item cart-column">
//             <span class="cart-price cart-column">${price}</span>
//         </td>
//         <td class="cart-item cart-column">
//             <input class="cart-quantity-input" type="number" value="1" style="width: 50px">
//             <button class="btn btn-danger" type="button">Remove</button>
//         </td>        
//     `;
     
            
//     cartRow.innerHTML = cartRowContents;
//     cartItems.append(cartRow);
//     cartRow.getElementsByClassName('btn-danger')[0].addEventListener('click', removeCartItem);
//     cartRow.getElementsByClassName('cart-quantity-input')[0].addEventListener('change', quantityChanged)
// }


// function updateCartTotal(){
//     var cartItemContainer = document.getElementsByClassName('cart-items')[0];
//     var cartRows = cartItemContainer.getElementsByClassName('cart-row');
//     var total = 0;
//     for (var i = 0 ; i< cartRows.length ; i++){
//         var cartRow =cartRows[i];
//         var priceElement = cartRow.getElementsByClassName('cart-price')[0];
//         var quantityElement = cartRow.getElementsByClassName('cart-quantity-input')[0];
//         var price = parseFloat(priceElement.innerText.replace('Rs ' , ''))
//         var quantity = quantityElement.value;
//         total = total + (price * quantity);
         
//     }
//     total = Math.round(total * 100 )/100;
//     document.getElementsByClassName('cart-total-price')[0].innerText = 'Rs '+ total + '.00';
 
// }


/***********************
 * PRODUCT FILTER LOGIC
 ***********************/
const allFilterItems = document.querySelectorAll('.filter-item');
const allFilterBtns = document.querySelectorAll('.filter-btn');

window.addEventListener('DOMContentLoaded', () => {
  allFilterBtns[1].classList.add('active-btn');
});

allFilterBtns.forEach(btn => {
  btn.addEventListener('click', () => showFilteredContent(btn));
});

function showFilteredContent(btn) {
  allFilterItems.forEach(item => {
    item.style.display = item.classList.contains(btn.id) ? "block" : "none";
  });
  resetActiveBtn();
  btn.classList.add('active-btn');
}

function resetActiveBtn() {
  allFilterBtns.forEach(btn => btn.classList.remove('active-btn'));
}

/************************
 * SHOPPING CART LOGIC
 ************************/
class ShoppingCart {
  constructor() {
    this.items = {};
    this.discount = 0;
    this.TAX_RATE = 0.10;
  }

  addItem(product, price, quantity = 1) {
    if (!product || price <= 0 || quantity <= 0) {
      throw new Error("Invalid input");
    }

    if (!this.items[product]) {
      this.items[product] = { price, quantity };
    } else {
      this.items[product].quantity += quantity;
    }
  }

  removeItem(product) {
    delete this.items[product];
  }

  updateQuantity(product, quantity) {
    if (quantity < 0) throw new Error("Negative quantity not allowed");
    if (!this.items[product]) return;

    if (quantity === 0) {
      this.removeItem(product);
    } else {
      this.items[product].quantity = quantity;
    }
  }

  getSubtotal() {
    return Object.values(this.items).reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }

  applyDiscount(code) {
    if (code === "SAVE10") this.discount = 0.10;
    else if (code === "SAVE20") this.discount = 0.20;
    else throw new Error("Invalid discount code");
  }

  getTotal() {
    const subtotal = this.getSubtotal();
    const discounted = subtotal * (1 - this.discount);
    const tax = discounted * this.TAX_RATE;
    return +(discounted + tax).toFixed(2);
  }
}

const cart = new ShoppingCart();

/************************
 * DOM INTERACTIONS
 ************************/
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", ready);
} else {
  ready();
}

function ready() {
  document.querySelectorAll('.shop-item-button')
    .forEach(btn => btn.addEventListener('click', addToCartClicked));

  document.querySelector('.btn-purchase')
    .addEventListener('click', purchaseClicked);
}

function addToCartClicked(event) {
  const shopItem = event.target.closest('.card');
  const title = shopItem.querySelector('.shop-item-title').innerText;
  const priceText = shopItem.querySelector('.shop-item-price').innerText;
  const imageSrc = shopItem.querySelector('.shop-item-image').src;

  const price = parseFloat(priceText.replace('Rs', '').trim());
  cart.addItem(title, price, 1);

  addItemToCartUI(title, price, imageSrc);
  updateCartTotal();
}

function addItemToCartUI(title, price, imageSrc) {
  const cartItems = document.querySelector('.cart-items');
  const existingItems = cartItems.querySelectorAll('.cart-item-title');

  for (let item of existingItems) {
    if (item.innerText === title) {
      alert("Item already added");
      return;
    }
  }

  const row = document.createElement('tr');
  row.classList.add('cart-row');

  row.innerHTML = `
    <td class="cart-item">
      <img src="${imageSrc}" width="50" height="50">
      <span class="cart-item-title">${title}</span>
    </td>
    <td>
      <span class="cart-price">Rs ${price}</span>
    </td>
    <td>
      <input class="cart-quantity-input" type="number" value="1" min="1">
      <button class="btn btn-danger">Remove</button>
    </td>
  `;

  row.querySelector('.btn-danger')
    .addEventListener('click', removeCartItem);

  row.querySelector('.cart-quantity-input')
    .addEventListener('change', quantityChanged);

  cartItems.appendChild(row);
}

function removeCartItem(event) {
  const row = event.target.closest('.cart-row');
  const title = row.querySelector('.cart-item-title').innerText;

  cart.removeItem(title);
  row.remove();
  updateCartTotal();
}

function quantityChanged(event) {
  const input = event.target;
  const row = input.closest('.cart-row');
  const title = row.querySelector('.cart-item-title').innerText;
  const quantity = parseInt(input.value);

  if (isNaN(quantity) || quantity <= 0) {
    input.value = 1;
    cart.updateQuantity(title, 1);
  } else {
    cart.updateQuantity(title, quantity);
  }

  updateCartTotal();
}

function updateCartTotal() {
  document.querySelector('.cart-total-price').innerText =
    "Rs " + cart.getTotal();
}

function purchaseClicked() {
  alert("Thank you for your purchase!");
  document.querySelector('.cart-items').innerHTML = "";
  cart.items = {};
  cart.discount = 0;
  updateCartTotal();
}
