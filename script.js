
// Music Library
const songs = [
    {
        title: "Midnight City",
        artist: "M83",
        src: "songs/song1.mp3",
        cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600"
    },
    {
        title: "Dreams",
        artist: "Chill Vibes",
        src: "songs/song2.mp3",
        cover: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=600"
    },
    {
        title: "Summer Nights",
        artist: "The Weekend",
        src: "songs/song3.mp3",
        cover: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600"
    }
];

// HTML Elements
const audioPlayer = document.getElementById("audioPlayer");
const albumArt = document.getElementById("albumArt");
const songTitle = document.getElementById("songTitle");
const songArtist = document.getElementById("songArtist");

const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const shuffleBtn = document.getElementById("shuffleBtn");
const repeatBtn = document.getElementById("repeatBtn");

const progressBar = document.getElementById("progressBar");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");
const volumeBar = document.getElementById("volumeBar");

const playlist = document.getElementById("playlist");
const songCount = document.getElementById("songCount");

// Player State
let currentSongIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;

// Default volume
audioPlayer.volume = 0.7;

// Format seconds into minutes and seconds
function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}

// Load a song
function loadSong(index) {
    currentSongIndex = index;

    const song = songs[currentSongIndex];

    audioPlayer.src = song.src;
    albumArt.src = song.cover;
    songTitle.textContent = song.title;
    songArtist.textContent = song.artist;

    progressBar.value = 0;
    currentTime.textContent = "0:00";
    duration.textContent = "0:00";

    renderPlaylist();
}

// Play song
async function playSong() {
    try {
        await audioPlayer.play();
        isPlaying = true;
        playBtn.textContent = "Ⅱ";
    } catch (error) {
        isPlaying = false;
        playBtn.textContent = "▶";
        console.error("Unable to play this song:", error);
    }
}

// Pause song
function pauseSong() {
    audioPlayer.pause();
    isPlaying = false;
    playBtn.textContent = "▶";
}

// Play / Pause button
playBtn.addEventListener("click", () => {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

// Next song
function nextSong() {
    if (isShuffle && songs.length > 1) {
        let randomIndex;

        do {
            randomIndex = Math.floor(Math.random() * songs.length);
        } while (randomIndex === currentSongIndex);

        currentSongIndex = randomIndex;
    } else {
        currentSongIndex = (currentSongIndex + 1) % songs.length;
    }

    loadSong(currentSongIndex);
    playSong();
}

// Previous song
function previousSong() {
    if (audioPlayer.currentTime > 3) {
        audioPlayer.currentTime = 0;
        return;
    }

    currentSongIndex =
        (currentSongIndex - 1 + songs.length) % songs.length;

    loadSong(currentSongIndex);
    playSong();
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", previousSong);

// Update progress bar and time
audioPlayer.addEventListener("timeupdate", () => {
    if (audioPlayer.duration) {
        const progress =
            (audioPlayer.currentTime / audioPlayer.duration) * 100;

        progressBar.value = progress;

        currentTime.textContent = formatTime(audioPlayer.currentTime);
    }
});

// Display song duration
audioPlayer.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audioPlayer.duration);
});

// Seek through the song
progressBar.addEventListener("input", () => {
    if (audioPlayer.duration) {
        audioPlayer.currentTime =
            (progressBar.value / 100) * audioPlayer.duration;
    }
});

// Volume control
volumeBar.addEventListener("input", () => {
    audioPlayer.volume = Number(volumeBar.value);
});

// Autoplay when a song ends
audioPlayer.addEventListener("ended", () => {
    if (isRepeat) {
        audioPlayer.currentTime = 0;
        playSong();
    } else {
        nextSong();
    }
});

// Shuffle
shuffleBtn.addEventListener("click", () => {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle("active", isShuffle);
});

// Repeat
repeatBtn.addEventListener("click", () => {
    isRepeat = !isRepeat;
    repeatBtn.classList.toggle("active", isRepeat);
});

// Render playlist
function renderPlaylist() {
    playlist.innerHTML = "";

    songCount.textContent = `${songs.length} SONGS`;

    songs.forEach((song, index) => {
        const item = document.createElement("div");

        item.className = "playlist-item";

        if (index === currentSongIndex) {
            item.classList.add("active");
        }

        item.innerHTML = `
            <img src="${song.cover}" alt="Album artwork">
            <div class="playlist-song-info">
                <h3>${song.title}</h3>
                <p>${song.artist}</p>
            </div>
            <span class="play-indicator">
                ${index === currentSongIndex && isPlaying ? "♫" : "▶"}
            </span>
        `;

        item.addEventListener("click", () => {
            loadSong(index);
            playSong();
        });

        playlist.appendChild(item);
    });
}

// Keep play state and playlist indicator synchronized
audioPlayer.addEventListener("play", () => {
    isPlaying = true;
    playBtn.textContent = "Ⅱ";
    renderPlaylist();
});

audioPlayer.addEventListener("pause", () => {
    isPlaying = false;
    playBtn.textContent = "▶";
    renderPlaylist();
});

// Start the player
loadSong(currentSongIndex);
