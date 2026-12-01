const billingToggle = document.getElementById("billingToggle");

const prices = document.querySelectorAll(".price");

const buttons = document.querySelectorAll(".start-btn");


// Monthly and Yearly Toggle

billingToggle.addEventListener("change", function() {

    prices.forEach(function(price) {

        const monthlyPrice = price.getAttribute("data-monthly");

        const yearlyPrice = price.getAttribute("data-yearly");

        if (billingToggle.checked) {

            price.innerHTML = "₹" + yearlyPrice + " <small>/year</small>";

        } else {

            price.innerHTML = "₹" + monthlyPrice + " <small>/month</small>";

        }

    });

});


// Get Started Button

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        const planName = button.getAttribute("data-plan");

        alert("Thank you for choosing the " + planName + " Plan!");

    });

});