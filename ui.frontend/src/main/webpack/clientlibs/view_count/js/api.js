function callcountapi(){
    const pagePath = document.querySelector('#viewpagecountApi').value;

    if (pagePath) {
        
        var requestJson = {
            "requestJson": {
                "path": pagePath
            },
        }
    }
    let apiUrl = apiConfig.viewCount;
    callPostAPI(apiUrl, requestJson).then(function (resp) {
        //console.log(resp)
        if (resp.responseJson.result.hasOwnProperty('count')) {
            var views = resp.responseJson.result.count;
            if (document.querySelectorAll(".podcast-info .info-list").length > 0) {
                document.querySelectorAll(".podcast-info .info-list")[2].innerHTML = "• " + views + " Views";
            } else if (document.querySelectorAll(".custom-blog-banner .list-wrapper .listofli").length > 0) {
                document.querySelectorAll(".custom-blog-banner .list-wrapper .listofli")[2].innerHTML = "• " + views + " Views";
            } else if (document.querySelector(".treasure-content-container .viewcounts .author-name") != null) {
                document.querySelector(".treasure-content-container .viewcounts .author-name").innerHTML = views + " Views";
            }
            else if (document.querySelector(".nominee-blog-banner .banner .main-banner #NomineeBlogViewsCounter") != null && document.querySelector(".nominee-blog-banner .banner_mob .main-banner-mob #NomineeBlogViewsCounter") != null) {
                document.querySelector(".nominee-blog-banner .banner .main-banner #NomineeBlogViewsCounter").innerHTML = views + " Views";
                document.querySelector(".nominee-blog-banner .banner_mob .main-banner-mob #NomineeBlogViewsCounter").innerHTML = views + " Views";
            }
        } else { 
            if (document.querySelectorAll(".podcast-info .info-list").length > 0) {
                document.querySelectorAll(".podcast-info .info-list")[2].innerHTML = "• 0 Views";
            } else if (document.querySelectorAll(".custom-blog-banner .list-wrapper .listofli").length > 0) {
                document.querySelectorAll(".custom-blog-banner .list-wrapper .listofli")[2].innerHTML = "• 0 Views";
            } else if (document.querySelector(".treasure-content-container .viewcounts .author-name") != null) {
                document.querySelector(".treasure-content-container .viewcounts .author-name").innerHTML = "0";
            }
            else if (document.querySelector(".nominee-blog-banner .banner .main-banner #NomineeBlogViewsCounter") != null && document.querySelector(".nominee-blog-banner .banner_mob .main-banner-mob #NomineeBlogViewsCounter") != null) {
                document.querySelector(".nominee-blog-banner .banner .main-banner #NomineeBlogViewsCounter").innerHTML = 0 + " Views";
                document.querySelector(".nominee-blog-banner .banner_mob .main-banner-mob #NomineeBlogViewsCounter").innerHTML = 0 + " Views";
            }
        }
    })
}
window.addEventListener('load',function()  { 
    callcountapi();  
})