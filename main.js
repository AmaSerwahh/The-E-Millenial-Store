var products = [
    {
        index: 1,
        id: "p1",
        name: "Samsung TV",
        price: 500000
    },
    {
        index: 2,
        id: "p2",
        name: "Pixel 4a",
        price: 250000
    },
    {
        index: 3,
        id: "p3",
        name: "PS 5",
        price: 300000
    },
    {
        index: 4,
        id: "p4",
        name: "MacBook Air",
        price: 800000
    },
    {
        index: 5,
        id: "p5",
        name: "Apple Watch",
        price: 95000
    },
    {
        index: 6,
        id: "p6",
        name: "Air Pods",
        price: 75000
    }
];

var cart = [];

function viewCart() {
    renderCart();
    document.getElementById("modal").showModal();
}

function addtocart(button) {
    if (button.innerText == "ADD TO CART") {
        button.innerText = "REMOVE FROM CART"; 
        button.classList.add("in-cart");
        getCartItems.call(button);
        renderCart();
    }
    else {
        button.innerText = "ADD TO CART";
        button.classList.remove("in-cart");
        removeCartItem.call(button);
        renderCart();
    }
}

function getCartItems() {
    for (var i = 0; i < products.length; i++) {
        if (products[i].id === this.getAttribute('id')){
            var product = {
                id: products[i].id,
                name: products[i].name,
                price: products[i].price,
                quantity: 1
            };
            cart.push(product);
        }
    }
}

function removeCartItem() {
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === this.getAttribute('id')) {
            cart.splice(i, 1);
            break;
        }
    }
}

function resetProductButton(productId) {
    const button = document.getElementById(productId);
    if (button) {
        button.textContent = "ADD TO CART";
        button.classList.remove("in-cart");
    }
}

function renderCart() {
    const tbody = document.getElementById("cart-items");
    tbody.innerHTML = "";

    document.querySelector(".count").textContent = cart.length;

    let total = 0;
    for (const item of cart) {
        total += item.price * item.quantity;
    }
    document.getElementById("total").textContent =
    new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "GHS"
    }).format(total);
    

    cart.forEach((item, index) => {
        const row = document.createElement('tr');

        const indexcell = document.createElement('td');
        indexcell.textContent = index + 1;

        const namecell = document.createElement('td');
        namecell.textContent = item.name;

        const pricecell = document.createElement('td');
        pricecell.textContent = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "GHS"
        }).format(item.price);

        const quantitycell = document.createElement('td');

        const decrease_button = document.createElement('button');
        decrease_button.textContent = "-";
        decrease_button.setAttribute('id', item.id);
        decrease_button.addEventListener('click', function() {
            for (var i = 0; i < cart.length; i++) {
                if (cart[i].id === this.getAttribute('id')) {
                    if (cart[i].quantity > 1) {
                        cart[i].quantity -= 1;
                    }else {
                        cart.splice(i, 1);
                        resetProductButton(this.getAttribute('id'));
                    }
                    break;
                }
            }
            renderCart();
        });

        const increase_button = document.createElement('button');
        increase_button.textContent = "+";
        increase_button.setAttribute('id', item.id);
        increase_button.addEventListener('click', function() {
            for (var i = 0; i < cart.length; i++) {
                if (cart[i].id === this.getAttribute('id')) {
                    cart[i].quantity += 1;
                    break;
                }
            }
            renderCart();
        });

        quantitycell.appendChild(decrease_button);
        quantitycell.appendChild(document.createTextNode(` ${item.quantity} `));
        quantitycell.appendChild(increase_button);

        const actionCell = document.createElement("td");
        const removebtn = document.createElement("button");
        removebtn.textContent = "Remove";
        removebtn.classList.add("remove-item");
        removebtn.onclick = () => {
            cart.splice(index, 1);
            resetProductButton(item.id);
            renderCart();
        };
        actionCell.appendChild(removebtn);

        row.appendChild(indexcell);
        row.appendChild(namecell);
        row.appendChild(pricecell);
        row.appendChild(quantitycell);
        row.appendChild(actionCell);

        tbody.appendChild(row);
    });
}

var continue_shopping = document.getElementById("shop");
continue_shopping.addEventListener("click", function() {
    document.getElementById("modal").close();
});

window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}


