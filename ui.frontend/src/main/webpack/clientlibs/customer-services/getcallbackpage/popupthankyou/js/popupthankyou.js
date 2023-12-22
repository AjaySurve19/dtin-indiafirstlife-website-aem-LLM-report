
// export function renderThankYou() {
//     var popupSection = document.querySelector(".popup-thankyou-section");
//     var bodySelector = document.querySelector("body");
//     if (popupSection.style.display = 'none') {
//         popupSection.style.display = 'block';
//         bodySelector.style.overflow = 'hidden';
//         bodySelector.innerHTML += "<div class='black-backdrop'></div>";
//     }
//     document.getElementById('closePopup').addEventListener('click', function () {
//         popupSection.style.display = 'none';
//         if (popupSection.classList.contains('open')) {
//             bodySelector.style.overflow = 'auto';
//             if (document.querySelector("body .black-backdrop")) {
//                 document.querySelector("body .black-backdrop").remove();
//             }
//         }
//     });
// }



export function renderThankYou() {
    var popupSection = document.querySelector(".popup-thankyou-section");
    var bodySelector = document.querySelector("body");
    if (popupSection.style.display = 'none') {
        popupSection.style.display = 'block';
        bodySelector.style.overflow = 'hidden';
        bodySelector.innerHTML += "<div class='black-backdrop'></div>";
    }
    document.getElementById('closePopup').addEventListener('click', function () {
        popupSection.style.display = 'none';
        if (popupSection.classList.contains('open')) {
            bodySelector.style.overflow = 'auto';
            if (document.querySelector("body .black-backdrop")) {
                document.querySelector("body .black-backdrop").remove();
            }
        }
    });
}