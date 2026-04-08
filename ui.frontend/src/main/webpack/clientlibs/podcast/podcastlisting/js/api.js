import { podcastCardsHtmlTemplate } from './render'

export function callPodcastSearchAPI(searchInputValue) {
    let pagePath = document.querySelector('.learno-ipbtn-wrapper .page-search-path').value;

    if (pagePath) {
        var requestObj = {};
        let apiUrl = apiConfig.podcastSearch + '?pagepath=' + pagePath + '&count=&identifier=&currentPage=';
        callGetAPI(apiUrl, requestObj).then(function (response) {
            var getResponseData = response.responseJson.result;
            localStorage.setItem('podcastData', JSON.stringify(getResponseData));
            podcastCardsHtmlTemplate(getResponseData, searchInputValue);
        }).catch(function (error) {
            console.error(error);
        })
    }

}