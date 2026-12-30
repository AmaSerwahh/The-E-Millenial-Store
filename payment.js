function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty. Please add items to your cart before checking out.");
        return;
    }

    const form = document.querySelector("#modal-form");
    if (!form.reportValidity()) {
        return;
    }

    const cartModal = document.getElementById("modal");
    cartModal.close();

    const email = document.getElementById("email").value;
    const amount = Math.round(
        cart.reduce((total, item) => total + item.price * item.quantity, 0) * 100
    );

    const popup = new PaystackPop();

    popup.newTransaction({
        key: 'pk_test_12620d59523cdb49b08b5f8b395dd8cfaf907b44',
        email: email,
        amount: amount,
        currency: 'GHS',
        onSuccess: (transaction) => {
            console.log(transaction);
            successMessage();
            success();
        },
        onLoad: (response) => {
            console.log("onLoad: ", response);
        },
        onCancel: () => {
            console.log("onCancel");
            if (!cartModal.open) {
                cartModal.showModal();
            }
        },
        onError: (error) => {
            console.error("Payment error: ", error);
            if (!cartModal.open) {
                cartModal.showModal();
            }
        }
    });
}

function success() {
    for (const item of cart) {
        resetProductButton(item.id);
    }
    cart.splice(0, cart.length);
    renderCart();
}

function successMessage() {
    const modal = document.getElementById("myModal");
    const modalContent = modal.querySelector(".modal-content");
    const firstName = document.getElementById("name").value.trim().split(/\s+/)[0];
    const heading = modalContent.querySelector("h2");

    heading.textContent = "";
    const firstNameElement = document.createElement("span");
    firstNameElement.className = "customer-first-name";
    firstNameElement.textContent = firstName;
    heading.append(firstNameElement, document.createTextNode(", Your order has been received."));

    const tableBody = modalContent.querySelector("tbody");
    tableBody.innerHTML = "";
    cart.forEach((item, index) => {
        const row = document.createElement('tr');
        for (const value of [index + 1, item.name, item.quantity]) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        }
        tableBody.appendChild(row);
    });

    const existingCloseButton = modalContent.querySelector("#closeModal");
    if (existingCloseButton) {
        existingCloseButton.remove();
    }

    const closeModalButton = document.createElement('button');
    closeModalButton.id = "closeModal";
    closeModalButton.textContent = "Ok";
    modalContent.appendChild(closeModalButton);

    modal.style.display = "block";

    document.getElementById("closeModal").addEventListener("click", () => {
        modal.style.display = "none";
    }); 
}