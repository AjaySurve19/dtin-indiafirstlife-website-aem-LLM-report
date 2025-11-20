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

document.addEventListener("DOMContentLoaded", function () {

    const para = document.querySelector(".accidental-texts .cmp-text p");
    if (!para) return;

    // ----- Step 1: Check line height -----
    const style = window.getComputedStyle(para);
    const lineHeight = parseFloat(style.lineHeight);
    const maxHeight = lineHeight * 4;

    // If content <= 4 lines → no read more
    if (para.scrollHeight <= maxHeight) return;

    // ----- Step 2: Add clamp class -----
    para.classList.add("clamped-text");

    // ----- Step 3: Create Read More button -----
    const btn = document.createElement("a");
    btn.className = "read-more-btn";
    btn.textContent = "Read More";

    // Insert after paragraph
    para.insertAdjacentElement("afterend", btn);

    // ----- Step 4: Toggle expand/collapse -----
    btn.addEventListener("click", function () {
        const isClamped = para.classList.contains("clamped-text");

        if (isClamped) {
            para.classList.remove("clamped-text");
            btn.textContent = "Read Less";
        } else {
            para.classList.add("clamped-text");
            btn.textContent = "Read More";
        }
    });
});

