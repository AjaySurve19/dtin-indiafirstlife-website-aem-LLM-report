export function replaceDomain(url) { 
    let domainpagepath = document.querySelector("#doaminroot");
    let path = url.replace(".html","").replace(domainpagepath.getAttribute("data-contentroot"), domainpagepath.getAttribute("data-domain"));
    if (window.location.href.includes("wcmmode=disabled")) { 
        path=path+".html"
    }
    return path;

}