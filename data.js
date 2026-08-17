let data = JSON.parse(localStorage.getItem("spaceData")) || {
    missions: 0,
    planets: 0,
    discoveries: 0,
    level: 1,
    achievements: []
};

function saveData(){
    localStorage.setItem("spaceData", JSON.stringify(data));
}

function completeMission(planet){

    data.missions++;
    data.planets++;
    data.discoveries++;

    if(!data.achievements.includes(planet)){
        data.achievements.push(planet);
    }

    data.level = Math.floor(data.missions / 2) + 1;

    saveData();
}