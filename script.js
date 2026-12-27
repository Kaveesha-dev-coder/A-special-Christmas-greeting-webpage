
const openButton = document.getElementById("openButton");

const welcome = document.getElementById("welcome");

const christmasScene = document.getElementById("christmasScene");

const snowContainer = document.getElementById("snowContainer");


/* Open Christmas surprise */

openButton.addEventListener("click", function() {

    welcome.style.display = "none";

    christmasScene.classList.add("show");

    createSnow();

});


/* Create falling snowflakes */

function createSnow() {

    for (let i = 0; i < 70; i++) {

        const snowflake = document.createElement("div");

        snowflake.classList.add("snowflake");

        snowflake.innerHTML = "❄";

        snowflake.style.left = Math.random() * 100 + "%";

        snowflake.style.fontSize =
            (Math.random() * 15 + 8) + "px";

        snowflake.style.animationDuration =
            (Math.random() * 5 + 5) + "s";

        snowflake.style.animationDelay =
            Math.random() * 5 + "s";

        snowContainer.appendChild(snowflake);

    }

}
