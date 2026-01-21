/*
 *  Copyright 2021 Adobe
 *
 *  Licensed under the Apache License, Version 2.0 (the "License");
 *  you may not use this file except in compliance with the License.
 *  You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 *  Unless required by applicable law or agreed to in writing, software
 *  distributed under the License is distributed on an "AS IS" BASIS,
 *  WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 *  See the License for the specific language governing permissions and
 *  limitations under the License.
 */

(function(document) {
    "use strict";

    // Check that service workers are supported
    if (!("serviceWorker" in navigator)) {
        return;
    }

    var newServiceWorker = null;
    var SW_PATH = "cq:sw_path";
    var toastMessage = document.getElementsByClassName("cmp-page__toastmessagehide")[0];
    var pwaMetaData = document.getElementsByName(SW_PATH)[0];
    if (!pwaMetaData) {
        return;
    }
    var serviceWorker = pwaMetaData.getAttribute("content");
    var refreshing = false;

    function showUpdate() {
        if (!toastMessage) {
            return;
        }

        // The click event on the pop up notification
        toastMessage.addEventListener("click", function() {
            newServiceWorker.postMessage({ action: "skipWaiting" });
        });

        toastMessage.innerText = "A new version of this app is available. Click this message to reload.";
        if (window.CQ && window.CQ.I18n) {
            toastMessage.innerText = window.CQ.I18n.getMessage("A new version of this app is available. Click this message to reload.");
        }
        toastMessage.className = "cmp-page__toastmessageshow";
    }

    function onLoad() {
        navigator.serviceWorker.register(serviceWorker).then(function(registration) {
            registration.addEventListener("updatefound", function() {
                // An updated service worker is available
                newServiceWorker = registration.installing;
                newServiceWorker.addEventListener("statechange", function() {
                    // Has service worker state changed?
                    if ((newServiceWorker.state === "installed") && navigator.serviceWorker.controller) {
                        showUpdate(); // There is a new service worker available, show the notification
                    }
                });
            });
        });

        navigator.serviceWorker.addEventListener("controllerchange", onControllerChange);
    }

    function onControllerChange() {
        if (refreshing) {
            return;
        }
        refreshing = true;
    }

    // Use the window load event to keep the page load performant
    window.addEventListener("load", onLoad);
}(document));

let deferredPrompt;

// Listen for the beforeinstallprompt event and store it
window.addEventListener('beforeinstallprompt', (e) => {
    // Prevent the automatic prompt
    e.preventDefault();
    deferredPrompt = e;

    // Show the install button
    if(document.querySelector('.registerPwaBtn .cmp-teaser__action-link')){
        document.querySelector('.registerPwaBtn .cmp-teaser__action-link').style.display = 'inline-block' 
    };
    if(document.querySelector('.pwa-popup-cont .pwa-left .cmp-teaser .cmp-teaser__action-container')){
        document.querySelector('.pwa-popup-cont .pwa-left .cmp-teaser .cmp-teaser__action-container').style.display = 'inline-block';
    };

});

if(document.querySelector('.registerPwaBtn .cmp-teaser__action-link')){
    document.querySelector('.registerPwaBtn .cmp-teaser__action-link').addEventListener('click', async (e) => {
    e.preventDefault();
    if (deferredPrompt) {
        // Show the install prompt
        deferredPrompt.prompt();

        // Wait for the user to respond to the prompt
        const { outcome } = await deferredPrompt.userChoice;
        console.log(`User response to the install prompt: ${outcome}`);

        // Clear the saved prompt
        deferredPrompt = null;
    } else {
        alert('Install prompt not available (maybe already installed or not installable yet).');
    }
    });
}

if(document.querySelector('.pwa-popup-cont .pwa-left .cmp-teaser .cmp-teaser__action-container')){
    document.querySelector('.pwa-popup-cont .pwa-left .cmp-teaser .cmp-teaser__action-container').addEventListener('click', async (e) => {
    e.preventDefault();
    if (deferredPrompt) {
        // Show the install prompt
        deferredPrompt.prompt();

        // Wait for the user to respond to the prompt
        const { outcome } = await deferredPrompt.userChoice;
        console.log(`User response to the install prompt: ${outcome}`);

        // Clear the saved prompt
        deferredPrompt = null;
        /* pwaiconClick("Install", "PWA CTA", ""); */ /* Cta Analytics Changes 13-10-2025 */
        let ctaText = e.target?.innerText.trim();
        let ctaTitle = e.target?.closest('.pwa-left')?.querySelector(".text.bold-italic-text .cmp-text")?.innerText.trim().replaceAll('\n',' ');
        ctaInteraction(ctaText,ctaTitle,'pwa popup','','');
    } else {
        alert('Install prompt not available (maybe already installed or not installable yet).');
    }
    });
}

if (document.querySelectorAll('.notificication_wrapper-notification_div.pwa-popup').length) {
    document.querySelectorAll('.notificication_wrapper-notification_div.pwa-popup').forEach(function (el) {
        el.addEventListener('click', async (e) => {
            e.preventDefault();
            if (deferredPrompt) {
                // Show the install prompt
                deferredPrompt.prompt();

                // Wait for the user to respond to the prompt
                const { outcome } = await deferredPrompt.userChoice;
                console.log(`User response to the install prompt: ${outcome}`);

                // Clear the saved prompt
                deferredPrompt = null;
                /* pwaiconClick("Install", "PWA CTA", ""); */ /* Cta Analytics Changes 13-10-2025 */
                let ctaText = e.target?.innerText.trim();
                let ctaTitle = e.target?.innerText.trim();
                ctaInteraction(ctaText,ctaTitle,'pwa popup','','');
            } else {
                alert('Install prompt not available (maybe already installed or not installable yet).');
            }
            if ($('.notificication_wrapper-notification_div.active').length > 0) {
                $('.notificication_wrapper-notification_div.active').removeClass('active');
            }
        });
    });
}


function pwaiconClick(ctaText,componentName,productId){
    window.adobeDataLayer.push({
        "event":"pwaiconClick",
        "data":{
            "ctaText":ctaText,
            "componentName":componentName
        },
        "product":{
            "productId":productId
        }
    })
}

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