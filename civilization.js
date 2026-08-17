function buildCivilization(){

    let population =
        Number(document.getElementById("population").value);

    let energy =
        document.getElementById("energy").value;

    let food =
        document.getElementById("food").value;

    let technology =
        document.getElementById("technology").value;


    let energyScore =
        energy=="Fusion" ? 95 :
        energy=="Nuclear" ? 85 : 75;

    let foodScore =
        food=="Bio Farming" ? 95 :
        food=="Vertical Farming" ? 90 : 85;

    let techScore =
        technology=="Future" ? 95 :
        technology=="Advanced" ? 85 : 70;

    let populationScore =
        population <= 10000 ? 90 : 70;


    let score = Math.round(
        (energyScore +
        foodScore +
        techScore +
        populationScore) / 4
    );


    document.getElementById("result").innerHTML = `

        <h2>🏙️ CIVILIZATION CREATED</h2>

        <p>👥 Population: ${population}</p>

        <p>⚡ Energy: ${energy}</p>

        <p>🌱 Food: ${food}</p>

        <p>🤖 Technology: ${technology}</p>

        <h2>🌟 SCORE: ${score}%</h2>

    `;
}