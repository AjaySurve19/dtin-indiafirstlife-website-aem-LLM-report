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
        if (document.querySelectorAll(".podcast-info .info-list") != null) {
            document.querySelectorAll(".podcast-info .info-list")[2].innerHTML = "• " + views + " Views";
        } else if (document.querySelectorAll(".custom-blog-banner .list-wrapper .listofli") != null) {
            document.querySelectorAll(".custom-blog-banner .list-wrapper .listofli")[2].innerHTML = "• " + views + " Views";
        }
    })
}
window.addEventListener('load',function()  { 
    callcountapi();  
})