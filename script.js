// =====================================
// DIPU ❤️ PAYAL - FINAL PREMIUM EDITION
// =====================================


// HELPER FUNCTION
function getElement(id) {
    return document.getElementById(id);
}


// MODAL
function showModal(title, message, symbol = "♥") {

    getElement("modalTitle").textContent = title;
    getElement("modalText").textContent = message;
    getElement("modalSymbol").textContent = symbol;

    getElement("modal").classList.add("show");

}

function closeModal() {
    getElement("modal").classList.remove("show");
}


// WELCOME SCREEN
getElement("enterButton").addEventListener("click", function () {

    getElement("welcomeScreen").classList.add("hide");

    showModal(
        "Welcome!",
        "Welcome to a little world of beautiful memories. ❤️"
    );

});


// NAVIGATION
getElement("menuToggle").addEventListener("click", function () {

    getElement("navLinks").classList.toggle("active");

});

document.querySelectorAll("#navLinks a").forEach(link => {

    link.addEventListener("click", function () {

        getElement("navLinks").classList.remove("active");

    });

});


// THEME SWITCHER
getElement("themeButton").addEventListener("click", function () {

    document.body.classList.toggle("light-theme");

    const icon = this.querySelector("i");

    if (document.body.classList.contains("light-theme")) {

        icon.className = "fa-solid fa-moon";

    } else {

        icon.className = "fa-solid fa-sun";

    }

});


// RELATIONSHIP COUNTER
// Temporary date: April 1, 2016.
// JavaScript months start from 0, so April = 3.

const relationshipStart = new Date(2016, 3, 1);

function updateRelationshipCounter() {

    const now = new Date();

    let years = now.getFullYear() - relationshipStart.getFullYear();

    let months = now.getMonth() - relationshipStart.getMonth();

    let days = now.getDate() - relationshipStart.getDate();

    if (days < 0) {

        months--;

        const previousMonth = new Date(
            now.getFullYear(),
            now.getMonth(),
            0
        );

        days += previousMonth.getDate();

    }

    if (months < 0) {

        years--;

        months += 12;

    }

    getElement("years").textContent = years;
    getElement("months").textContent = months;
    getElement("days").textContent = days;

}

updateRelationshipCounter();


// PHOTO GALLERY
const galleryPhotos = Array.from(
    document.querySelectorAll(".memory-photo")
);

let currentPhotoIndex = 0;

function openPhoto(index) {

    currentPhotoIndex = index;

    const photo = galleryPhotos[index];

    const image = photo.querySelector("img");

    const caption = photo.parentElement.querySelector(".photo-caption");

    getElement("lightboxImage").src = image.src;

    getElement("lightboxCaption").textContent = caption.textContent;

    getElement("lightbox").classList.add("active");

}

galleryPhotos.forEach((photo, index) => {

    photo.addEventListener("click", () => {

        openPhoto(index);

    });

});

function changePhoto(direction) {

    currentPhotoIndex += direction;

    if (currentPhotoIndex < 0) {
        currentPhotoIndex = galleryPhotos.length - 1;
    }

    if (currentPhotoIndex >= galleryPhotos.length) {
        currentPhotoIndex = 0;
    }

    openPhoto(currentPhotoIndex);

}

getElement("photoPrev").addEventListener("click", () => {
    changePhoto(-1);
});

getElement("photoNext").addEventListener("click", () => {
    changePhoto(1);
});

function closeLightbox() {

    getElement("lightbox").classList.remove("active");

}

getElement("lightboxClose").addEventListener("click", closeLightbox);

getElement("lightbox").addEventListener("click", function (event) {

    if (event.target === this) {
        closeLightbox();
    }

});


// LOVE LETTER
getElement("openLetterButton").addEventListener("click", function () {

    getElement("letterContent").classList.add("show");

    getElement("letterContent").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});

getElement("closeLetterButton").addEventListener("click", function () {

    getElement("letterContent").classList.remove("show");

});


// =====================================
// MUSIC PLAYER - 10 SONGS
// =====================================

const music = getElement("backgroundMusic");

