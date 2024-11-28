document.addEventListener('DOMContentLoaded', function () {
    const campaignDiscComp = document.querySelector(".campaign-disclaimer")
    const disclaimerTitle = campaignDiscComp.querySelector(".cmp-teaser__title");
    const disclaimerContent = campaignDiscComp.querySelector(".cmp-teaser__description");

    disclaimerTitle.classList.toggle('active-icon');
        disclaimerContent.classList.toggle('dsp-none');
    disclaimerTitle.addEventListener('click', function () {
        disclaimerTitle.classList.toggle('active-icon');
        disclaimerContent.classList.toggle('dsp-none');

    })
})