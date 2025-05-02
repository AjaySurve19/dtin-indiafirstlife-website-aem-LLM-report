const canvas = document.getElementById("hero-lightpass");
const context = canvas.getContext("2d");
const images = [];
const airpods = {
  frame: 0
};
 
  function getDeviceTypeByScreenSize() {
  const width = window.innerWidth;
if (width <= 768) {
    return "Mobile";
  } else if (width > 768 && width <= 1024) {
    return "Tablet";
  } else {
    return "Desktop";
  }
}
console.log(`Device Type Screen Size: ${getDeviceTypeByScreenSize()}`);
 
function getDeviceType() {
  const userAgent = navigator.userAgent;
if (/Mobi|Android/i.test(userAgent)) {
    return "Mobile";
  } else if (/Tablet|iPad/i.test(userAgent)) {
    return "Tablet";
  } else {
    return "Desktop";
  }
}
console.log(`Device Type: ${getDeviceType()}`);
 
let deviceType = getDeviceType();
 
if(deviceType == "Desktop"){
// Simulate an HTTP redirect: - Comment this if not needed/required.
//window.location.replace("https://landingpageuat.hansacequity.com/BabylonJSWY/indexD.html");
 
// Hide Mobile Components
//HideMobileComponents();
 
// Show Mobile Components
//ShowDesktopComponents();
 
canvas.width = 1920;//960;
canvas.height = 1080;//540;
 
const frameCount = 144;
const currentFrame = (index) =>
  `/content/dam/ifliwebsite/in/en/nominee-page/seq_deskstop/${(
    index + 1
  )
    .toString()
    .padStart(4, "0")}.webp`;
 
//const images = [];
 
 
for (let i = 0; i < frameCount; i++) {
  const img = new Image();
  img.src = currentFrame(i);
  images.push(img);
}
 
gsap.to(airpods, {
  frame: frameCount - 1,
  snap: "frame",
  ease: "none",
  scrollTrigger: {
    trigger: ".canvas-container",
    start: "top top",
    end: "+=3500",
    markers: false,
    pin: true,
    scrub: 0.5
  },
  onUpdate: render // use animation onUpdate instead of scrollTrigger's onUpdate
});
 
images[0].onload = render;
 
 
 
}else if(deviceType == "Mobile" || deviceType == "Tablet"){
// Simulate an HTTP redirect: - Comment this if not needed/required.
//window.location.replace("https://landingpageuat.hansacequity.com/BabylonJSWY/indexM.html");
 
// Hide Desktop Components
//HideDesktopComponents();
 
// Show Mobile Components
//ShowMobileComponents();
 
 
 
canvas.width = 1080;
canvas.height = 1920;
 
const frameCount = 192;
const currentFrame = (index) =>
  `/content/dam/ifliwebsite/in/en/nominee-page/seq_mob/${(
    index + 1
  )
    .toString()
    .padStart(4, "0")}.webp`;
 
 
 
 
for (let i = 0; i < frameCount; i++) {
  const img = new Image();
  img.src = currentFrame(i);
  images.push(img);
}
 
gsap.to(airpods, {
  frame: frameCount - 1,
  snap: "frame",
  ease: "none",
  scrollTrigger: {
    trigger: ".canvas-container",
    start: "top top",
    end: "+=3500",
    markers: false,
    pin: true,
    scrub: 0.5
  },
  onUpdate: render // use animation onUpdate instead of scrollTrigger's onUpdate
});
 
images[0].onload = render;
 
}
function render() {
context.clearRect(0, 0, canvas.width, canvas.height);
 context.drawImage(images[airpods.frame], 0, 0);
}