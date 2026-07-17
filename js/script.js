const targetDate = new Date("May 20, 2026 11:00:00").getTime();

const countdown = setInterval(() => {

    const now = new Date().getTime();
    const diff = targetDate - now;

    // Stop at zero
    if (diff <= 0) {
        clearInterval(countdown);

        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";

        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("days").innerText = String(days).padStart(2, "0");
    document.getElementById("hours").innerText = String(hours).padStart(2, "0");
    document.getElementById("minutes").innerText = String(minutes).padStart(2, "0");
    document.getElementById("seconds").innerText = String(seconds).padStart(2, "0");

}, 1000);


// Shopping Cart
var buttons = document.querySelectorAll(".product-card button");
var divContent = document.querySelector("#content");
var divTotal = document.querySelector("#total");
var buttonTotal = document.querySelector("#addToCart");

var totalPrice = 0;
var items = [];

divContent.style.display = "none";
divTotal.style.display = "none";
buttonTotal.style.display = "none";

buttons.forEach(function (btn) {

    btn.onclick = function () {

        var card = btn.parentElement;

        var name = card.querySelector("h3").textContent;
        var priceText = card.querySelector("p").textContent;
        var price = Number(priceText.replace("$", ""));

        totalPrice += price;
        items.push(name);

        divContent.style.display = "block";

        divContent.innerHTML = `
            <h3>Products Added to Cart</h3>
            <hr>
            <hr>
            <br>
            <p>${items.join(" + ")}</p>
        `;

        buttonTotal.style.display = "block";
    };

});

buttonTotal.onclick = function () {

    divTotal.style.display = "block";

    divTotal.innerHTML = `
        <h3>Total Price: $${totalPrice}</h3>
    `;
};