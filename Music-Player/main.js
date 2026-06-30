var index     = 0;
var isPlaying = false;
var isLiked   = false;
var isRepeat  = false;
var player          = document.getElementById("audio-player");
var songImage       = document.getElementById("song-image");
var songName        = document.getElementById("song-name");
var artistName      = document.getElementById("artist-name");
var playBtn         = document.getElementById("play-btn");
var playIcon        = document.getElementById("play-icon");
var nextBtn         = document.getElementById("next-btn");
var prevBtn         = document.getElementById("prev-btn");
var likeBtn         = document.getElementById("like-btn");
var repeatBtn       = document.getElementById("repeat-btn");
var muteBtn         = document.getElementById("mute-btn");
var seek            = document.getElementById("seek");
var volumeInput     = document.getElementById("volume");
var currentTimeEl   = document.getElementById("current-time");
var durationEl      = document.getElementById("duration");
var playlist = document.getElementById("playlist");
var queueBtn = document.getElementById("queue-btn");

// ===================== Songs =====================

var songs = [
  {
    name: "Metkatef",
    artist: "Amir Eid",
    audio: "audios/1.mp3",
    image: "images/metkatf.jpg"
  },
  {
    name: "Eh El Akbar",
    artist: "Angham",
    audio: "audios/2.mp3",
    image: "images/Angam1.jpg"
  },
  {
    name: "Rah Rah",
    artist: "Abdel Halim Hafez",
    audio: "audios/3.mp3",
    image: "images/adlhaleem.webp"
  }
];




// ===================== load song =====================

function loadSong(i) {
  player.src        = songs[i].audio;
  songImage.src     = songs[i].image;
  songName.innerHTML   = songs[i].name;
  artistName.innerHTML = songs[i].artist;
  seek.value        = 0;
  currentTimeEl.innerHTML = "00:00";
  durationEl.innerHTML    = "00:00";
  updateSeekFill(0);
}

loadSong(index);
updateVolumeFill(volumeInput.value);

// ===================== play / pause =====================

playBtn.addEventListener("click", function () {
  if (isPlaying) {
    player.pause();
    playIcon.className = "fa-solid fa-play";
  } else {
    player.play();
    playIcon.className = "fa-solid fa-pause";
  }
  isPlaying = !isPlaying;
});

// ===================== next =====================

nextBtn.addEventListener("click", function () {
  index = (index + 1) % songs.length;
  loadSong(index);
  if (isPlaying) player.play();
});

// ===================== previous =====================

prevBtn.addEventListener("click", function () {
  if (player.currentTime > 3) {
    player.currentTime = 0;
    return;
  }
  index = (index - 1 + songs.length) % songs.length;
  loadSong(index);
  if (isPlaying) player.play();
});

// ===================== like =====================

likeBtn.addEventListener("click", function () {
  isLiked = !isLiked;
  var icon = likeBtn.querySelector("i");
  icon.className = isLiked ? "fa-solid fa-heart" : "fa-regular fa-heart";
  likeBtn.classList.toggle("like-active", isLiked);
});

// ===================== repeat =====================

repeatBtn.addEventListener("click", function () {
  isRepeat = !isRepeat;
  repeatBtn.classList.toggle("repeat-active", isRepeat);
});

// ===================== volume =====================

volumeInput.addEventListener("input", function () {
  player.volume = this.value;
  updateVolumeFill(this.value);

  if (player.muted) {
    player.muted = false;
    muteBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
  }
});

// ===================== mute =====================

muteBtn.addEventListener("click", function () {
  player.muted = !player.muted;
  muteBtn.innerHTML = player.muted
    ? '<i class="fa-solid fa-volume-xmark"></i>'
    : '<i class="fa-solid fa-volume-high"></i>';
});



player.addEventListener("loadedmetadata", function () {
  seek.max = player.duration;
  durationEl.innerHTML = formatTime(player.duration);
});

// ===================== time update =====================

player.addEventListener("timeupdate", function () {
  seek.value = player.currentTime;
  currentTimeEl.innerHTML = formatTime(player.currentTime);
  if (player.duration) {
    updateSeekFill(player.currentTime / player.duration);
  }
});

// ===================== seek =====================

seek.addEventListener("input", function () {
  player.currentTime = this.value;
});

// ===================== auto play next =====================

player.addEventListener("ended", function () {
  if (isRepeat) {
    player.currentTime = 0;
    player.play();
    return;
  }
  index = (index + 1) % songs.length;
  loadSong(index);
  player.play();
  playIcon.className = "fa-solid fa-pause";
  isPlaying = true;
});
function createPlaylist(){

    playlist.innerHTML="";

    for(var i=0;i<songs.length;i++){

        var item=document.createElement("div");

        item.className="song-item";

        if(i==index){

            item.classList.add("active");

        }

        item.innerHTML=
        "<h4>"+songs[i].name+"</h4>"+
        "<p>"+songs[i].artist+"</p>";

        item.onclick=function(){

            index=this.dataset.index;

            loadSong(index);

            player.play();

            playIcon.className="fa-solid fa-pause";

            isPlaying=true;

            createPlaylist();

        }

        item.dataset.index=i;

        playlist.appendChild(item);

    }

}
createPlaylist();
queueBtn.addEventListener("click",function(){

    playlist.classList.toggle("show");

});
function formatTime(t) {
  var m = Math.floor(t / 60);
  var s = Math.floor(t % 60);
  return m + ":" + (s < 10 ? "0" + s : s);
}

function updateSeekFill(ratio) {
  if (isNaN(ratio) || ratio < 0) ratio = 0;
  var pct = ratio * 100;
  seek.style.background =
    "linear-gradient(to right, #5046e4 " + pct + "%, #d5d8e8 " + pct + "%)";
}

function updateVolumeFill(val) {
  var pct = val * 100;
  volumeInput.style.background =
    "linear-gradient(to right, #5046e4 " + pct + "%, #d5d8e8 " + pct + "%)";
}
