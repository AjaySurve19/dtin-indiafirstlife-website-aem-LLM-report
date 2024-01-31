const subscribe = document.querySelector(".otp-btn");
const popup = document.getElementById("popup");
const closeBtn = document.querySelector(".surrender-otp-popup");

subscribe.addEventListener("click", function (event) {
  event.preventDefault(); // Prevent the default form submission behavior

  // Assuming you want to show the popup unconditionally
  popup.style.display = "block";
  document.body.style.overflow = "hidden"; // Disable scrolling
});

closeBtn.addEventListener("click", function () {
  popup.style.display = "none";
  document.body.style.overflow = "auto"; // Enable scrolling
});

popup.addEventListener("click", function (event) {
  if (event.target === popup) {
    popup.style.display = "none";
    document.body.style.overflow = "auto"; // Enable scrolling
  }
});

let subscribes = document.querySelector(".verify-btn");
const popups = document.getElementById("popups");
const closeBtns = document.querySelector(".thnku-popup");

subscribe.addEventListener("click", function (event) {
  event.preventDefault(); // Prevent the default form submission behavior

  // Assuming you want to show the popup unconditionally
  popups.style.display = "block";
  document.body.style.overflow = "hidden"; // Disable scrolling
});

closeBtn.addEventListener("click", function () {
  popups.style.display = "none";
  document.body.style.overflow = "auto"; // Enable scrolling
});

popups.addEventListener("click", function (event) {
  if (event.target === popup) {
    popups.style.display = "none";
    document.body.style.overflow = "auto"; // Enable scrolling
  }
});

