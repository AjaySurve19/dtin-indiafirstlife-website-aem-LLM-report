// const audio = document.getElementById("audio");
// const muteButton = document.getElementById("muteButton");
// const prevButton = document.getElementById("prevButton");
// const nextButton = document.getElementById("nextButton");
// const gif = document.getElementById("gif");

// muteButton.addEventListener("click", toggleMute);
// // prevButton.addEventListener("click", playPrevious);
// // nextButton.addEventListener("click", playNext);

// function toggleMute() {
//   if (audio.muted) {
//     audio.muted = false;
//     muteButton.querySelector("video").src = "/content/dam/ifliwebsite/insurance-ki-kitab/accidental_death_benefit/volume-up-outline-rounded.svg";
//     muteButton.querySelector(".controls-text").textContent = "Mute";
//   } else {
//     audio.muted = true;
//     muteButton.querySelector("video").src = "/content/dam/ifliwebsite/insurance-ki-kitab/accidental_death_benefit/volume-unmute-outline-rounded.svg";
//     muteButton.querySelector(".controls-text").textContent = "Unmute";
//   }
// }

// function playPrevious() {
//     const currentIndex = Array.from(audio.getElementsByTagName('source')).findIndex(source => source.src === audio.src);
//     const previousIndex = (currentIndex - 1 + audio.getElementsByTagName('source').length) % audio.getElementsByTagName('source').length;
//     audio.src = audio.getElementsByTagName('source')[previousIndex].src;
//     audio.play();
// }

// function playNext() {
//     const currentIndex = Array.from(audio.getElementsByTagName('source')).findIndex(source => source.src === audio.src);
//     const nextIndex = (currentIndex + 1) % audio.getElementsByTagName('source').length;
//     audio.src = audio.getElementsByTagName('source')[nextIndex].src;
//     audio.play();
// }

document.addEventListener("DOMContentLoaded", function () {
  let videoPlayer = document.getElementById("videoPlayer");
  let muteButton = document.getElementById("muteButton");
  let prevButton = document.getElementById("prevButton");
  let nextButton = document.getElementById("nextButton");

  muteButton.addEventListener("click", toggleMute);
  prevButton.addEventListener("click", playPrevious);
  nextButton.addEventListener("click", playNext);

  // Toggle play/pause when clicking on the video
  videoPlayer.addEventListener("click", togglePlay);

  function toggleMute() {
    videoPlayer.muted = !videoPlayer.muted;
    if (videoPlayer.muted) {
      muteButton.querySelector("img").src =
        "/content/dam/ifliwebsite/insurance-ki-kitab/accidental_death_benefit/volume-unmute-outline-rounded.svg";
      muteButton.querySelector(".controls-text").textContent = "Unmute";
    } else {
      muteButton.querySelector("img").src =
        "/content/dam/ifliwebsite/insurance-ki-kitab/accidental_death_benefit/volume-up-outline-rounded.svg";
      muteButton.querySelector(".controls-text").textContent = "Mute";
    }
  }

  function playPrevious() {
    videoPlayer.src = "previous_video_url.mp4";
    videoPlayer.play();
  }

  function playNext() {
    videoPlayer.src = "next_video_url.mp4";
    videoPlayer.play();
  }

  function togglePlay() {
    if (videoPlayer.paused) {
      videoPlayer.play();
    } else {
      videoPlayer.pause();
    }
  }
});



