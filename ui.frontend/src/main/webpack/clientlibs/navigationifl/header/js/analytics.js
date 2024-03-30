/* Analytics Integration */
import { headerctaClick } from '../../../analytics/js/data-layer';
import { searchInitiate } from '../../../analytics/js/data-layer';
import { menuInteraction } from '../../../analytics/js/data-layer';
import { selectLanguage } from '../../../analytics/js/data-layer';
import { loginlogoutSelect } from '../../../analytics/js/data-layer';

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

    if (logoImage) {
        logoImage.addEventListener('click', function () {
            headerctaClick('header logo', 'header', ' ');
        });
    }

    if (logoImageMobile) {
        logoImageMobile.addEventListener('click', function (event) {
            event.preventDefault();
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
            headerctaClick(ctaText, 'header', ' ');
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
                var selectedDropdown = event.currentTarget.innerText.trim();
                loginlogoutSelect(selectedDropdown,"header","");
            });
        });
    }

    if (headerNavLinks.length > 0) {
        headerNavLinks.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var leveltwoMenu = event.currentTarget.innerText.trim();
                var leveloneMenu = '';
                if(event.currentTarget.closest(".hover-show-content")){
                    leveloneMenu = document.querySelector(`#${event.currentTarget.closest(".hover-show-content").getAttribute("id").split("-")[0]}`)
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

} catch (err) {
    console.error("analytics failed" + err.message);
}