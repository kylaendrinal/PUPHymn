const audio = document.getElementById("audio");
const playPauseBtn = document.getElementById("playPause");
const progress = document.getElementById("progress");
const currentTimeDisplay = document.getElementById("currentTime");
const durationDisplay = document.getElementById("duration");
const lyrics = document.querySelectorAll("#lyrics p");
const lyricsContainer = document.getElementById("lyricsContainer");

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
}

function syncLyrics() {
    const currentTime = audio.currentTime;
    let currentLineIndex = 0;
    
    for (let i = 0; i < lyrics.length; i++) {
        const lineTime = parseInt(lyrics[i].getAttribute("data-time"));
        if (currentTime >= lineTime) {
            currentLineIndex = i;
        } else {
            break;
        }
    }

    const currentLine = lyrics[currentLineIndex];

    lyrics.forEach(l => l.classList.remove("active"));
    if (currentTime >= parseInt(currentLine.getAttribute("data-time"))) {
        currentLine.classList.add("active");
    }

    const containerHeight = lyricsContainer.clientHeight;
    const lineOffset = currentLine.offsetTop;
    const lineHeight = currentLine.clientHeight;
    const scrollPos = lineOffset - (containerHeight / 2) + (lineHeight / 2);

    lyricsContainer.scrollTo({
        top: scrollPos,
        behavior: currentTime === 0 ? "auto" : "smooth" 
    });
}

audio.addEventListener("loadedmetadata", () => {
    progress.max = Math.floor(audio.duration);
    durationDisplay.textContent = formatTime(audio.duration);
    syncLyrics(); 
});

window.addEventListener("resize", syncLyrics);

playPauseBtn.addEventListener("click", () => {
    if (audio.paused) {
        audio.play();
        playPauseBtn.innerHTML = "⏸";
    } else {
        audio.pause();
        playPauseBtn.innerHTML = "▶";
    }
});

audio.addEventListener("timeupdate", () => {
    progress.value = Math.floor(audio.currentTime);
    currentTimeDisplay.textContent = formatTime(audio.currentTime);
    syncLyrics();
});

progress.addEventListener("input", () => {
    audio.currentTime = progress.value;
    syncLyrics();
});

window.addEventListener("load", syncLyrics);