console.log("Mars Colony Loaded");

function openAI() {

    document
        .getElementById("aiBox")
        .classList.add("show");

}


function closeAI() {

    document
        .getElementById("aiBox")
        .classList.remove("show");

}
const fuelSlider =
    document.getElementById("fuel");

if (fuelSlider) {

    fuelSlider.oninput = function () {

        document.getElementById(
            "fuelValue"
        ).textContent = this.value + "%";

    };

}


function startMission() {

    const destination =
        document.getElementById(
            "destination"
        ).value;

    const crew =
        document.getElementById(
            "crew"
        ).value;

    const fuel =
        document.getElementById(
            "fuel"
        ).value;

    const risk =
        document.getElementById(
            "risk"
        ).value;


    const events = [

        "☀️ Solar Storm Detected",

        "⚠️ Oxygen Leak",

        "📡 Communication Failure",

        "☄️ Asteroid Field",

        "✅ Navigation Stable"

    ];


    const event =
        events[
            Math.floor(
                Math.random() * events.length
            )
        ];


    const result =
        document.getElementById(
            "missionResult"
        );


    result.innerHTML = `

        <h2>🚀 MISSION STARTED</h2>

        <p>Destination: ${destination}</p>

        <p>Crew: ${crew}</p>

        <p>Fuel: ${fuel}%</p>

        <p>Risk: ${risk}</p>

        <hr>

        <h3>${event}</h3>

        <p>

            Mission progress: 67%

        </p>

       
    `


    result.style.display = "block";

}