const songs = [

    {
        name: "Our Special Song - 1",
        file: "assets/music/song-1.mp3"
    },

    {
        name: "Our Special Song - 2",
        file: "assets/music/song-2.mp3"
    },

    {
        name: "Our Special Song - 3",
        file: "assets/music/song-3.mp3"
    },

    {
        name: "Our Special Song - 4",
        file: "assets/music/song-4.mp3"
    },

    {
        name: "Our Special Song - 5",
        file: "assets/music/song-5.mp3"
    },

    {
        name: "Our Special Song - 6",
        file: "assets/music/song-6.mp3"
    },

    {
        name: "Our Special Song - 7",
        file: "assets/music/song-7.mp3"
    },

    {
        name: "Our Special Song - 8",
        file: "assets/music/song-8.mp3"
    },

    {
        name: "Our Special Song - 9",
        file: "assets/music/song-9.mp3"
    },

    {
        name: "Our Special Song - 10",
        file: "assets/music/song-10.mp3"
    }

];

let currentSongIndex = 0;


// LOAD SONG
function loadSong(index) {

    currentSongIndex = index;

    music.src = songs[index].file;

    getElement("songTitle").textContent = songs[index].name;

    getElement("musicStatus").textContent =
        "Song ready hai. Play button dabao.";

    getElement("currentTime").textContent = "0:00";

    getElement("duration").textContent = "0:00";

    getElement("musicProgress").value = 0;

    music.load();

    getElement("musicButton").innerHTML =
        '<i class="fa-solid fa-play"></i>';

}


// PLAY MUSIC
async function playMusic() {

    try {

        await music.play();

        getElement("musicButton").innerHTML =
            '<i class="fa-solid fa-pause"></i>';

        getElement("musicStatus").textContent =
            "Ab music enjoy karo! 🎵";

    } catch (error) {

        console.error("Music playback error:", error);

        getElement("musicStatus").textContent =
            "Music load nahi hua. File aur filename check karo.";

        showModal(
            "Music Play Nahi Hua",
            "MP3 file ko assets/music folder mein check karo. Filename aur extension bhi verify karo."
        );

    }

}


// PAUSE MUSIC
function pauseMusic() {

    music.pause();

    getElement("musicButton").innerHTML =
        '<i class="fa-solid fa-play"></i>';

    getElement("musicStatus").textContent =
        "Music pause hai.";

}


// PLAY / PAUSE BUTTON
getElement("musicButton").addEventListener("click", function () {

    if (music.paused) {

        playMusic();

    } else {

        pauseMusic();

    }

});


// NEXT SONG
getElement("nextSong").addEventListener("click", function () {

    currentSongIndex =
        (currentSongIndex + 1) % songs.length;

    loadSong(currentSongIndex);

    playMusic();

});


// PREVIOUS SONG
getElement("previousSong").addEventListener("click", function () {

    currentSongIndex =
        (currentSongIndex - 1 + songs.length) % songs.length;

    loadSong(currentSongIndex);

    playMusic();

});


// AUTOMATIC NEXT SONG
music.addEventListener("ended", function () {

    currentSongIndex =
        (currentSongIndex + 1) % songs.length;

    loadSong(currentSongIndex);

    playMusic();

});


// SONG DURATION
music.addEventListener("loadedmetadata", function () {

    getElement("duration").textContent =
        formatTime(music.duration);

});


// MUSIC PROGRESS
music.addEventListener("timeupdate", function () {

    if (!Number.isFinite(music.duration)) return;

    const progress =
        (music.currentTime / music.duration) * 100;

    getElement("musicProgress").value = progress;

    getElement("currentTime").textContent =
        formatTime(music.currentTime);

});


// CHANGE SONG POSITION
getElement("musicProgress").addEventListener("input", function () {

    if (Number.isFinite(music.duration)) {

        music.currentTime =
            (this.value / 100) * music.duration;

    }

});


// MUSIC ERROR
music.addEventListener("error", function () {

    getElement("musicStatus").textContent =
        "Song file nahi mil rahi. Music folder check karo.";

    console.error(
        "Audio file error. Check the MP3 filename and folder path."
    );

});


// FORMAT TIME
function formatTime(time) {

    if (!Number.isFinite(time)) return "0:00";

    const minutes = Math.floor(time / 60);

    const seconds = Math.floor(time % 60);

    return minutes + ":" + String(seconds).padStart(2, "0");

}


// FIRST SONG LOAD
loadSong(0);


// =====================================
// DAILY SURPRISE
// =====================================

