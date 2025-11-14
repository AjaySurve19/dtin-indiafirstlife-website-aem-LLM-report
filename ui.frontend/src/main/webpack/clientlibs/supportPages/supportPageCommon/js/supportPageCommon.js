$(document).ready(function () {

  const $sliderContainer = $(".why-choose-term-insurance .why-choose-term-insurance-container .cmp-container");
  const teaserCount = $sliderContainer.find(".teaser").length;
  if (window.matchMedia("(max-width: 767px)").matches) {
    $sliderContainer.slick({
      slidesToShow: 1.4,
      slidesToScroll: 1,
      infinite: false,
      dots: false,
      arrows: true
    });
  } else if (teaserCount > 4) {
    $sliderContainer.slick({
      slidesToShow: 4,
      slidesToScroll: 1,
      infinite: false,
      dots: false,
      arrows: true,
      responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 4,
            slidesToScroll: 1
          }
        }
      ]
    });
  }

  if (window.matchMedia("(max-width: 767px)").matches) {
    $(".supportSlider-section .supportSlider-container .cmp-container").slick({
      slidesToShow: 1.2,
      slidesToScroll: 1,
      infinite: false,
      dots: false,
      arrows: true
    });
  } else if($(".supportSlider-section .supportSlider-container .cmp-container").find(".teaser").length > 4){
    $(".supportSlider-section .supportSlider-container .cmp-container").slick({
      slidesToShow: 3.5,
      slidesToScroll: 1,
      infinite: false,
      dots: false,
      arrows: true,
      responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 3.5,
            slidesToScroll: 1,
          }
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 1.2,
            arrows: true,
            dots: false,
            slidesToScroll: 1
          }
        }]
    });
  }

  if (window.matchMedia("(max-width: 767px)").matches) {
    $(".types-of-insurance .types-of-insurance-card-wrapper .cmp-container").slick({
      slidesToShow: 1.2,
      slidesToScroll: 1,
      infinite: false,
      dots: true,
      arrows: false
    });
  } else if ($(".types-of-insurance .types-of-insurance-card-wrapper .cmp-container").find(".teaser").length > 4){
    $(".types-of-insurance .types-of-insurance-card-wrapper .cmp-container").slick({
      slidesToShow: 4,
      slidesToScroll: 1,
      infinite: false,
      dots: false,
      arrows: true,
      responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 4,
            slidesToScroll: 1,

          }
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 1.2,
            arrows: false,
            dots: true,
            slidesToScroll: 1
          }
        }]
    });
  }

    const faqSection = document.querySelector(".faq-component .faq-view-all-btn .contentfragmentlist .cmp-contentfragmentlist");
    if(faqSection){
        const articles = faqSection.querySelectorAll("article");
        const maxVisible = 5;
    
        if (articles.length > maxVisible) {
            articles.forEach((article, index) => {
                if (index >= maxVisible) {
                    article.style.display = "none";
                }
            });
    
            const btnWrapper = document.createElement("div");
            btnWrapper.classList.add("view-all-faq-btn-wrapper");
    
            const viewAllBtn = document.createElement("button");
            viewAllBtn.className = "view-all-faq-btn";
            viewAllBtn.innerHTML = `View All FAQ's <img src="/content/dam/ifliwebsite/icons/down-arrow.png" alt="arrow"/>`;
    
            btnWrapper.appendChild(viewAllBtn);
            faqSection.parentNode.appendChild(btnWrapper);
    
            let currentVisibleCount = maxVisible;
    
            viewAllBtn.addEventListener("click", function () {
                const remaining = articles.length - currentVisibleCount;
                const showCount = Math.min(5, remaining);
    
                for (let i = currentVisibleCount; i < currentVisibleCount + showCount; i++) {
                    if (articles[i]) {
                        articles[i].style.display = "block";
                    }
                }
    
                currentVisibleCount += showCount;
    
                if (currentVisibleCount >= articles.length) {
                    viewAllBtn.style.display = "none";
                }
            });
        }
    
    }
  
  if ($('.ask-Expert-Popup-Trigger .cmp-teaser__action-container').length > 0) {
    const actionLinks = document.querySelectorAll('.ask-Expert-Popup-Trigger .cmp-teaser__action-container .cmp-teaser__action-link');
    actionLinks.forEach(link => {
      link.addEventListener('click', function (e) {
        if (this.getAttribute('href') === '#ask-expertheader') {
        e.preventDefault();
        $('.ask-expert-section').trigger('click');
        }
      });
    });
  }
});
