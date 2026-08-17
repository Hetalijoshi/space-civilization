const returnButton =
    document.getElementById("returnButton");

const complete =
    document.getElementById("complete");

const restartButton =
    document.getElementById("restartButton");


returnButton.addEventListener("click", function () {

    /*
        Start final Earth landing sequence
    */

    returnButton.style.display = "none";


    /*
        Wait for Earth approach animation
    */

    setTimeout(function () {

        complete.classList.add("active");

    }, 5000);

});


/*
    Restart the entire journey
*/

restartButton.addEventListener("click", function () {

    window.location.href = "index.html";

});