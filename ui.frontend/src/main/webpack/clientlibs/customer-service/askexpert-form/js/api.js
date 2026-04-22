import { generateLeadCreation,genertaeOnlinelead} from "./biz";

export function callTokenizationCreateCaseApi(clientData, identifer) {
    if (globalThis.__bookNowApiInFlight) {
        return;
    }
    globalThis.__bookNowApiInFlight = true;
    let apiUrl = apiConfig.tokenbasedapi;
    var data = new FormData();
    data.append("siteidentifier", "api_sf_tokenization");
    var xhr = new XMLHttpRequest();
    xhr.addEventListener("readystatechange", function () {
        if (this.readyState === 4) {
            var access_token = JSON.parse(this.responseText).access_token;
            return crmLeadCreation(access_token, clientData, identifer).then(function (resp) {
                if (document.querySelector('.iflloader-section') != '' && document.querySelector('.iflloader-section') != null) {
                    if(document.querySelector('.iflloader-section').style.display=="block")
                    document.querySelector('.iflloader-section').style.display = "none";

                }
                $('.book-slot input').each(function () {
                    if ($(this).hasClass('select')) {
                        $(this).removeClass('select');
                    }
                })
                var resp=resp.responseJson;
                const askExpertPopup = document.querySelector('.askexpert-open');
                askExpertPopup.removeAttribute("data-header-cta");
                document.querySelectorAll('.gender div').forEach(function(element,index){
                    if (index == 0) {
                      element.classList.add('selected');
                    } else { 
                      element.classList.remove('selected');
                    }
                  });
                if(resp.hasOwnProperty("error")){
                    const thankYouPopup = document.querySelector('.popup-thankyou');
                    thankYouPopup.style.display = 'block';
    
                    const askexpertform = document.querySelector('.askexpert-formbg');
                    askexpertform.style.display="none";
    
                    const askexpertpopup = document.querySelector('.askexpert-open');
                    askexpertpopup.style.display="none";
                }else{
                    const thankYouPopup = document.querySelector('.popup-thankyou');
                    thankYouPopup.style.display = 'block';

                    const askexpertform = document.querySelector('.askexpert-formbg');
                    askexpertform.style.display="none";

                    const askexpertpopup = document.querySelector('.askexpert-open');
                    askexpertpopup.style.display = "none";
                   
                }
                globalThis.__bookNowApiInFlight = false;



            }).catch(function (error) {
                console.error(error);
                const thankYouPopup = document.querySelector('.popup-thankyou');
                thankYouPopup.style.display = 'none';
                globalThis.__bookNowApiInFlight = false;
            })
        }
    });
    xhr.open("POST", apiUrl);
    xhr.send(data);
}

function crmLeadCreation(access_token, clientData, identifer) {
    return new Promise(function (resolve, reject) {
        var requestData = "";
        var requestJson = "";
        let apiUrl = "";
        if (document.querySelector(".prod-detail-leftupper h1") != null) {
            requestData = generateLeadCreation(clientData, identifer);

            requestJson = {
                "requestJson": requestData,
                "headerJson": {
                    "Authorization": "Bearer " + access_token,
                }
            }

            apiUrl = apiConfig.etermLead;
        } else { 
            requestData = genertaeOnlinelead(clientData, identifer);

            requestJson = {
                "requestJson": requestData,
                "headerJson": {
                    "Authorization": "Bearer " + access_token,
                }
            }

            apiUrl = apiConfig.onlineLead;
        }
        //let apiUrl = 'https://uatgcpapi.indiafirstlife.com/api_etermcrm_leadcreation_sf/(data)';

        callPostAPI(apiUrl, requestJson)
            .then(function (resp) {
                // if(  document.querySelector('.iflloader-section')!="")
                // {
                //     document.querySelector('.iflloader-section').style.display="none";
        
                // }
                resolve(resp)
            })
            .catch(function (err) {
                console.error(err);
                reject(err); // Reject the promise in case of an error
            });
    });
}
