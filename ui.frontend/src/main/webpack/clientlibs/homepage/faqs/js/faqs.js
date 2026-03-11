document.addEventListener("DOMContentLoaded", function () {
    var faqComponents = document.querySelectorAll(".faq-component");

    faqComponents.forEach(function(faqComponent) {
        var closeAccord = faqComponent.querySelector('.cmp-contentfragment__elements .cmp-contentfragment__element--answer .cmp-contentfragment__element-value');
        closeAccord.classList.add("accordion-close");
    
        var allFaqs = faqComponent.querySelectorAll(".cmp-contentfragment");
        allFaqs.forEach(function (element) {
            element.querySelector(".cmp-contentfragment__title").addEventListener("click", function () {
                faqAccordion(element);
            });
        });
    
        function faqAccordion(element) {
            var currentFaqQue = element.querySelector('.cmp-contentfragment__title');
            var currentFaqAns = element.querySelector('.cmp-contentfragment__elements .cmp-contentfragment__element--answer .cmp-contentfragment__element-value');
    
            var allFaqAns = faqComponent.querySelectorAll('.cmp-contentfragment__elements .cmp-contentfragment__element--answer .cmp-contentfragment__element-value');
            allFaqAns.forEach(function (answer) {
                if(answer !== currentFaqAns)
                    answer.classList.add("accordion-close");
            });
    
            var allFaqQue = faqComponent.querySelectorAll('.cmp-contentfragment .cmp-contentfragment__title');
            allFaqQue.forEach(function (que) {
                if(que !== currentFaqQue)
                    que.classList.remove('negative');
            });
    
            if (currentFaqAns.classList.contains("accordion-close")) {
                currentFaqAns.classList.remove("accordion-close");
                element.firstElementChild.classList.add('negative');
    
                if (window.innerWidth < 767) {
                    currentFaqQue.style.padding = "0";
                    currentFaqQue.style.paddingRight = "24px";
                    currentFaqQue.style.marginTop = "8px";
                    currentFaqQue.style.marginBottom = "8px";
                }
            } else {
                currentFaqAns.classList.add("accordion-close");
                element.firstElementChild.classList.remove('negative');
    
                if (window.innerWidth < 767) {
                    currentFaqQue.style.paddingTop = "16px";
                    currentFaqQue.style.paddingRight = "24px";
                    currentFaqQue.style.paddingBottom = "16px";
                    currentFaqQue.style.marginTop = "0";
                    currentFaqQue.style.marginBottom = "0";
                }
            }
        }
    
        faqAccordion(allFaqs[0]);
    });

    var incomeTax = document.querySelectorAll(".income-tax");
    incomeTax.forEach(function(faqComponent) {
        var closeAccord = faqComponent.querySelector('.cmp-contentfragment__elements .cmp-contentfragment__element--answer .cmp-contentfragment__element-value');
        closeAccord.classList.add("accordion-close");
    
        var allFaqs = faqComponent.querySelectorAll(".cmp-contentfragment");
        allFaqs.forEach(function (element) {
            element.querySelector(".cmp-contentfragment__title").addEventListener("click", function () {
                faqAccordion(element);
            });
        });
    
        function faqAccordion(element) {
            var currentFaqQue = element.querySelector('.cmp-contentfragment__title');
            var currentFaqAns = element.querySelector('.cmp-contentfragment__elements .cmp-contentfragment__element--answer .cmp-contentfragment__element-value');
    
            var allFaqAns = faqComponent.querySelectorAll('.cmp-contentfragment__elements .cmp-contentfragment__element--answer .cmp-contentfragment__element-value');
            allFaqAns.forEach(function (answer) {
                if(answer !== currentFaqAns)
                    answer.classList.add("accordion-close");
            });
    
            var allFaqQue = faqComponent.querySelectorAll('.cmp-contentfragment .cmp-contentfragment__title');
            allFaqQue.forEach(function (que) {
                if(que !== currentFaqQue)
                    que.classList.remove('negative');
            });
    
            if (currentFaqAns.classList.contains("accordion-close")) {
                currentFaqAns.classList.remove("accordion-close");
                element.firstElementChild.classList.add('negative');
    
                if (window.innerWidth < 767) {
                    currentFaqQue.style.padding = "0";
                    currentFaqQue.style.paddingRight = "24px";
                    currentFaqQue.style.marginTop = "8px";
                    currentFaqQue.style.marginBottom = "8px";
                }
            } else {
                currentFaqAns.classList.add("accordion-close");
                element.firstElementChild.classList.remove('negative');
    
                if (window.innerWidth < 767) {
                    currentFaqQue.style.paddingTop = "16px";
                    currentFaqQue.style.paddingRight = "24px";
                    currentFaqQue.style.paddingBottom = "16px";
                    currentFaqQue.style.marginTop = "0";
                    currentFaqQue.style.marginBottom = "0";
                }
            }
        }
    
        faqAccordion(allFaqs[0]);
    });
});
