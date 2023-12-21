import { ctaInteraction } from '../../../analytics/js/data-layer';
import { knowledgecenterInteraction } from '../../../analytics/js/data-layer';

// Learn Overview Banner Search input analytics START

try{
    var learnCardViewAll = document.querySelector('.learnoverviewcard .learnOverview__cards_section .heading_wrapper .viewAll-btn');
    learnCardViewAll.addEventListener('click', function(e){
        var ctaText = e.currentTarget.textContent.trim();
        var ctaTitle = e.currentTarget.closest(".heading_wrapper").querySelector(".learnOverview__cards_title").textContent.trim();
        var componentName = "learn overview card";
        var productId='';
        ctaInteraction(ctaText,ctaTitle,componentName,productId);
    });
} catch(error){
    console.log('Element not found', error);
}

// Learn Overview Banner Search input analytics END

// Learn Overview Banner Search button analytics START

try{
    var learnCardReadAll = document.querySelectorAll('.learnoverviewcard .cards_wrapper .card .card_content-section .card-button .card_button-btn');
    learnCardReadAll.forEach(function (btn) {    
        btn.addEventListener('click', function(e){
        var tabTitle = e.currentTarget.closest(".learnOverview__cards_section").querySelector(".heading_wrapper .learnOverview__cards_title").textContent.trim();
        var ctaText = e.currentTarget.textContent.trim();
        var blogTitle = e.currentTarget.closest(".card").querySelector(".card_content-section .card_title").textContent.trim();
        var planType = e.currentTarget.closest(".card").querySelector(".card_content-section .card-tag .tag-text").textContent.trim();
        var componentName = "learn overview card";
        var productId='';
        knowledgecenterInteraction(tabTitle,ctaText,blogTitle,planType,componentName,productId);
        });
    });
} catch(error){
    console.log('Element not found', error);
}

// Learn Overview Banner Search button analytics END

