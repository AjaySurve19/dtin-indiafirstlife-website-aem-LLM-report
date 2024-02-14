var audioPlayer = document.querySelector('.audio-player');
var playPause = audioPlayer.querySelector('#playPause');
var playpauseBtn = audioPlayer.querySelector('.play-pause-btn');
var loading = audioPlayer.querySelector('.loading');
var progress = audioPlayer.querySelector('.progress');
var sliders = audioPlayer.querySelector('.slider');
var volumeBtn = audioPlayer.querySelector('.volume-btn');
var volumeControls = audioPlayer.querySelector('.volume-controls');
var volumeProgress = volumeControls.querySelector('.slider .progress');
var player = audioPlayer.querySelector('audio');
var currentTime = audioPlayer.querySelector('.current-time');
var totalTime = audioPlayer.querySelector('.total-time');
// var speaker = audioPlayer.querySelector('#play()');

var draggableClasses = ['pin'];
var currentlyDragged = null;

let handleMethod = null;

function handleMouseMove(event) {
    if (event.currentTarget.getAttribute("data-direction")=="horizontal") {
        if (currentlyDragged) {
            updateSlider(event);
        }
    }
}

function handleMouseUp(event) {
    if (event.currentTarget.getAttribute("data-direction")=="horizontal") {
        if (currentlyDragged) {
            currentlyDragged = null;
            // sliders.removeEventListener('mousemove', handleMouseMove, false);
        
            // Play from the updated currentTime after releasing the progress bar
            player.currentTime = player.duration * getCoefficient(event);
            // if (player.currentTime == 0) {
                // playpauseBtn.querySelector(".pause").style.display = 'none';
                // playpauseBtn.querySelector(".play").style.display = 'block';
            // }
            player.play();
        
        }
    }
}
player.addEventListener("pause",function(){
    playpauseBtn.querySelector(".pause").style.display = 'none';
    playpauseBtn.querySelector(".play").style.display = 'block';
});

player.addEventListener("play",function(){
    playpauseBtn.querySelector(".pause").style.display = 'block';
    playpauseBtn.querySelector(".play").style.display = 'none';
});


sliders.addEventListener('mouseup', handleMouseUp, false);

window.addEventListener('mouseup', function (event) {
    sliders.removeEventListener('mousemove', handleMouseMove, false);
});

sliders.addEventListener('mousedown', function (event) {
    if (!isDraggable(event.target)) return false;

    currentlyDragged = event.target;
    sliders.addEventListener('mousemove', handleMouseMove, false);

});

playpauseBtn.addEventListener('click', togglePlay);
player.addEventListener('timeupdate', updateProgress);
player.addEventListener('volumechange', updateVolume);
player.addEventListener('loadedmetadata', () => {
    totalTime.textContent = formatTime(player.duration);
});
// Modify the changeVolume function to handle volume changes based on the vertical direction
function changeVolume(event) {
    if (inRange(event)) {
        let slider = getRangeBox(event);
        let rect = slider.getBoundingClientRect();
        let offsetY;
        if (window.innerWidth >= 767) {
            offsetY = event.clientY - rect.top;
        }
        else{
            offsetY = event.changedTouches[0].clientY - rect.top;
        }
        let height = slider.clientHeight;
        let volume = 1 - offsetY / height;

        // Ensure the volume is within the valid range (0 to 1)
        player.volume = Math.max(0, Math.min(volume, 1));
       
    }
}
if (window.innerWidth >= 767) {
    // Add an event listener for the volume slider to update the volume level when clicked
    volumeControls.addEventListener('click', (event) => {
        event.stopPropagation();
        if (inRange(event)) {
            changeVolume(event);
            updateVolumeDisplay(); // Update the volume slider display after clicking
        }
    });
}
else{
    volumeControls.addEventListener('touchend', (event) => {
        if (inRange(event)) {
            event.stopImmediatePropagation();
            changeVolume(event);
            updateVolumeDisplay(); // Update the volume slider display after clicking
        }
    },{ passive: false });
}


