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
      muteButton.querySelector(".controls-text").textContent = muteButton.querySelector(".controls-text").dataset.unmuteText;
    } else {
      muteButton.querySelector("img").src =
        "/content/dam/ifliwebsite/insurance-ki-kitab/accidental_death_benefit/volume-up-outline-rounded.svg";
      muteButton.querySelector(".controls-text").textContent = muteButton.querySelector(".controls-text").dataset.muteText;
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