document.addEventListener("DOMContentLoaded", function () {
    // Read more/less functionality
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

    // Tab functionality
    var tabs = document.querySelectorAll('.cmp-tabs__tab');
    var tabMenu = document.querySelector('.invest-strateg-tabs .cmp-tabs .cmp-tabs__tablist');

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            tabs.forEach(function (t) {
                t.classList.remove('activeTab');
            });
            tab.classList.add('activeTab');
            tabMenu.scrollLeft = tab.offsetLeft - (tabMenu.offsetWidth - tab.offsetWidth) / 2;
        });
    });
});