player.addEventListener('canplay', makePlay);
player.addEventListener('ended', function () {

    playPause.attributes.d.value = "M18 12L0 24V0";
    player.currentTime = 0;
});


volumeBtn.addEventListener('click', function()  {
    volumeBtn.classList.toggle('open');
    volumeControls.classList.toggle('hidden');
    updateVolumeDisplay();
})
volumeBtn.addEventListener("dblclick", function () {   
    if (player.muted == false) {
        player.muted = true;
        player.volume=1;
        updateVolumeDisplay();
    } else { 
        player.muted = false;
        player.volume = 0.1;
        updateVolumeDisplay();
    }
           
});

var lastTapTime = 0;

volumeBtn.addEventListener('touchend', function(event) {
    var currentTime = new Date();
    var timeDifference = currentTime - lastTapTime;
    
    if (timeDifference < 300 && timeDifference > 0) {
        // Double tap detected
        handleDoubleTap(event);
        event.preventDefault(); // Prevent default behavior of the second tap
    }
    
    lastTapTime = new Date();
});

function handleDoubleTap() {
    if (player.muted == false) {
        player.muted = true;
        updateVolumeDisplay();
    } else { 
        player.muted = false;
        updateVolumeDisplay();
    }
}

// Add this function to update the volume slider display based on the muted state
function updateVolumeDisplay() {
    if (player.muted==true) {
        // Audio is muted, display volume slider
        volumeProgress.style.height = '0%'; // You may want to set this to the last known volume before muting
        volumeBtn.querySelector(".mute").style.display = 'block';
        volumeBtn.querySelector(".unmute").style.display = 'none';
        if(player.volume!=1){
            volumeProgress.style.height = player.volume * 100 + '%';
            player.muted = false;
            volumeBtn.querySelector(".mute").style.display = 'none';
        volumeBtn.querySelector(".unmute").style.display = 'block';
        }
    } else {
        // Audio is not muted, display volume level
        volumeProgress.style.height = player.volume * 100 + '%';
        volumeBtn.querySelector(".mute").style.display = 'none';
        volumeBtn.querySelector(".unmute").style.display = 'block';
    }
    if (parseInt(volumeProgress.style.height) < 6) { 
        //volumeProgress.style.height = '0%'; // You may want to set this to the last known volume before muting
        if (player.muted == false) {
            player.muted = true;
            volumeBtn.querySelector(".mute").style.display = 'block';
            volumeBtn.querySelector(".unmute").style.display = 'none';
        }
    }
}

if (window.innerWidth >= 767) {
    sliders.addEventListener('click', function (e) {
        updateSlider(e);
    });
}
else{
    sliders.addEventListener('touchend', function (e) {
        updateSlider(e);
    });
}

function updateSlider(event) {

    var progressBarRect = sliders.getBoundingClientRect();
    var mouseX;
    if (window.innerWidth >= 767) {
        mouseX = event.clientX - progressBarRect.left;
    }
    else{
        mouseX = event.changedTouches[0].clientX - progressBarRect.left;
    }
    var percentage = mouseX / progressBarRect.width;

    if ((percentage * 100) > 100) {
        progress.style.width = 100 + '%';
    } else { 
        progress.style.width = percentage * 100 + '%';
    }
   
    
    var newTime = player.duration * percentage;
    currentTime.textContent = formatTime(newTime);

    // Remember the playback state before dragging
    var wasPaused = player.paused;

    // Update the currentTime only if the video was initially paused
    //if (wasPaused) {
        player.currentTime = newTime;
   // }

    if (player.currentTime == 0) {
        // playpauseBtn.querySelector(".pause").style.display = 'none';
        // playpauseBtn.querySelector(".play").style.display = 'block';
    } else { 
        // playpauseBtn.querySelector(".pause").style.display = 'block';
        // playpauseBtn.querySelector(".play").style.display = 'none';
    }
    // Resume playback if the video was initially playing
   // if (!wasPaused) {
        player.play().catch(function(error) {
            // playpauseBtn.querySelector(".pause").style.display = 'none';
            // playpauseBtn.querySelector(".play").style.display = 'block';
        });
    //}
}


