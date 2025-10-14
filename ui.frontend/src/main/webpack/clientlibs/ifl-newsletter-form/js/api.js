export function apiNewsletterToken(useremail) {
    return new Promise(function (resolve, reject) {
        let apiUrl = apiConfig.tokenbasedapi;
        var data = new FormData();
        data.append("siteidentifier", "WebsiteToken");
        var xhr = new XMLHttpRequest();
        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                var access_token = JSON.parse(this.responseText).access_token;
                newsletterApiCall(access_token,useremail);
            }
        });
        xhr.open("POST", apiUrl);
        xhr.send(data);
    }).catch(function (error) {
        console.error('Error in apiMisToken:', error);
        reject(error);
    });
}
function newsletterApiCall(access_token,useremail) {
    return new Promise(function (resolve, reject) {
        // Show the loader if necessary
        if (document.querySelector('.iflloader-section') !== null) {
            document.querySelector('.iflloader-section').style.display = "block";
        }
        $('#nwsltrEmail').siblings('.error-txt').text("");
        const requestData = {
    "data": [
        [
            "newsletter_prod_data",
            `${useremail}`,
            {
                "EventName": "newsletter_prod_data",
                "uniqId": `${useremail}`,
                "customer_id": `${useremail}`,
                "mobile": "",
                "name": "",
                "policy_number": "",
                "insert_date": "",
                "idh_created_date": ""
            }
        ]
    ]
};
            var requestJson = {
            "requestJson": {
                "encrypted_data": aes.encrypt(secretKey,JSON.stringify(requestData))
            },
            "headerJson": {
                "Authorization": `Bearer ${access_token}`,
                "Content-Type": "application/json",
            }
        };
        let apiUrl = apiConfig.newsletterFormDataV2;
        callPostAPI(apiUrl, requestJson).then(function (resp) {
            if (resp.responseJson.statusCode == 200 && resp.responseJson.status != 'error') {
                // Hide the loader if necessary
                if (document.querySelector('.iflloader-section') !== null) {
                    document.querySelector('.iflloader-section').style.display = "none";
                }
                // Decrypt and parse the response data
                /* var responseData = resp.responseJson.response;
                responseData = JSON.parse(aes.decrypt(secretKey,responseData)); */
                console.log(resp);
                $('.newsletter-form-wrapper .input_wrapper .right-icon-place').hide();
                $('#newsletter-thankyou-popup .popup-thankyou').css('display', 'block');
                $(".newsletter-main-container .newsletter-form #nwsltrEmail").val("");
            }
            else {
                // Hide the loader if necessary
                if (document.querySelector('.iflloader-section') !== null) {
                    document.querySelector('.iflloader-section').style.display = "none";
                }
                //console.log('Got some Error');
                $('#nwsltrEmail').siblings('.error-txt').text("Something went wrong, Please try again.");
                $('#newsletter-thankyou-popup .popup-thankyou').css('display', 'none');
                reject(resp);
            }
        }).catch(function (err) {
            // Hide the loader if necessary
            if (document.querySelector('.iflloader-section') !== null) {
                document.querySelector('.iflloader-section').style.display = "none";
            }
            $('#nwsltrEmail').siblings('.error-txt').text("Something went wrong, Please try again.");
            console.error(err);
            reject(err);
        });
    });
}

document.addEventListener('DOMContentLoaded', function () {
    if (document.querySelector("#newsletter-thankyou-popup .popup-thankyou") != null) {
        document.querySelector("#newsletter-thankyou-popup .popup-thankyou").addEventListener('click', function (event) {
        if (event.target === document.querySelector("#newsletter-thankyou-popup .popup-thankyou")) {
        document.querySelector("#newsletter-thankyou-popup .popup-thankyou").style.display = 'none';
        document.body.style.overflow = 'auto'; // Enable scrolling
        } else if (event.target === document.querySelector("#newsletter-thankyou-popup  .popup-thankyou-section")) {
        document.querySelector("#newsletter-thankyou-popup .popup-thankyou").style.display = 'none';
        document.body.style.overflow = 'auto'; // Enable scrolling
        } else if (event.target.classList.contains("cross-img-popup")) {
        document.querySelector("#newsletter-thankyou-popup  .popup-thankyou").style.display = 'none';
        document.body.style.overflow = 'auto'; // Enable scrolling
        }
    });
    }
});
