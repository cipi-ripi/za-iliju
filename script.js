
// ==========================
// ЗВЕЗДЕ У ПОЗАДИНИ
// ==========================

const stars = document.getElementById("stars");


for (let i = 0; i < 120; i++) {

    let star = document.createElement("div");

    star.className = "star";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay = 
        Math.random() * 3 + "s";

    star.style.opacity =
        Math.random();

    stars.appendChild(star);

}



// ==========================
// ПРЕЛАЗ СА ПРВОГ НА ДРУГИ ЕКРАН
// ==========================

function openMessage() {

    document
    .getElementById("screen1")
    .classList.remove("active");


    setTimeout(() => {

        document
        .getElementById("screen2")
        .classList.add("active");


        startConfetti();


    },1500);

}



// ==========================
// ПРЕЛАЗ НА ТРЕЋИ ЕКРАН
// ==========================

function openSurprise() {


    document
    .getElementById("screen2")
    .classList.remove("active");


    setTimeout(() => {


        document
        .getElementById("screen3")
        .classList.add("active");


        startConfetti();


    },1500);


}



// ==========================
// КОНФЕТЕ
// ==========================

function startConfetti(){


    const container =
    document.getElementById("confetti");


    for(let i=0;i<80;i++){


        let piece =
        document.createElement("div");


        piece.className="confetti";


        piece.style.left =
        Math.random()*100+"%";


        piece.style.animationDelay =
        Math.random()*5+"s";


        piece.style.background =
        randomColor();


        piece.style.transform =
        `rotate(${Math.random()*360}deg)`;


        container.appendChild(piece);


    }


}



function randomColor(){

    const colors=[

        "#ffd166",
        "#ff6b6b",
        "#ffffff",
        "#ff9f1c",
        "#c77dff"

    ];


    return colors[
        Math.floor(
            Math.random()*colors.length
        )
    ];

}



// ==========================
// ПЕСМА ОД РЕФРЕНА
// ==========================


function playSong(){


    window.open(
        "https://www.youtube.com/watch?v=RFLyozPOeVQ&t=95s",
        "_blank"
    );


}