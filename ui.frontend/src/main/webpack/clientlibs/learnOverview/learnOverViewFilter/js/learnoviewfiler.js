document.addEventListener('DOMContentLoaded', function () {
    const tabs = document.querySelectorAll('.learno-tabs a');

    tabs.forEach(tab => {
        tab.addEventListener('click', function () {
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });

     let container = document.querySelectorAll('.learno-tabs');
    for (const element of container) {

        if (element) {
            if (element.querySelector("a").hasAttribute("href")) {
                let x = element.querySelector("a").getAttribute("href");
                if (x.startsWith("/in/en")) {
                    x = x.replace("/in/en", "")
                }
                if (window.location.href.includes(x)) {
                    document.querySelector(".learno-filter-main-container").scrollLeft = element.offsetLeft;
                }
            }
        }
    }
});

$(".learnbannerfilter").on('click', 'a[href^="#"]', function (event) {
    event.preventDefault();
    $('html, body').animate({
        scrollTop: $($.attr(this, 'href')).offset().top - 200
    }, 800);
});