function isDraggable(el) {
    let canDrag = false;
    let classes = Array.from(el.classList);
    draggableClasses.forEach(draggable => {
        if (classes.indexOf(draggable) !== -1)
            canDrag = true;
    });
    return canDrag;
}

function inRange(event) {
    let rangeBox = getRangeBox(event);
    let rect = rangeBox.getBoundingClientRect();
    let direction = rangeBox.dataset.direction;
    if (direction == 'horizontal') {
        var min = rangeBox.offsetLeft;
        var max = min + rangeBox.offsetWidth;
        if (event.clientX < min || event.clientX > max) return false;
    } else {
        var min = rect.top;
        var max = min + rangeBox.offsetHeight;
        if (window.innerWidth >= 767) {
            if (event.clientY < min || event.clientY > max) return false;
        }
        else{
            if (event.changedTouches[0].clientY < min || event.changedTouches[0].clientY > max) return false;
        }
    }
    return true;
}

function updateProgress() {
    var current = player.currentTime;
    var percent = (current / player.duration) * 100;
   
    if (percent < 100) { 
        progress.style.width = percent + '%';
    }
    currentTime.textContent = formatTime(current);
    if (player.currentTime == player.duration) {
        // playpauseBtn.querySelector(".pause").style.display = 'none';
        // playpauseBtn.querySelector(".play").style.display = 'block';
    }
}

function updateVolume() {
    if (player.muted == true) {
        // Audio is muted, display volume slider
        volumeProgress.style.height = '0%'; // You may want to set this to the last known volume before muting
        volumeBtn.querySelector(".mute").style.display = 'block';
        volumeBtn.querySelector(".unmute").style.display = 'none';
    } else { 
        volumeProgress.style.height = player.volume * 100 + '%';
        volumeBtn.querySelector(".mute").style.display = 'none';
        volumeBtn.querySelector(".unmute").style.display = 'block';
    }
 
    // if (player.volume >= 0.5) {
    //     play().attributes.d.value = 'M14.667 0v2.747c3.853 1.146 6.666 4.72 6.666 8.946 0 4.227-2.813 7.787-6.666 8.934v2.76C20 22.173 24 17.4 24 11.693 24 5.987 20 1.213 14.667 0zM18 11.693c0-2.36-1.333-4.386-3.333-5.373v10.707c2-.947 3.333-2.987 3.333-5.334zm-18-4v8h5.333L12 22.36V1.027L5.333 7.693H0z';
    // } else if (player.volume < 0.5 && player.volume > 0.05) {
    //     speaker.attributes.d.value = 'M0 7.667v8h5.333L12 22.333V1L5.333 7.667M17.333 11.373C17.333 9.013 16 6.987 14 6V10.707c2-.947 3.333-2.987 3.333-5.334z';
    // } else if (player.volume <= 0.05) {
    //     speaker.attributes.d.value = 'M0 7.667v8h5.333L12 22.333V1L5.333 7.667';
    // }

}

function getRangeBox(event) {
    let rangeBox = event.target;
    let el = currentlyDragged;
    if ((event.type == 'click' || event.type == 'touchend') && isDraggable(event.target)) {
        rangeBox = event.target.parentElement.parentElement;
    }
    if (event.type == 'mousemove') {
        rangeBox = el.parentElement.parentElement;
    }
    return rangeBox;
}

function getCoefficient(event) {
    let slider = getRangeBox(event);
    let rect = slider.getBoundingClientRect();
    let K = 0;
    if (slider.dataset.direction == 'horizontal') {
        let offsetX = event.clientX - slider.offsetLeft;
        let width = slider.clientWidth;
        K = offsetX / width;
    } else if (slider.dataset.direction == 'vertical') {
        let height = slider.clientHeight;
        var offsetY = event.clientY - rect.top;
        K = 1 - offsetY / height;
    }
    return K;
}


function rewind(event) {
    if (inRange(event)) {
        player.currentTime = player.duration * getCoefficient(event);
    }
}


function formatTime(time) {
    var min = Math.floor(time / 60);
    var sec = Math.floor(time % 60);
    return min + ':' + ((sec < 10) ? ('0' + sec) : sec);
}

