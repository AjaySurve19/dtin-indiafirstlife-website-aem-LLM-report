import { internalSearch,ctaInteraction, tabInteraction } from "../../analytics/js/data-layer";

// Sitemap Search Button analytics START

try{
    var sitemapSearchButton = document.querySelector('.sitemapSearch .titleAndSearch .titleAndSearch__search .sitemapSearch-btn');
    sitemapSearchButton.addEventListener('click', function (e) {
        var searchTerm = e.currentTarget.closest(".titleAndSearch__search").querySelector("#sitemapSearch-input").value;
        var componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
        internalSearch(searchTerm,componentName,"");
    });
} catch(error){
    console.error('Element not found', error);
}

// Sitemap Search Button analytics END

// Sitemap Quicklink Cards analytics START

try{
    var sitemapQuicklinkscard = document.querySelectorAll('.sitemapComp .tabContent_section .redirectionLinks .redirectionLinks_wrapper a');
    sitemapQuicklinkscard.forEach(function(ele){
        ele.addEventListener('click', function (e) {
            var ctaText = e.currentTarget.innerText.trim();
            var ctaTitle = e.currentTarget.closest(".tabContent_section").querySelector(".tabContent_section-title").innerText.trim();
            var componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
            ctaInteraction(ctaText,ctaTitle,componentName,"","");
        });
    });
} catch(error){
    console.error('Element not found', error);
}

// Sitemap Quicklink Cards analytics END

// Sitemap Menu Tabs analytics START

try{
    var sitemapMenuTabs = document.querySelectorAll('.sitemapComp .tabContent_section .menuTab__section .cmp-tabs__tablist.menuTab .cmp-tabs__tab.inner-tablinks');
    sitemapMenuTabs.forEach(function(ele){
        ele.addEventListener('click', function (e) {
            var tabTitle = e.currentTarget.innerText.trim();
            var ctaTitle = e.currentTarget.closest(".tabContent_section").querySelector(".tabContent_section-title").innerText.trim();
            var componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
            tabInteraction(tabTitle,ctaTitle,componentName,"");
        });
    });
} catch(error){
    console.error('Element not found', error);
}

// Sitemap Menu Tabs analytics END