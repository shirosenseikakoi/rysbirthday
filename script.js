/* =====================================
SCRIPT.JS PART 1
PAGE SYSTEM + QUESTIONS
===================================== */

let currentPage = 1;

const music = document.getElementById("bgMusic");

/* ==========================
PAGE NAVIGATION
========================== */

function nextPage(pageNumber){


document
    .querySelectorAll(".page")
    .forEach(page => {
        page.classList.remove("active");
    });

document
    .getElementById("page" + pageNumber)
    .classList.add("active");

currentPage = pageNumber;


}

/* ==========================
START EXPERIENCE
========================== */

function startExperience(){


if(music){

    music.volume = 0.35;

    music.play().catch(() => {
        console.log("Music autoplay blocked.");
    });

}

nextPage(2);


}

/* ==========================
QUESTION FLOW
========================== */

function questionTwo(){


document
    .getElementById("question2")
    .classList.remove("hidden");


}

function finishQuestions(){


const response =
document.getElementById(
    "questionResponse"
);

response.innerHTML =
"Response Accepted. Confidence level successfully detected.";

setTimeout(() => {

    nextPage(3);

}, 1800);


}

/* ==========================
HELPER
========================== */

function randomNumber(min,max){


return Math.floor(
    Math.random() *
    (max - min + 1)
) + min;


}

const winningGift = Math.floor(Math.random() * 6);

function openGift(index, element){

    const result =
    document.getElementById("giftResult");

    element.classList.add("opened");

    const badGifts = [

        "You found taxes.",

        "You found disappointment.",

        "You found a receipt for absolutely nothing.",

        "You found a suspiciously judgmental cockatiel.",

        "You found expired birthday coupons."

    ];

    if(index === winningGift){

        result.innerHTML = `
            🎂 You found the birthday cake!
            <br><br>
            Proceeding to the Candle Ceremony...
        `;

        setTimeout(() => {

            nextPage(4);

        }, 2000);

    }

    else{

        result.innerHTML =
        badGifts[
            Math.floor(
                Math.random() *
                badGifts.length
            )
        ];

    }

}

/* ==========================
   MICROPHONE TEST
========================== */
function startMic(){

    const status =
    document.getElementById("micStatus");

    status.innerHTML =
    "🎤 Blow toward the microphone...";

    navigator.mediaDevices.getUserMedia({
        audio:true
    })

    .then(stream => {

        const audioContext =
        new AudioContext();

        const analyser =
        audioContext.createAnalyser();

        const microphone =
        audioContext.createMediaStreamSource(stream);

        microphone.connect(analyser);

        analyser.fftSize = 256;

        const dataArray =
        new Uint8Array(
            analyser.frequencyBinCount
        );

        let blowCount = 0;

        function detect(){

            analyser.getByteFrequencyData(
                dataArray
            );

            let volume = 0;

            for(let i=0;i<dataArray.length;i++){

                volume += dataArray[i];

            }

            volume =
            volume /
            dataArray.length;

            if(volume > 45){

                blowCount++;

            }

            if(blowCount > 10){

                extinguishCandles();

                stream
                .getTracks()
                .forEach(track =>
                    track.stop()
                );

                return;
            }

            requestAnimationFrame(
                detect
            );

        }

        detect();

    })

    .catch(error => {

        status.innerHTML =
        "❌ Microphone access denied.";

        console.error(error);

    });

}

function extinguishCandles(){

    const flames =
    document.querySelectorAll(".flame");

    flames.forEach(flame => {

        flame.classList.add("out");

    });

    document.getElementById(
        "micStatus"
    ).innerHTML =
    "🎉 Candles extinguished!";

    launchConfetti();

    setTimeout(() => {

        nextPage(5);

    }, 2500);

}

function launchConfetti(){

    const container =
    document.createElement("div");

    container.id =
    "confetti-container";

    document.body.appendChild(
        container
    );

    for(let i=0;i<120;i++){

        const piece =
        document.createElement("div");

        piece.classList.add(
            "confetti"
        );

        piece.style.left =
        Math.random()*100 + "vw";

        piece.style.background =
        Math.random() > .5
        ? "#d4af37"
        : "#ffffff";

        piece.style.animationDelay =
        Math.random()*2 + "s";

        container.appendChild(
            piece
        );

    }

}