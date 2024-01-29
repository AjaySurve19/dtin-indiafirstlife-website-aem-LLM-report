import { podcastCardsHtmlTemplate } from './render'

export function callPodcastSearchAPI(){
    let pagePath = document.querySelector('.learno-ipbtn-wrapper .page-search-path').value;

    if (pagePath){
        var requestObj = {};
        let apiUrl = apiConfig.podcastSearch + '?pagepath=' + pagePath + '&count=&identifier=&currentPage=';
        callGetAPI(apiUrl, requestObj).then(function (response) {
            var getResponseData = response.responseJson.result;
            podcastCardsHtmlTemplate(getResponseData);
        }).catch(function (error) {
            console.log(error);
        })
    }
    
}