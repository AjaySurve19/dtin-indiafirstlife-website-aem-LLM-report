export function replaceDomain(url) {
    let domainpagepath = document.querySelector("#doaminroot");
    let path = url.replace(".html", "").replace(domainpagepath.getAttribute("data-contentroot"), domainpagepath.getAttribute("data-domain"));
    if (window.location.href.includes("wcmmode=disabled")) {
        path = path + ".html"
    }
    return path;

}

export function replaceContentDomain(url) {

    // Check if the URL already contains the content domain path
    if (url.includes('/gu') || url.includes('/content/dam/ifliwebsite/')) {
        // Check if the URL already contains the domain (location.origin)
        if (!url.includes(location.origin)) {
            url = location.origin + url; // Concatenate the origin if not already present
        }
    }

    // Check if the URL is in any supported language (Hindi, English, Gujarati, Tamil, Telugu, Marathi)
    let isHindiUrl = url.includes('/hi');
    let isEnglishUrl = url.includes('/en');
    let isGujaratiUrl = url.includes('/gu');
    let isTamilUrl = url.includes('/ta');
    let isTeluguUrl = url.includes('/te');
    let isMarathiUrl = url.includes('/mr');
    let isBengali = url.includes('/bn');
    let isNomineeCentral = url.includes('/nominee-central');

    // Extract the path from the provided URL
    let urlParts = new URL(url);
    let path = urlParts.pathname;

    // Default to the path itself
    let replaceUrl = path;

    // If it's a Hindi URL, replace '/hi' with the content domain path
    if (isHindiUrl) {
        replaceUrl = replaceUrl.replace('/hi', '/content/ifliwebsite/in/hi');
    }
    // If it's an English URL, replace '/en' with the content domain path
    else if (isEnglishUrl) {
        replaceUrl = replaceUrl.replace('/en', '/content/ifliwebsite/in/en');
        if (isNomineeCentral) {
            replaceUrl = '/content/ifliwebsite/in/en/nominee-central';
        }
    }
    // If it's a Gujarati URL, replace '/gu' with the content domain path
    else if (isGujaratiUrl) {
        replaceUrl = replaceUrl.replace('/gu', '/content/ifliwebsite/in/gu');
    }
    // If it's a Tamil URL, replace '/ta' with the content domain path
    else if (isTamilUrl) {
        replaceUrl = replaceUrl.replace('/ta', '/content/ifliwebsite/in/ta');
    }
    // If it's a Telugu URL, replace '/te' with the content domain path
    else if (isTeluguUrl) {
        replaceUrl = replaceUrl.replace('/te', '/content/ifliwebsite/in/te');
    }
    // If it's a Marathi URL, replace '/mr' with the content domain path
    else if (isMarathiUrl) {
        replaceUrl = replaceUrl.replace('/mr', '/content/ifliwebsite/in/mr');
    }
    // If it's a Bengali URL, replace '/bn' with the content domain path
    else if (isBengali) {
        replaceUrl = replaceUrl.replace('/bn', '/content/ifliwebsite/in/bn');
    }
    // If no language-specific path, default to English content domain
    else {
        replaceUrl = '/content/ifliwebsite/in/en';
        if (isNomineeCentral) {
            replaceUrl = '/content/ifliwebsite/in/en/nominee-central';
        }
    }

    return replaceUrl;
}

