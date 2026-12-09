// ==============================
// DREAMSPACE - AMBIENT MUSIC
// ==============================

const ambientAudio = document.getElementById("ambientAudio");
const musicToggle = document.getElementById("musicToggle");
const volumeControl = document.getElementById("volumeControl");
const musicPlayer = document.getElementById("musicPlayer");

// Initial settings
ambientAudio.volume = volumeControl.value;
ambientAudio.loop = true;

// Update player appearance
function updateMusicPlayer() {

    if (ambientAudio.paused) {
        musicToggle.textContent = "▶";
        musicToggle.setAttribute("aria-label", "Play music");
        musicPlayer.classList.remove("playing");
    } else {
        musicToggle.textContent = "Ⅱ";
        musicToggle.setAttribute("aria-label", "Pause music");
        musicPlayer.classList.add("playing");
    }

}

// Play music
function playMusic() {

    ambientAudio.play()
        .then(() => {
            updateMusicPlayer();
        })
        .catch(() => {
            updateMusicPlayer();
            console.log("Autoplay blocked. Click play to start music.");
        });

}

// Play / Pause button
musicToggle.addEventListener("click", () => {

    if (ambientAudio.paused) {
        playMusic();
    } else {
        ambientAudio.pause();
        updateMusicPlayer();
    }

});

// Volume control
volumeControl.addEventListener("input", () => {

    ambientAudio.volume = volumeControl.value;

});

// Listen for audio events
ambientAudio.addEventListener("play", updateMusicPlayer);
ambientAudio.addEventListener("pause", updateMusicPlayer);
ambientAudio.addEventListener("ended", updateMusicPlayer);

// Attempt autoplay
playMusic();