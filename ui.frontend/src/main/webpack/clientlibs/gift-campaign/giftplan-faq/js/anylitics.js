import { faqClick } from "../../../analytics/js/data-layer";


document.addEventListener("DOMContentLoaded", function () {
    faqclickAnylitics();
})


function faqclickAnylitics() {
    const faqQuestions = document.querySelectorAll(".gift-plan-faq-confg .cmp-contentfragmentlist .cmp-contentfragment .cmp-contentfragment__elements .cmp-contentfragment__element--faqQuestion");
    faqQuestions.forEach(function (faqQuestion) {
        faqQuestion.addEventListener("click", function () {
            alert("hello")
            const faqtitle = document.querySelector('.gift-plan-faq-confg .cmp-contentfragmentlist .cmp-contentfragment .active .cmp-contentfragment__element-value').textContent.trim();
            const ctaTitle = document.querySelector('.faq-teaser-mn .cmp-teaser .cmp-teaser__title').textContent.trim();
            faqClick(faqtitle, ctaTitle, 'faqs', '');
        });
    });
}
