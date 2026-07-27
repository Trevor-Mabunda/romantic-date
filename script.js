// ==========================
// ELEMENTS
// ==========================
const loveLetter = document.getElementById("loveLetter");

const typingText = document.getElementById("typingText");

const nextGallery = document.getElementById("nextGallery");

const invitation = document.getElementById("invitation");


const finalDate = document.getElementById("finalDate");
const finalTime = document.getElementById("finalTime");
const finalPlace = document.getElementById("finalPlace");

const openBtn = document.getElementById("openBtn");
const landing = document.querySelector(".landing");
const proposal = document.getElementById("proposal");
const celebration = document.getElementById("celebration");
const planner = document.getElementById("planner");

const music = document.getElementById("bgMusic");

const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const continueBtn = document.getElementById("continueBtn");
const plannerBtn = document.getElementById("plannerBtn");

const tease = document.getElementById("tease");
const hearts = document.querySelector(".hearts");

// ==========================
// FLOATING HEARTS
// ==========================

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.animationDuration = Math.random() * 5 + 5 + "s";

    hearts.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 10000);

}

setInterval(createHeart, 300);

// ==========================
// OPEN BUTTON
// ==========================

// ==========================
// OPEN BUTTON
// ==========================

openBtn.addEventListener("click", () => {

    // Hide landing page
    landing.classList.add("hidden");

    // Show proposal page
    proposal.classList.remove("hidden");

    // Set music volume
    music.volume = 0.35;

    // Play music
    music.play().catch(error => {
        console.log("Music couldn't play automatically:", error);
    });

});

// ==========================
// MOVING NO BUTTON
// ==========================

const messages = [
    "Nice try 😂",
    "Catch me first 😜",
    "Nope ❤️",
    "Too slow 😆",
    "You'll never click me 😎",
    "I'm shy 🥹",
    "Try again 😂",
    "Almost!!"
];

function moveButton() {

    const x = Math.random() * (window.innerWidth - 220);
    const y = Math.random() * (window.innerHeight - 100);

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    noBtn.style.transform = `rotate(${Math.random() * 360}deg)`;

    tease.textContent =
        messages[Math.floor(Math.random() * messages.length)];

}

noBtn.addEventListener("mouseover", moveButton);

// ==========================
// YES BUTTON
// ==========================

yesBtn.addEventListener("click", () => {

    confetti({
        particleCount: 300,
        spread: 180,
        origin: { y: 0.6 }
    });

    proposal.classList.add("hidden");

    celebration.classList.remove("hidden");

});

// ==========================
// CONTINUE BUTTON
// ==========================

continueBtn.addEventListener("click",()=>{

    celebration.classList.add("hidden");

    planner.classList.remove("hidden");

});

// ==========================
// PLACE SELECTION
// ==========================

const placeCards = document.querySelectorAll(".place-card");

let selectedPlace = "";

placeCards.forEach(card => {

    card.addEventListener("click", () => {

        placeCards.forEach(c => c.classList.remove("selected"));

        card.classList.add("selected");

        selectedPlace = card.dataset.place;

    });

});


plannerBtn.addEventListener("click",()=>{

    const date=document.getElementById("date").value;

    const time=document.getElementById("time").value;

    if(date==="" || time==="" || selectedPlace===""){

        alert("Please complete everything ❤️");

        return;

    }

    finalDate.textContent=date;

    finalTime.textContent=time;

    finalPlace.textContent=selectedPlace;

    planner.classList.add("hidden");

    invitation.classList.remove("hidden");

});

invitation.addEventListener("click",()=>{

    invitation.classList.add("hidden");

    loveLetter.classList.remove("hidden");

    typeLetter();

});

const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", () => {

    if(music.paused){

        music.play();

        musicBtn.innerHTML = "🔊 Music";

    }else{

        music.pause();

        musicBtn.innerHTML = "🔇 Muted";

    }

});

const letter =

`Dear Beautiful ❤️,

I don't know exactly what the future holds,
but I know one thing...

Every moment spent with you
is a moment I never want to lose.

Thank you for making my days brighter,
my smiles bigger,
and my heart happier.

I'm really looking forward to our date,
and I hope it's the first
of many beautiful memories together.

See you soon. ❤️`;

function typeLetter(){

    typingText.innerHTML="";

    let i=0;

    const timer=setInterval(()=>{

        typingText.innerHTML += letter.charAt(i);

        i++;

        if(i>=letter.length){

            clearInterval(timer);

        }

    },40);

}

