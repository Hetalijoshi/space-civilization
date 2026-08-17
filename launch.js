let number = 3;

const countdown = document.getElementById("countdown");

const rocket = document.querySelector(".rocket");

const timer = setInterval(() => {

    number--;

    if(number > 0){

        countdown.innerHTML = number;

    }

    else if(number === 0){

        countdown.innerHTML = "GO!";

    }

    else{

        clearInterval(timer);

        rocket.classList.add("launch");

        countdown.style.display = "none";

        setTimeout(()=>{

            window.location.href="space.html";

        },4000);

    }

},1000);