document.addEventListener("DOMContentLoaded", function() {
const installButtons = document.querySelectorAll('.protect-term-slider .install-pwa-click');
if (!installButtons.length) return;

  installButtons.forEach(button => {
    button.addEventListener('click', async (e) => {
        e.preventDefault();
        if (deferredPrompt) {
            // Show the install prompt
            deferredPrompt.prompt();

            // Wait for the user to respond to the prompt
            const { outcome } = await deferredPrompt.userChoice;
            console.log(`User response to the install prompt: ${outcome}`);

            // Clear the saved prompt
            deferredPrompt = null;

            let ctaText = e.target?.hasAttribute('alt') ? e.target?.getAttribute("alt").trim().replaceAll('\n',' ') : "";
            let ctaTitle = e.target?.closest('.banner-card').querySelector(".banner-text")?.innerText.trim().replaceAll('\n',' ');
            ctaInteraction(ctaText,ctaTitle,'pwa popup','','');
        } else {
            alert('Install prompt not available (maybe already installed or not installable yet).');
        }
        });
    });

});

function ctaInteraction(ctaText,ctaTitle,componentName,applicationId,productId){
    window.adobeDataLayer.push({
        "event":"ctaInteraction",
        "data":{
            "ctaText":ctaText,
            "ctaTitle":ctaTitle,
            "applicationId":applicationId,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}