/* Analytics Integration */
import { headerctaClick } from '../../../analytics/js/data-layer';
import { searchInitiate } from '../../../analytics/js/data-layer';
import { menuInteraction } from '../../../analytics/js/data-layer';
import { selectLanguage } from '../../../analytics/js/data-layer';
import { loginlogoutSelect } from '../../../analytics/js/data-layer';
import { ctaInteraction } from '../../../analytics/js/data-layer';
import { searchboxbannerClick } from '../../../analytics/js/data-layer';

try {
    var logoImage = document.querySelector(".top_header_wrapper .header-logo");
    var logoImageMobile = document.querySelector(".header_logo_wrapper .header-logo")
    var searchImage = document.querySelector(".top_header_wrapper .menu_sec .search-image");
    var searchImageMobile = document.querySelector(".header_mobile .search_wrapper .search-image");
    var notificationImage = document.querySelector(".top_header_wrapper .menu_sec .alert-image");
    var notificationImageMobile = document.querySelector(".header_mobile .search_wrapper .alert-image");
    var payPremBtn = document.querySelector(".top_header_wrapper .menu_sec .orange-btn");
    var trackAppBtn = document.querySelector(".top_header_wrapper .menu_sec .white-btn");
    var hamburger = document.querySelector(".top_header_wrapper .menu_sec .menu_wrap .menu-image");
    var hamburgerMobile = document.querySelector(".header_logo_wrapper .menu_wrap .menu-image");
    var askExpertClick = document.querySelector(".sub_header_container .ask-expert-section");
    var subNavigation = document.querySelectorAll(".sub_header_container .sub_header_wrapper .navigation ul li");
    var languageOptions = document.querySelectorAll(".top_header_wrapper .menu_sec .lang_dropdown");
    var loginOptions = document.querySelectorAll("header .menu_sec .login_dropdown a");
    var headerNavLinks = document.querySelectorAll("header .hover-show-content .navbar-link-section a");
    var headerNavLinksMob = document.querySelectorAll("header .mobile_menu-main-screen .menu-main_redirection-plans .menu-main_plans a");
    var hamLinks = document.querySelectorAll(".desktopHumburger .deskHumbMenu .deskHumbList a");
    var hamLinksMob = document.querySelectorAll(".menu-main_more-wrapper .more-wrapper_list-div.mobile_menu_submenu-evt .menu-main_plans a");
    var headerCardCta = document.querySelectorAll("header .hover-show-content .navbar-image-section .navbar-image__quest-div .quest-div__btns a");
    var searchCards = document.querySelectorAll(".search-search_wrapper .search_result_div-default .search_result_div-popular_image_div .popular_image_div-popular_image");
    var notificationRedirect = document.querySelectorAll("header .menu_sec .notificication_wrapper .notificication_wrapper-inner a");
    localStorage.removeItem('askExpertPopupTrigger');

    if (logoImage) {
        logoImage.addEventListener('click', function () {
            headerctaClick('header logo', 'header', ' ');
        });
    }

    if (logoImageMobile) {
        
        logoImageMobile.addEventListener('click', function (event) {
            // event.preventDefault();
            headerctaClick('header logo', 'header', ' ');
        });
    }

    if (searchImage) {
        searchImage.addEventListener('click', function () {
            searchInitiate('header', '');
        });
    }

    if (searchImageMobile) {
        searchImageMobile.addEventListener('click', function () {
            searchInitiate('header', '');
        });
    }

    if (notificationImage) {
        notificationImage.addEventListener('click', function () {
            headerctaClick('notification icon', 'header', ' ');
        });
    }

    if (notificationImageMobile) {
        notificationImageMobile.addEventListener('click', function () {
            headerctaClick('notification icon', 'header', ' ');
        });
    }

    if (payPremBtn) {
        payPremBtn.addEventListener('click', function (event) {
            var buttonText = event.target.textContent.trim();
            headerctaClick(buttonText, 'header', '');
        });
    }

    if (trackAppBtn) {
        trackAppBtn.addEventListener('click', function (event) {
            var ctaText = event.target.textContent.trim();
            headerctaClick(ctaText, 'header', '');
        });
    }

    if (hamburger) {
        hamburger.addEventListener('click', function () {
            headerctaClick('hamburger', 'header', '');
        });
    }

    if (hamburgerMobile) {
        hamburgerMobile.addEventListener('click', function () {
            headerctaClick('hamburger', 'header', '');
        });
    }

    if (askExpertClick) {
        askExpertClick.addEventListener('click', function (event) {
            var ctaText = event.target.textContent.trim();
            if(!(localStorage.getItem('askExpertPopupTrigger') === 'true')) {
                headerctaClick(ctaText, 'header', ' ');
            }
            localStorage.removeItem('askExpertPopupTrigger');
        });
    }

    if (subNavigation.length > 0) {
        subNavigation.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var leveloneMenu = event.target.textContent.trim();
                menuInteraction(leveloneMenu, '', 'header', '');
            });
        });
    }

    if (languageOptions.length > 0) {
        languageOptions.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var selectedDropdown = event.target.closest('li').getAttribute('data-value');
                selectLanguage(selectedDropdown,"header","");
            });
        });
    }

    if (loginOptions.length > 0) {
        loginOptions.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var ctaText = event.currentTarget.innerText.trim();
                var productId = '';
                // loginlogoutSelect(selectedDropdown,"header","");
                headerctaClick(ctaText, "Header", productId);
            });
        });
    }

    if (headerNavLinks.length > 0) {
        headerNavLinks.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var leveltwoMenu = event.currentTarget.innerText.trim();
                var leveloneMenu = '';
                if(event.currentTarget.closest(".hover-show-content")){
                    leveloneMenu = document.querySelector(`#${event.currentTarget.closest(".hover-show-content").getAttribute("id").split("-")[0]}`).innerText;
                }
                var productId = '';
                menuInteraction(leveloneMenu,leveltwoMenu, 'header' ,productId);
            });
        });
    }

    if (headerNavLinksMob.length > 0) {
        headerNavLinksMob.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var leveltwoMenu = event.currentTarget.innerText.trim();
                var leveloneMenu = '';
                if(event.currentTarget.closest(".menu-main_redirection-plans")){
                    leveloneMenu = event.currentTarget.closest(".menu-main_redirection-plans").querySelector(".main-mobile_heading_evt").innerText.trim();
                }
                var productId = '';
                menuInteraction(leveloneMenu,leveltwoMenu, 'header' ,productId);
            });
        });
    }

    if (hamLinks.length > 0) {
        hamLinks.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var leveltwoMenu = '';
                var leveloneMenu = '';
                if(event.currentTarget.closest(".deskhumb-drop-suboption-div")){
                    leveltwoMenu = event.currentTarget.innerText.trim();
                    leveloneMenu = event.currentTarget.closest(".deskhum-drop-option").querySelector(".submenu-list-inner").innerText.trim();
                }
                else{
                    leveloneMenu = event.currentTarget.innerText.trim();
                }
                var productId = '';
                menuInteraction(leveloneMenu,leveltwoMenu, 'hamburger' ,productId);
            });
        });
    }

    if (hamLinksMob.length > 0) {
        hamLinksMob.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var leveltwoMenu = '';
                var leveloneMenu = '';
                if(event.currentTarget.closest(".more-submenu_list")){
                    leveltwoMenu = event.currentTarget.innerText.trim();
                    leveloneMenu = event.currentTarget.closest(".more-submenu_list").previousElementSibling.innerText.trim();
                }
                else{
                    leveloneMenu = event.currentTarget.innerText.trim();
                }
                var productId = '';
                menuInteraction(leveloneMenu,leveltwoMenu, 'hamburger' ,productId);
            });
        });
    }

    if (headerCardCta.length > 0) {
        headerCardCta.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var ctaText = event.currentTarget.innerText.trim();
                var ctaTitle = event.currentTarget.closest(".navbar-image__quest-div").querySelector("p").innerText.trim();
                var applicationId = '';
                var productId = '';
                ctaInteraction(ctaText,ctaTitle, "header" ,applicationId,productId);
            });
        });
    }

    if (searchCards.length > 0) {
        searchCards.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var bannerTitle = event.currentTarget.querySelector("span").innerText;
                var bannerPosition = event.currentTarget.dataset.analyticsSearchcardcount;
                var componentName = 'header search';
                var productId = '';
                searchboxbannerClick(bannerTitle,bannerPosition,componentName,productId);
            });
        });
    }

    if (notificationRedirect.length > 0) {
        notificationRedirect.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var ctaText = event.currentTarget.querySelector(".notif_content-description").innerText.trim();
                var ctaTitle = event.currentTarget.querySelector(".notif_content-heading").innerText.trim();
                var applicationId = '';
                var productId = '';
                ctaInteraction(ctaText,ctaTitle, "header notification" ,applicationId,productId);
            });
        });
    }

} catch (err) {
    console.error("analytics failed" + err.message);
}