export function replaceDomain(url) {
    let domainpagepath = document.querySelector("#doaminroot");
    let path = url.replace(".html", "").replace(domainpagepath.getAttribute("data-contentroot"), domainpagepath.getAttribute("data-domain"));
    if (window.location.href.includes("wcmmode=disabled")) {
        path = path + ".html"
    }
    return path;

}

export function replaceContentDomain(url) {
    // Check if the URL is in Hindi (based on '/hi' in the URL)
    let isHindiUrl = url.includes('/hi');
    
    // Extract the path from the provided URL
    let urlParts = new URL(url);
    let path = urlParts.pathname;

    // Default to the path itself
    let replaceUrl = path; 

    // If it's a Hindi URL, replace '/hi' with the content domain path
    if (isHindiUrl) {
        replaceUrl = replaceUrl.replace('/hi', '/content/ifliwebsite/in/hi');
    } 
    // If it's an English URL (or no language path), replace '/en' or default to English content domain
    else {
        // Check if the path contains '/en', replace if it exists
        if (path.includes('/en')) {
            replaceUrl = replaceUrl.replace('/en', '/content/ifliwebsite/in/en');
        } else {
            // If neither '/hi' nor '/en' is found, default to English content
            replaceUrl = '/content/ifliwebsite/in/en';
        }
    }

    return replaceUrl;
}