function togglePlay() {
    if (player.paused) {
        if (currentlyDragged) {
            // Play from the updated currentTime if progress bar was dragged
            // playpauseBtn.querySelector(".play").style.display = 'none';
            // playpauseBtn.querySelector(".pause").style.display = 'block';
            player.play();
        } else {
            // Play from the beginning if progress bar was not dragged
            // playpauseBtn.querySelector(".play").style.display = 'none';
            // playpauseBtn.querySelector(".pause").style.display = 'block';
            player.play();
        }
    } else {
        // playpauseBtn.querySelector(".play").style.display = 'block';y
        // Pause the playback
        player.pause();
    }
}


function makePlay() {
    playpauseBtn.style.display = 'block';
    loading.style.display = 'none';
}

document.body.addEventListener('click', (event) => {
    const target = event.target;
    
    // Check if the click is outside the volume controls and volume button
    if (!volumeControls.contains(target) && !volumeBtn.contains(target)) {
        // Hide the volume controls
        volumeControls.classList.add('hidden');
    }
});



// readmore functionality
document.addEventListener('DOMContentLoaded', function () {
    /* Container class=read-more-button
      Text component class =read_para
      In Id of button author Read-Less*/
    
    var content = document.querySelectorAll(".read-more-button");
    var wordCountLimit = 30;
    content.forEach(function (paragraph) {
  
      var para = paragraph.querySelector(".read_para .cmp-text");
      var readButton = paragraph.querySelector(".read-more-button .cmp-button .cmp-button__text");
      var paragraphElement = para.querySelector(".read_para p");
      var originalText = paragraphElement ? paragraphElement.innerText : '';
      // Set your desired word count limit
      // Initialize content based on word count
      if(originalText.split(" ").length > wordCountLimit){
        truncateContent(originalText,paragraphElement);
    
        // Set data-original-text attribute when the page loads
        readButton.setAttribute("data-original-text", readButton.innerText);
        // Append the button HTML to the paragraph
        paragraphElement.appendChild(paragraph.querySelector(".read-more-button .cmp-button").cloneNode(true));
    
        // Remove the button from the original location
        paragraph.querySelector(".read-more-button .read-function").innerHTML = '';
        // Add click event listener to the button
        paragraphElement.querySelector(".cmp-button__text").addEventListener("click", function (event) {
            toggleReadMore(event);
        });
    }
    else{
        document.querySelector(".read-more-button .read-function").style.display = "none";
    }
    })
  
  
  
    function toggleReadMore(button) {
      var originalButtonText = button.target.getAttribute("data-original-text");
      let paragraphElement = button.target.parentElement.parentElement;
      if (button.target.innerText === originalButtonText) {
        var readlessbutton = button.target.parentElement;
        // Expand content to show more words
        if (paragraphElement) {
          paragraphElement.innerText =paragraphElement.getAttribute("data-para-text");
          paragraphElement.innerHTML += readlessbutton.outerHTML;
        }
  
        paragraphElement.querySelector(".cmp-button span").innerText = button.target.parentElement.getAttribute("id").split("-").join(" ").trim();
      } else {
        // Collapse content to the word count limit
        var readlessbuttons = button.target.parentElement.outerHTML;
        truncateContent(paragraphElement.getAttribute("data-para-text"),button.target.parentElement.parentElement);
        paragraphElement.innerHTML += readlessbuttons;
        paragraphElement.querySelector(".cmp-button span").innerText= button.target.getAttribute("data-original-text");
      }
      paragraphElement.querySelector(".cmp-button__text").addEventListener("click", function (event) {
        var button = event;
        toggleReadMore(button);
      });
  
    }
  
    function truncateContent(originalText,paragraphElement) {
      if (paragraphElement) {
        if (!paragraphElement.hasAttribute('data-para-text')) {
          paragraphElement.setAttribute("data-para-text",paragraphElement.innerText);
        }
        
        var words = originalText.split(" ");
        var truncatedText = words.slice(0, wordCountLimit).join(" ");
        paragraphElement.innerText = truncatedText + " ";
      }
    }
  });
  