document.addEventListener("DOMContentLoaded", function () {

    const chatbot = document.createElement("div");

    chatbot.innerHTML = `
        <div class="space-chatbot">

            <div class="chat-header">
                🤖 SPACE AI
            </div>

            <div class="chat-content">

                <p>Hello, Space Explorer! 🚀</p>
                <p>Where do you want to travel?</p>

                <div class="chat-input">

                    <input
                        type="text"
                        id="planetInput"
                        placeholder="Enter planet..."
                    >

                    <button id="planetButton">
                        ENTER
                    </button>

                </div>

            </div>

        </div>
    `;

    document.body.appendChild(chatbot);


    // ENTER BUTTON
    document
        .getElementById("planetButton")
        .addEventListener("click", function () {

            const planet =
                document
                .getElementById("planetInput")
                .value
                .toLowerCase()
                .trim();

            const pages = {

                earth: "earth.html",

                moon: "moon.html",

                mars: "mars.html",

                asteroid: "asteroid.html",

                blackhole: "blackhole.html",

                "black hole": "blackhole.html",

                alien: "alien.html",

                "alien ai": "alien.html",

                future: "future.html",

                "future civilization": "future.html"

            };


            if (pages[planet]) {

                window.location.href = pages[planet];

            } else {

                alert(
                    "Please enter: Earth, Moon, Mars, " +
                    "Asteroid, Black Hole, Alien or Future."
                );

            }

        });

});