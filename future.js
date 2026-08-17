const returnButton = document.getElementById("returnBtn");

const missionComplete =
    document.getElementById("missionComplete");


returnButton.addEventListener("click", function () {

    // Show mission complete screen

    missionComplete.classList.add("active");


    // After cinematic ending,
    // return to Earth

    setTimeout(function () {

        window.location.href = "return.html";

    }, 5000);

});