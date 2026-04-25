const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const loopBtn = document.getElementById("loopBtn");
const progress = document.getElementById("progress");
const current = document.getElementById("current");
const duration = document.getElementById("duration");

// Твой список песен (добавил 4 пустых места, впиши названия файлов)
const songs = [
  "music.mp3", 
  "track2.mp3", 
  "track3.mp3",
  "track4.mp3", // Добавь сюда имя 4-го файла
  "track5.mp3", // Добавь сюда имя 5-го файла
    // Добавь сюда имя 7-го файла
];

let songIndex = 0;
let isLooping = false;

function loadSong(index) {
    audio.src = songs[index];
}

playBtn.onclick = () => {
    if (audio.paused) {
        audio.play();
        playBtn.textContent = "⏸";
    } else {
        audio.pause();
        playBtn.textContent = "▶";
    }
};

nextBtn.onclick = () => {
    songIndex = (songIndex + 1) % songs.length;
    loadSong(songIndex);
    audio.play();
    playBtn.textContent = "⏸";
};

prevBtn.onclick = () => {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    loadSong(songIndex);
    audio.play();
    playBtn.textContent = "⏸";
};

loopBtn.onclick = () => {
    isLooping = !isLooping;
    loopBtn.textContent = isLooping ? "🔁 On" : "🔁 Off";
    // Меняем стиль кнопки при включении
    loopBtn.style.background = isLooping ? "#444" : "#fff";
    loopBtn.style.color = isLooping ? "#fff" : "#000";
};

audio.ontimeupdate = () => {
    if (audio.duration) {
        const pct = (audio.currentTime / audio.duration) * 100;
        progress.value = pct;
        current.textContent = format(audio.currentTime);
    }
};

progress.oninput = () => {
    const time = (progress.value / 100) * audio.duration;
    audio.currentTime = time;
};

audio.onloadedmetadata = () => {
    duration.textContent = format(audio.duration);
};

audio.onended = () => {
    if (isLooping) {
        audio.currentTime = 0;
        audio.play();
    } else {
        nextBtn.click();
    }
};

function format(s) {
    let min = Math.floor(s / 60);
    let sec = Math.floor(s % 60);
    return `${min}:${sec < 10 ? "0" : ""}${sec}`;
}

loadSong(songIndex);