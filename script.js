let songs = [
    {
        title: "Golden Hour",
        artist: "Telecasted",
        file: "songs/Golden Hour - Telecasted.mp3",
        image: "images/time.jpg"
    },
    {
        title: "Gone Away",
        artist: "Blue Beat Review",
        file: "songs/Gone Away - Blue Beat Review.mp3",
        image: "images/guitar.jpg"
    },
    {
        title: "Halfway In",
        artist: "Anno Domini Beats",
        file: "songs/Halfway In - Anno Domini Beats.mp3",
        image: "images/piano.jpg"
    },
    {
        title: "I Gave You My Heart",
        artist: "Jeremy Black",
        file: "songs/I Gave You My Heart - Jeremy Black.mp3",
        image: "images/guitar.jpg"
    },
    {
        title: "In The Morning",
        artist: "Blue Beat Review",
        file: "songs/In The Morning - Blue Beat Review.mp3",
        image: "images/time.jpg"
    },
    {
        title: "Kuntry Boy",
        artist: "Anno Domini Beats",
        file: "songs/Kuntry Boy - Anno Domini Beats.mp3",
        image: "images/piano.jpg"
    },
    {
        title: "Lost Myself",
        artist: "Lalanne",
        file: "songs/Lost Myself - Lalanne.mp3",
        image: "images/guitar.jpg"
    },
    {
        title: "Take Me Back",
        artist: "NEFFEX",
        file: "songs/Take Me Back - NEFFEX.mp3",
        image: "images/piano.jpg"
    },
    {
        title: "Wait Too Long",
        artist: "Anno Domini Beats",
        file: "songs/Wait Too Long - Anno Domini Beats.mp3",
        image: "images/time.jpg"
    },
    {
        title: "Wildfire",
        artist: "Jessie Villa",
        file: "songs/Wildfire - Jessie Villa.mp3",
        image: "images/guitar.jpg"
    }
];

let music = document.querySelector("audio");
let musicDuration = document.querySelector(".end");
let image = document.querySelector(".cover");
let musicName = document.querySelector(".description h1");
let artistName = document.querySelector(".artist");
let progressBar = document.querySelector("progress");
let progressButton = document.querySelector(".bar");
let progressPoint = document.querySelector(".point");
let spentTime = document.querySelector(".start");
let playButton = document.querySelector(".play-button");
let pauseButton = document.querySelector(".pause-button");
let playlist = document.querySelector(".playlist");
let currentSong = 0;
let isPlaying = false;

buildPlaylist();
loadSong(currentSong);

playButton.addEventListener("click", playMusic);
pauseButton.addEventListener("click", pauseMusic);
document.querySelector(".previous").addEventListener("click", previousSong);
document.querySelector(".next").addEventListener("click", nextSong);
progressButton.addEventListener("click", seekMusic);

music.addEventListener("timeupdate", updateBar);
music.addEventListener("loadedmetadata", updateDuration);
music.addEventListener("ended", nextSong);

function buildPlaylist() {
    playlist.innerHTML = "";

    songs.forEach(function(song, index) {
        let item = document.createElement("li");
        let button = document.createElement("button");

        button.type = "button";
        button.className = "track";
        button.innerHTML = `
            <span class="track-number">${String(index + 1).padStart(2, "0")}</span>
            <span class="track-info">
                <strong>${song.title}</strong>
                <small>${song.artist}</small>
            </span>
            <i class="fas fa-play"></i>
        `;

        button.addEventListener("click", function() {
            currentSong = index;
            loadSong(currentSong);
            playMusic();
        });

        item.appendChild(button);
        playlist.appendChild(item);
    });
}

function loadSong(index) {
    let song = songs[index];

    musicName.textContent = song.title;
    artistName.textContent = song.artist;
    image.src = song.image;
    image.alt = song.title + " cover";
    music.src = song.file;
    progressBar.value = 0;
    progressPoint.style.left = "0%";
    spentTime.textContent = "0:00";
    musicDuration.textContent = "0:00";
    updateActiveTrack();
}

function playMusic() {
    isPlaying = true;
    music.play();
    pauseButton.style.display = "inline-flex";
    playButton.style.display = "none";
    updateActiveTrack();
}

function pauseMusic() {
    isPlaying = false;
    music.pause();
    pauseButton.style.display = "none";
    playButton.style.display = "inline-flex";
    updateActiveTrack();
}

function previousSong() {
    currentSong--;
    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }

    loadSong(currentSong);
    playMusic();
}

function nextSong() {
    currentSong++;
    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    loadSong(currentSong);
    playMusic();
}

function updateDuration() {
    musicDuration.textContent = secondsToMinutes(Math.floor(music.duration));
}

function updateBar() {
    if (!music.duration) {
        return;
    }

    let progress = (music.currentTime / music.duration) * 100;
    progressBar.value = progress;
    progressPoint.style.left = progress + "%";
    spentTime.textContent = secondsToMinutes(Math.floor(music.currentTime));
}

function seekMusic(event) {
    if (!music.duration) {
        return;
    }

    let barSize = progressButton.getBoundingClientRect();
    let clickPosition = event.clientX - barSize.left;
    let percentage = clickPosition / barSize.width;
    music.currentTime = percentage * music.duration;
}

function updateActiveTrack() {
    let tracks = document.querySelectorAll(".track");

    tracks.forEach(function(track, index) {
        let icon = track.querySelector("i");
        let isActive = index === currentSong;

        track.classList.toggle("active", isActive);
        icon.className = isActive && isPlaying ? "fas fa-volume-up" : "fas fa-play";
    });
}

function secondsToMinutes(seconds) {
    let minuteCampus = Math.floor(seconds / 60);
    let secondCampus = seconds % 60;

    if (secondCampus < 10) {
        secondCampus = "0" + secondCampus;
    }

    return minuteCampus + ":" + secondCampus;
}