const dailyMessages = [

    "Payal, tumhari smile kisi bhi ordinary day ko special bana sakti hai. Hamesha aise hi smile karti rehna! ❤️",

    "Kabhi apne dreams ko chhota mat samajhna. Tum mein unhe achieve karne ki poori capability hai. ✨",

    "Life ki sabse beautiful cheezein aksar chhote-chhote moments mein chhupi hoti hain. Unhe enjoy karna mat bhoolna.",

    "Aaj ka din tumhare liye happiness, positive vibes aur beautiful surprises lekar aaye. 🌸",

    "Tumhari har ek achievement special hai. Apne aap par bharosa rakhna aur hamesha aage badhte rehna.",

    "Agar kabhi din boring lage, toh yaad rakhna ki duniya mein bahut saari beautiful possibilities tumhara wait kar rahi hain. ❤️",

    "Kuch log life mein aakar ordinary moments ko bhi memorable bana dete hain. Tum un special memories ka hissa ho.",

    "Payal, tumhare saare beautiful dreams poore hon. Tumhe life mein woh sab mile jiske liye tum mehnat karti ho. 🌷",

    "Har din perfect nahi hota, lekin har din mein kuch na kuch achha zaroor hota hai. Bas use notice karna.",

    "Ek chhoti si reminder: Tum important ho, tumhari happiness important hai aur tumhare dreams bhi important hain. ❤️",

    "2016 se lekar aaj tak bahut saare moments aaye, aur har memory apni jagah special hai.",

    "Aaj thoda extra smile karna, kyunki tumhari smile is little website ki sabse beautiful inspiration hai. 😊"

];


getElement("dailyButton").addEventListener("click", function () {

    const randomIndex =
        Math.floor(Math.random() * dailyMessages.length);

    getElement("dailyMessage").textContent =
        dailyMessages[randomIndex];

    createPetalBurst(12);

});


// =====================================
// MEMORY JAR
// =====================================

const jarMessages = [

    "Kuch yaadein kabhi purani nahi hoti, bas unki value waqt ke saath aur badh jaati hai. ❤️",

    "Har photograph ke peeche ek kahani hoti hai, aur har kahani ka apna ek special moment.",

    "Kabhi-kabhi ek chhoti si smile poore din ko beautiful bana deti hai.",

    "April 2016 ek shuruaat thi, aur uske baad kitni saari memories judti chali gayi. ✨",

    "Zindagi mein hamesha naye experiences ke liye ready rehna, kyunki best memories abhi aani baaki hain.",

    "Jo moments humein khushi dete hain, unhe hamesha dil ke kareeb rakhna.",

    "Har naye din ke saath ek nayi opportunity aati hai. Keep growing and keep smiling!",

    "Ek beautiful memory kabhi sirf photo nahi hoti, woh ek feeling bhi hoti hai. ❤️"

];


getElement("jarButton").addEventListener("click", function () {

    const randomIndex =
        Math.floor(Math.random() * jarMessages.length);

    getElement("jarMessage").textContent =
        jarMessages[randomIndex];

    createPetalBurst(15);

});


// =====================================
// ANNIVERSARY COUNTDOWN
// =====================================
// Temporary anniversary date: April 1.

function updateCountdown() {

    const now = new Date();

    let nextAnniversary =
        new Date(now.getFullYear(), 3, 1, 0, 0, 0);

    if (now >= nextAnniversary) {

        nextAnniversary =
            new Date(now.getFullYear() + 1, 3, 1, 0, 0, 0);

    }

    const difference =
        nextAnniversary.getTime() - now.getTime();

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    getElement("countDays").textContent = days;

    getElement("countHours").textContent =
        String(hours).padStart(2, "0");

    getElement("countMinutes").textContent =
        String(minutes).padStart(2, "0");

    getElement("countSeconds").textContent =
        String(seconds).padStart(2, "0");

}

updateCountdown();

setInterval(updateCountdown, 1000);


// =====================================
// HEART GAME
// =====================================

let heartScore = 0;

const heartGame = getElement("heartGame");

const gameHeart = document.querySelector(".game-heart");


function moveGameHeart() {

    const maxX =
        heartGame.clientWidth - gameHeart.offsetWidth;

    const maxY =
        heartGame.clientHeight - gameHeart.offsetHeight;

    const randomX = Math.random() * Math.max(0, maxX);

    const randomY = Math.random() * Math.max(0, maxY);

    gameHeart.style.left = randomX + "px";

    gameHeart.style.top = randomY + "px";

    gameHeart.style.transform = "none";

}


