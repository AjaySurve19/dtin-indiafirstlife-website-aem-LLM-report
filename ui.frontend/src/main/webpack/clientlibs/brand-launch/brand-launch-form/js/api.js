import { generateLeadCreation,genertaeOnlinelead} from "./biz";

export function callTokenizationCreateCaseApi(clientData, identifer, form) {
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
                $('.pick-slot-call .book-slot input').each(function () {
                    if ($(this).hasClass('select')) {
                        $(this).removeClass('select');
                    }
                });
                resetInputs(form);
                var resp=resp.responseJson;
                document.querySelectorAll('.gender-box-main-container .radio-options .radio').forEach(function(element,index){
                    if (index == 0) {
                      element.classList.add('active');
                    } else { 
                      element.classList.remove('active');
                    }
                  });
                if(resp.hasOwnProperty("error")){
                    const thankYouPopup = document.querySelector('.popup-thankyou');
                    thankYouPopup.style.display = 'block';
    
                }else{
                    const thankYouPopup = document.querySelector('.popup-thankyou');
                    thankYouPopup.style.display = 'block';    
                }
            }).catch(function (error) {
                console.error(error);
                const thankYouPopup = document.querySelector('.popup-thankyou');
                thankYouPopup.style.display = 'none';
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

function resetInputs(form) {
    let formElem = form;
    if(formElem == undefined){
        formElem = $('form.brand-launch-form')
    }
    formElem[0].reset();
    formElem.find('.right-icon-place').css('display','none');
    formElem.find('.error-txt').val('');
    $('.pick-slot-screen-two').css('display','none');
    $('.main-form-screen-one').css('display','block');
    /* $('.brandLaunch-main-container .pick-slot-call .bookTime').addClass('expired-time');
    $('.brandLaunch-main-container .pick-slot-call .bookTime').removeClass('select'); */
}