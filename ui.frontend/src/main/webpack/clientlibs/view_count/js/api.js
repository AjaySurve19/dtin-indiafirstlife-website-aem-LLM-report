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
       console.log(resp)
    })
}
document.addEventListener('DOMContentLoaded', function () { 
    callcountapi();  
})