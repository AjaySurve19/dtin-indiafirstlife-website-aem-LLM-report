// document.addEventListener("DOMContentLoaded", function () {
//     let readMoreButton = document.getElementById("invest-button");
//     let listItems = document.querySelectorAll(".invest-strateg-text .cmp-text ol li");
//     let initiallyDisplayed = 3;
//     for (let i = initiallyDisplayed; i < listItems.length; i++) {
//         listItems[i].style.display = "none";
//     }
//     readMoreButton.addEventListener("click", function () {
//         for (let i = initiallyDisplayed; i < listItems.length; i++) {
//             listItems[i].style.display = (listItems[i].style.display === "none") ? "list-item" : "none";
//         }
//         if (readMoreButton.textContent === "Read More") {
//             readMoreButton.textContent = "Read Less";
//         } else {
//             readMoreButton.textContent = "Read More";
//         }
//     });
// });
document.addEventListener("DOMContentLoaded", function () {
    let readMoreButtons = document.querySelectorAll(".invest-strateg-btn .cmp-button");
    readMoreButtons.forEach(function (button, index) {
        let listItems = button.parentElement.parentElement.querySelector(".invest-strateg-text .cmp-text ol").querySelectorAll("li");
        let initiallyDisplayed = 3;
        for (let i = initiallyDisplayed; i < listItems.length; i++) {
            listItems[i].style.display = "none";
        }
        button.addEventListener("click", function () {
            for (let i = initiallyDisplayed; i < listItems.length; i++) {
                listItems[i].style.display = (listItems[i].style.display === "none") ? "list-item" : "none";
            }
            if (button.textContent === "Read Less") {
                button.textContent = "Read More";
            } else {
                button.textContent = "Read Less";
            }
        });
    });
});
