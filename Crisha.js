const letterText = `Dear Crisha

Just a little reminder

No matter how difficult today feels,
remember that you've overcome hard days before.

You're doing better than you think. 😁

-from your Besprennn Gencel`;

function openLetter(){

    document.getElementById("envelope").style.display = "none";

    document.querySelector(".instruction").style.display = "none";

    const card = document.getElementById("letterCard");

    card.style.display = "block";

    typeWriter();
}

function typeWriter(){

    const target = document.getElementById("typewriter");

    let i = 0;

    function typing(){

        if(i < letterText.length){

            target.innerHTML =
                letterText.substring(0,i+1) +
                '<span class="cursor">|</span>';

            i++;

            setTimeout(typing,50);

        }else{

            target.innerHTML =
                letterText +
                '<span class="cursor">|</span>';
        }
    }

    typing();
}

function playMusic(){

    const music = document.getElementById("music");

    music.play();

    document.querySelector(".music-btn").innerHTML =
        "🎶 Playing...";
}

function showSecret(){

    const secret = document.getElementById("secret");

    if(secret.style.display === "block"){
        secret.style.display = "none";
    }else{
        secret.style.display = "block";
    }
}