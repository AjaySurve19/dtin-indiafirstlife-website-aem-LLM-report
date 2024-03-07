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
        var views = resp.responseJson.result.count;
        if (document.querySelectorAll(".podcast-info .info-list").length > 0) {
            document.querySelectorAll(".podcast-info .info-list")[2].innerHTML = "• " + views + " Views";
        } else if (document.querySelectorAll(".custom-blog-banner .list-wrapper .listofli").length > 0) {
            document.querySelectorAll(".custom-blog-banner .list-wrapper .listofli")[2].innerHTML = "• " + views + " Views";
        }else if (document.querySelector(".treasure-content-container .viewcounts .author-name")!=null) {
            document.querySelector(".treasure-content-container .viewcounts .author-name").innerHTML =  views + " Views";
        }
    })
}
window.addEventListener('load',function()  { 
    callcountapi();  
})