$('.banner .jsBannerSlider > .cmp-container').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    infinite: false,
    dots: false,
    arrows: true,
    fade: true,
    autoplay: true,
    autoplaySpeed: 10000,
    responsive: [
        {
            breakpoint: 768,
            settings: {
                arrows: false,
                dots: true
            }
        }]
});

document.addEventListener('DOMContentLoaded', function() {
    // read more function for left side paragraph 
    var readMoreElements = document.querySelectorAll(".banner .cmp-container .prod-detl-banleft .prod-detail-leftupper .radiance-smart-invest-plan-teser .cmp-teaser .cmp-teaser__content .cmp-teaser__description p");
    
    readMoreElements.forEach(function(element) {
        var content = element.innerHTML;
        var maxLength = $('#textLength').length > 0 ? $('#textLength').text(): 120; // Maximum length of content before truncation
        element.querySelector(".radiance-smart-invest-plan-teser ")
        if (document.querySelector(".prod-detl-banleft .cmp-button .cmp-button__text") != null) {
            if (content.length > maxLength) {
                var truncatedContent = content.substring(0, maxLength);
                // var truncatedContentHtml = truncatedContent + '<span class="read-more-content" style="display: none;">' + content.substring(maxLength) + '</span>';
                var truncatedContentHtml = truncatedContent + '<span class="read-more-content" style="display: none;">' + content.substring(maxLength) + '</span>';
                element.innerHTML = truncatedContentHtml + '<a class="read-more-link">' + document.querySelector(".prod-detl-banleft .cmp-button .cmp-button__text").innerHTML + '</a>';
            }
        }
    
        if (element.closest(".cmp-teaser__content") != null) {
            element.closest(".cmp-teaser__content").querySelector('.read-more-link').addEventListener('click', function (e) {
                e.preventDefault();
                var moreContent = element.querySelector('.read-more-content');
                if (moreContent.style.display === "none") {
                    moreContent.style.display = "inline";
                    e.target.textContent = document.querySelector(".prod-detl-banleft .cmp-button ").getAttribute("aria-label");
                } else {
                    moreContent.style.display = "none";
                    e.target.textContent = document.querySelector(".prod-detl-banleft .cmp-button .cmp-button__text").innerHTML;
                }
            });
        }
    }); 
})
