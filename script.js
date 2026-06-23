// =========================
// LOAD DATA
// =========================

const coupleName = document.getElementById("coupleName");
const loveMessage = document.getElementById("loveMessage");
const avatar = document.getElementById("avatar");

coupleName.innerHTML =
`${LOVE_DATA.boyName} ❤️ ${LOVE_DATA.girlName}`;

loveMessage.innerHTML =
LOVE_DATA.message;

avatar.src =
LOVE_DATA.avatar;


// =========================
// LETTER
// =========================

const openLetterBtn =
document.getElementById("openLetterBtn");

const letterModal =
document.getElementById("letterModal");

const closeModal =
document.getElementById("closeModal");

const letterContent =
document.getElementById("letterContent");

letterContent.innerHTML =
LOVE_DATA.letter;

openLetterBtn.addEventListener(
"click",
() => {
    letterModal.style.display = "flex";
}
);

closeModal.addEventListener(
"click",
() => {
    letterModal.style.display = "none";
}
);

window.addEventListener(
"click",
(e) => {
    if(e.target === letterModal){
        letterModal.style.display = "none";
    }
}
);


// =========================
// MUSIC
// =========================

const music =
document.getElementById("bgMusic");

const musicBtn =
document.getElementById("musicBtn");

music.src =
LOVE_DATA.music;

let playing = false;

musicBtn.addEventListener(
"click",
() => {

    if(!playing){

        music.play();

        musicBtn.innerHTML = "⏸️";

        playing = true;
    }
    else{

        music.pause();

        musicBtn.innerHTML = "🎵";

        playing = false;
    }

}
);


// =========================
// COUNTDOWN
// =========================

const dayEl =
document.getElementById("days");

const hourEl =
document.getElementById("hours");

const minuteEl =
document.getElementById("minutes");

const secondEl =
document.getElementById("seconds");

function updateCountdown(){

    const start =
    new Date(
        LOVE_DATA.startDate
    );

    const now =
    new Date();

    const diff =
    now - start;

    const totalSeconds =
    Math.floor(diff / 1000);

    const days =
    Math.floor(totalSeconds / 86400);

    const hours =
    Math.floor(
        (totalSeconds % 86400)
        / 3600
    );

    const minutes =
    Math.floor(
        (totalSeconds % 3600)
        / 60
    );

    const seconds =
    totalSeconds % 60;

    dayEl.innerHTML =
    days;

    hourEl.innerHTML =
    hours;

    minuteEl.innerHTML =
    minutes;

    secondEl.innerHTML =
    seconds;
}

setInterval(
updateCountdown,
1000
);

updateCountdown();


// =========================
// HEART PARTICLES
// =========================

const canvas =
document.getElementById(
"heartCanvas"
);

const ctx =
canvas.getContext("2d");

function resize(){

    canvas.width =
    window.innerWidth;

    canvas.height =
    window.innerHeight;
}

resize();

window.addEventListener(
"resize",
resize
);

const particles = [];

function heartShape(t){

    return {

        x:
        16 *
        Math.pow(
            Math.sin(t),
            3
        ),

        y:
        -(
            13 * Math.cos(t)
            - 5 * Math.cos(2*t)
            - 2 * Math.cos(3*t)
            - Math.cos(4*t)
        )
    };
}

for(let i=0;i<2500;i++){

    const t =
    Math.random()
    * Math.PI
    * 2;

    const p =
    heartShape(t);

    particles.push({

        x:
        (Math.random()-0.5)
        * 4000,

        y:
        (Math.random()-0.5)
        * 4000,

        tx:
        p.x * 22,

        ty:
        p.y * 22,

        speed:
        0.015
        +
        Math.random()
        * 0.03,

        size:
        Math.random()
        * 3
        + 1
    });

}

function drawHeart(
x,
y,
size
){

    ctx.save();

    ctx.translate(x,y);

    ctx.scale(size,size);

    ctx.beginPath();

    ctx.moveTo(0,0);

    ctx.bezierCurveTo(
        0,-3,
        -5,-5,
        -5,0
    );

    ctx.bezierCurveTo(
        -5,4,
        0,7,
        0,10
    );

    ctx.bezierCurveTo(
        0,7,
        5,4,
        5,0
    );

    ctx.bezierCurveTo(
        5,-5,
        0,-3,
        0,0
    );

    ctx.fillStyle =
    "#ff4da6";

    ctx.shadowColor =
    "#ff4da6";

    ctx.shadowBlur =
    15;

    ctx.fill();

    ctx.restore();
}

function animate(){

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    const cx =
    canvas.width / 2;

    const cy =
    canvas.height / 2;

    const beat =
    1 +
    Math.sin(
        Date.now()
        * 0.005
    ) * 0.08;

    particles.forEach(
    particle => {

        particle.x +=
        (
            particle.tx * beat
            -
            particle.x
        )
        *
        particle.speed;

        particle.y +=
        (
            particle.ty * beat
            -
            particle.y
        )
        *
        particle.speed;

        drawHeart(
            cx + particle.x,
            cy + particle.y,
            particle.size
        );

    });

    requestAnimationFrame(
        animate
    );
}

animate();


// =========================
// AUTO FADE IN
// =========================

document.body.style.opacity = 0;

window.onload = () => {

    document.body.style.transition =
    "opacity 2s";

    document.body.style.opacity = 1;
};