gameHeart.addEventListener("click", function () {

    if (heartScore >= 5) return;

    heartScore++;

    getElement("heartScore").textContent = heartScore;

    if (heartScore >= 5) {

        getElement("gameMessage").textContent =
            "Congratulations! Tumne saare five hearts collect kar liye! ❤️";

        gameHeart.style.display = "none";

        showModal(
            "Game Completed!",
            "Bahut badhiya! Tumne saare five hearts collect kar liye.",
            "❤️"
        );

    } else {

        getElement("gameMessage").textContent =
            "Great! Abhi " + (5 - heartScore) + " hearts aur collect karo.";

        moveGameHeart();

    }

});


getElement("resetGame").addEventListener("click", function () {

    heartScore = 0;

    getElement("heartScore").textContent = "0";

    getElement("gameMessage").textContent =
        "Heart par click karke collect karo!";

    gameHeart.style.display = "block";

    moveGameHeart();

});


// =====================================
// SECRET ROOM
// =====================================

getElement("unlockButton").addEventListener("click", function () {

    const password =
        getElement("secretPassword").value.trim();

    if (password === "2016") {

        getElement("secretMessage").classList.add("show");

        getElement("secretPassword").value = "";

        createPetalBurst(20);

    } else {

        showModal(
            "Incorrect Password",
            "Code sahi nahi hai. Ek baar phir try karo.",
            "🔒"
        );

    }

});


// =====================================
// FINAL SURPRISE
// =====================================
// APPROXIMATELY 100 WORDS

const finalButton = getElement("finalButton");

const finalMessage = getElement("finalMessage");


finalButton.addEventListener("click", function () {

    finalMessage.innerHTML = `

        <span class="final-heart">♥</span>

        <h3>Dear Payal, ❤️</h3>

        <p>
            Pata hai, April 2016 se lekar aaj tak kitne saare
            moments aaye hain. Kuch yaadein humein hasati hain,
            kuch special feelings deti hain, aur kuch hamesha
            dil ke kareeb rehti hain. Tumhari smile aur tumhari
            happiness mere liye bahut special hai. Main chahta
            hoon ki tum apne har dream ko poora karo, life mein
            bahut success pao aur hamesha khush raho. Ye chhoti
            si website meri taraf se ek special effort hai,
            jisme hamari memories, kuch beautiful words aur
            bahut saari feelings hain. Aane wale har chapter
            mein naye experiences aur khoobsurat yaadein judti
            rahein.
        </p>

        <h3>Hamesha Khush Rahna! 🌸</h3>

        <strong>With Love,<br>Dipu & Payal ❤️</strong>

    `;

    finalMessage.classList.add("show-message");

    createPetalBurst(30);

    finalMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


// =====================================
// PETAL ANIMATION
// =====================================

function createPetalBurst(amount = 15) {

    const container = getElement("floatingHearts");

    for (let i = 0; i < amount; i++) {

        const heart = document.createElement("span");

        heart.className = "floating-heart";

        heart.textContent = "♥";

        heart.style.left = Math.random() * 100 + "%";

        heart.style.fontSize =
            (15 + Math.random() * 25) + "px";

        heart.style.animationDuration =
            (3 + Math.random() * 4) + "s";

        container.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 7500);

    }

}


// RANDOM FLOATING HEARTS
setInterval(() => {

    createPetalBurst(1);

}, 1800);


// =====================================
// MODAL BUTTONS
// =====================================

getElement("modalClose").addEventListener("click", closeModal);

getElement("modalOkay").addEventListener("click", closeModal);

getElement("modal").addEventListener("click", function (event) {

    if (event.target === this) {
        closeModal();
    }

});


// =====================================
// KEYBOARD CONTROLS
// =====================================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeModal();

        closeLightbox();

        getElement("letterContent").classList.remove("show");

    }

    if (getElement("lightbox").classList.contains("active")) {

        if (event.key === "ArrowRight") {
            changePhoto(1);
        }

        if (event.key === "ArrowLeft") {
            changePhoto(-1);
        }

    }

});


// =====================================
// WEBSITE READY
// =====================================

console.log("Dipu ❤️ Payal Premium Website Loaded Successfully!");