

window.onload = function () {
    var tabs = document.querySelectorAll(".frequently-searched-main .cmp-container .fs-main .button");
    var buttons = document.querySelector(".frequently-searched-main .cmp-container .fs-view-all-button");

    if (tabs.length > 16) {
        buttons.style.display = 'block';
    } else {
        buttons.style.display = 'none';
    }
};
