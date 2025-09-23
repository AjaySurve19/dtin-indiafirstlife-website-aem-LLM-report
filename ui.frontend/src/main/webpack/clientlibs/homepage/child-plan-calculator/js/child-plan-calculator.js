import { isFormValid } from "../../../navigationifl/header/js/validation";
import { callTokenization, callGetLeadCreationApi, callTokenLead, callGoalsHome } from "./api";
import { planContinueAnalytics, bannerCardAnalytics, planPrevAnalytics, planCreatedAnalytics } from "../js/analytics";

// Function to handle input-close buttons
function handleInputCloseButtons() {
    const inputs = document.querySelectorAll(".child-plan-input");
    if (inputs.length > 0) {
        inputs.forEach((input) => {
            const closeBtn = input.nextElementSibling;
            input.addEventListener(
                "input",
                () =>
                (closeBtn.style.display =
                    input.value.trim() !== "" ? "block" : "none")
            );
            closeBtn.addEventListener("click", () => {
                input.value = "";
                closeBtn.style.display = "none";
            });
        });
    }
}

const chidPlanSections = document.querySelectorAll(".chid-plan-section");
let cookieObj = {};
let previousLabelName;
let currentPopupIndex = 0;
chidPlanSections.forEach((section) => {
    const childPlanSteps = section.querySelectorAll(".child-plan-step");

    const popups = Array.from(childPlanSteps);

    function showPopup(index) {
        popups.forEach(
            (popup, i) => {
                popup.style.display = i === index ? "block" : "none";
            }

        );
        if (index == 0) {
            $("#previousBtn").addClass('dsp-none');
        } else {
            $("#previousBtn").removeClass('dsp-none');
        }
    }

    function nextPopup(e) {
        planContinueAnalytics(e);
        $('#previousBtn').removeClass('dsp-none');
        if (currentPopupIndex < popups.length - 1) {
            var input = popups[currentPopupIndex].querySelectorAll('input');
            if (popups[currentPopupIndex].nextElementSibling.hasAttribute("data-id")) {

                var loopingresult = popups[currentPopupIndex];
                while (loopingresult !== null) {
                    if (loopingresult.classList.contains("popup7")) {
                        if (loopingresult.style.display == "block") {
                            let objString = JSON.stringify(cookieObj);
                            if (localStorage.hasOwnProperty('cookieObj')) {
                                localStorage.removeItem('cookieObj')
                            }
                            localStorage.setItem('cookieObj', objString);
                            cookieObj = {};
                            document.cookie = "*.indiafirst.com=" + encodeURIComponent(objString) + "; domain=*." +
                                location.hostname.split('.').reverse()[1] + "." +
                                location.hostname.split('.').reverse()[0] + "; path=/"

                            callTokenization().then(function (access_token) {
                                callGetLeadCreationApi(access_token).then(function (res) {
                                    // var res = JSON.parse(aes.decrypt(secretKey,res.response));
                                    console.log(res);

                                    var elememt = "";
                                    if (e.currentTarget != null) {
                                        elememt = e.currentTarget;
                                    } else {
                                        elememt = e.target;
                                    }

                                    if (elememt.hasAttribute("data-sucess-redirect") && elememt.getAttribute("data-sucess-redirect") != "null" && elememt.getAttribute("data-sucess-redirect") != "") {
                                        console.log(res);
                                        planCreatedAnalytics(e, res.Message.split(" ").pop(), elememt.getAttribute("data-sucess-redirect"));
                                        closeallpopup();
                                        let redirectionLink = elememt.getAttribute("data-sucess-redirect");
                                        if (redirectionLink != "" && redirectionLink !== undefined && redirectionLink != null && redirectionLink != "null") {
                                            callTokenLead().then(function (access_token) {
                                                closeallpopup();
                                                let popupParentEle = elememt.parentElement.parentElement;
                                                callGoalsHome(access_token, res, popupParentEle).then(function (res) {
                                                    console.log(res);

                                                    let detailsObj = aes.decrypt(secretKey, res.response);
                                                    detailsObj = JSON.parse(detailsObj);

                                                    let basicDetailsObj = {};

                                                    let productKey = popupParentEle.parentElement.parentElement.dataset.productkey;
                                                    let productId = popupParentEle.querySelector('input[name=productId]').value;
                                                    let productName = popupParentEle.querySelector('input[name=productName]').value;
                                                    let planCode = popupParentEle.querySelector('input[name=planCode]').value;

                                                    basicDetailsObj = generateBasicPayload(detailsObj, productKey, productId, productName, planCode)

                                                    console.log(basicDetailsObj);

                                                    let encryptBasicDetailsObj = aes.encrypt(secretKey, JSON.stringify(basicDetailsObj));

                                                    location.href = redirectionLink + (redirectionLink.includes("?") ? "&" : "?") + "details=" + encryptBasicDetailsObj;
                                                }).catch(function (error) {
                                                    console.error(error);
                                                })
                                            }).catch(function (error) {
                                                console.error(error);
                                            })
                                        }

                                    } else {
                                        elememt.parentElement.previousElementSibling.querySelectorAll(".tab-content .chosenBtn.active").forEach(function (inputEle) {
                                            let redirectionLink = inputEle.getAttribute("data-redirect");
                                            if (redirectionLink != "" && redirectionLink !== undefined && redirectionLink != null && redirectionLink != "null") {
                                                callTokenLead().then(function (access_token) {
                                                    planCreatedAnalytics(e, res.Message.split(" ").pop(), redirectionLink);
                                                    closeallpopup();
                                                    var popupParentEle = elememt.parentElement.parentElement;
                                                    callGoalsHome(access_token, res, popupParentEle).then(function (res) {
                                                        console.log(res);

                                                        let detailsObj = aes.decrypt(secretKey, res.response);
                                                        detailsObj = JSON.parse(detailsObj);

                                                        let basicDetailsObj = {};

                                                        let productKey = popupParentEle.parentElement.parentElement.dataset.productkey;
                                                        let productId = popupParentEle.querySelector('input[name=productId]').value;
                                                        let productName = popupParentEle.querySelector('input[name=productName]').value;
                                                        let planCode = popupParentEle.querySelector('input[name=planCode]').value;

                                                        basicDetailsObj = generateBasicPayload(detailsObj, productKey, productId, productName, planCode)

                                                        console.log(basicDetailsObj);

                                                        let encryptBasicDetailsObj = aes.encrypt(secretKey, JSON.stringify(basicDetailsObj));

                                                        location.href = redirectionLink + (redirectionLink.includes("?") ? "&" : "?") + "details=" + encryptBasicDetailsObj;
                                                    }).catch(function (error) {
                                                        console.error(error);
                                                    })
                                                }).catch(function (error) {
                                                    console.error(error);
                                                })
                                                // if (inputEle.getAttribute('data-productkeyyes') == "radiance" || inputEle.getAttribute('data-productkeyno') == "radiance") {
                                                // } else {
                                                //     planCreatedAnalytics(e, res.Message.split(" ").pop(), redirectionLink);
                                                //     closeallpopup();
                                                //     location.href = redirectionLink;
                                                // }
                                            }
                                        })
                                    }
                                }).catch(function (error) {
                                    console.log(error);
                                })

                            }).catch(function (error) {
                                console.error(error);
                            })
                        }

                    }
                    loopingresult = loopingresult.nextElementSibling;
                }
                if (popups[currentPopupIndex].querySelector("input[type='radio']:checked") != null) {
                    var relatedquestion = popups[currentPopupIndex].querySelector("input[type='radio']:checked").getAttribute("data-relatedquestion");
                    if (relatedquestion == "lastpopup") {
                        popups[currentPopupIndex].style.display = "none";
                        popups[currentPopupIndex].classList.add("terminaldecison");
                        popups[currentPopupIndex].parentElement.querySelector(".popup7").style.display = "block";
                        popups[currentPopupIndex].parentElement.querySelector(".popup7").classList.add("lastquestiondecision");
                        //popups[currentPopupIndex].classList.add("closestblock");
                        if (e.currentTarget != null) {
                            if (e.currentTarget.hasAttribute(("data-sucess-redirect"))) {
                                if (e.currentTarget.getAttribute("data-sucess-redirect") == null || e.currentTarget.getAttribute("data-sucess-redirect") == "null") {
                                    e.currentTarget.setAttribute("data-sucess-redirect", popups[currentPopupIndex].querySelector("input[type='radio']:checked").getAttribute("data-sectionredirection"));
                                }
                            }
                            if (!e.currentTarget.hasAttribute(("data-sucess-redirect"))) {
                                e.currentTarget.setAttribute("data-sucess-redirect", popups[currentPopupIndex].querySelector("input[type='radio']:checked").getAttribute("data-sectionredirection"));
                            }
                        } else {
                            if (e.target.hasAttribute(("data-sucess-redirect"))) {
                                if (e.target.getAttribute("data-sucess-redirect") == null || e.target.getAttribute("data-sucess-redirect") == "null") {
                                    e.target.setAttribute("data-sucess-redirect", popups[currentPopupIndex].querySelector("input[type='radio']:checked").getAttribute("data-sectionredirection"));
                                }
                            }
                            if (!e.target.hasAttribute(("data-sucess-redirect"))) {
                                e.target.setAttribute("data-sucess-redirect", popups[currentPopupIndex].querySelector("input[type='radio']:checked").getAttribute("data-sectionredirection"));
                            }
                        }

                    } else {

                        var nextadataid = popups[currentPopupIndex].parentElement.querySelector(".child-plan-step[data-id='" + relatedquestion + "']");
                        if (nextadataid != null) {
                            if (nextadataid.style.display == "block") {
                                var nextSibling = popups[currentPopupIndex].parentElement.querySelector(".child-plan-step[data-id='" + relatedquestion + "']");

                                while (nextSibling !== null) {
                                    if (!nextSibling.hasAttribute("data-id")) {
                                        nextSibling.style.display = "block";
                                        currentPopupIndex++
                                        break;
                                    }
                                    // Move to the next sibling
                                    nextSibling = nextSibling.nextElementSibling;
                                }

                            } else {
                                nextadataid.style.display = "block";
                                nextadataid.classList.add("closestrelated");
                            }

                            if (popups[currentPopupIndex].style.display == "block") {
                                popups[currentPopupIndex].style.display = "none";
                            } else {
                                if (popups[currentPopupIndex + 1].style.display == "block") {
                                    popups[currentPopupIndex + 1].style.display = "none";
                                }
                            }

                            popups[currentPopupIndex].classList.add("closestblock");

                            if (e.currentTarget != null) {
                                if (e.currentTarget.hasAttribute(("data-sucess-redirect"))) {
                                    if (e.currentTarget.getAttribute("data-sucess-redirect") == null || e.currentTarget.getAttribute("data-sucess-redirect") == "null") {
                                        e.currentTarget.setAttribute("data-sucess-redirect", popups[currentPopupIndex].querySelector("input[type='radio']:checked").getAttribute("data-sectionredirection"));
                                    }
                                }
                                if (!e.currentTarget.hasAttribute(("data-sucess-redirect"))) {
                                    e.currentTarget.setAttribute("data-sucess-redirect", popups[currentPopupIndex].querySelector("input[type='radio']:checked").getAttribute("data-sectionredirection"));
                                }
                            } else {
                                if (e.target.hasAttribute(("data-sucess-redirect"))) {
                                    if (e.target.getAttribute("data-sucess-redirect") == null || e.target.getAttribute("data-sucess-redirect") == "null") {
                                        e.target.setAttribute("data-sucess-redirect", popups[currentPopupIndex].querySelector("input[type='radio']:checked").getAttribute("data-sectionredirection"));
                                    }
                                }
                                if (!e.target.hasAttribute(("data-sucess-redirect"))) {
                                    e.target.setAttribute("data-sucess-redirect", popups[currentPopupIndex].querySelector("input[type='radio']:checked").getAttribute("data-sectionredirection"));
                                }
                            }
                        }
                    }
                } else {
                    let objString = JSON.stringify(cookieObj);
                    if (localStorage.hasOwnProperty('cookieObj')) {
                        localStorage.removeItem('cookieObj')
                    }
                    localStorage.setItem('cookieObj', objString);
                    cookieObj = {};
                    document.cookie = "*.indiafirst.com=" + encodeURIComponent(objString) + "; domain=*." +
                        location.hostname.split('.').reverse()[1] + "." +
                        location.hostname.split('.').reverse()[0] + "; path=/"

                    callTokenization().then(function (access_token) {

                        callGetLeadCreationApi(access_token).then(function (res) {
                            // var res = JSON.parse(aes.decrypt(secretKey,res.response));
                            console.log(res);

                            var elememt = "";
                            if (e.currentTarget != null) {
                                elememt = e.currentTarget;
                            } else {
                                elememt = e.target;
                            }

                            if (elememt.hasAttribute("data-sucess-redirect") && elememt.getAttribute("data-sucess-redirect") != "null" && elememt.getAttribute("data-sucess-redirect") != "") {
                                console.log(res);
                                planCreatedAnalytics(e, res.Message.split(" ").pop(), redirectionLink);
                                let redirectionLink = elememt.getAttribute("data-sucess-redirect");
                                if (redirectionLink != "" && redirectionLink !== undefined && redirectionLink != null && redirectionLink != "null") {
                                    callTokenLead().then(function (access_token) {
                                        closeallpopup();
                                        let popupParentEle = elememt.parentElement.parentElement;
                                        callGoalsHome(access_token, res, popupParentEle).then(function (res) {
                                            console.log(res);

                                            let detailsObj = aes.decrypt(secretKey, res.response);
                                            detailsObj = JSON.parse(detailsObj);

                                            let basicDetailsObj = {};

                                            let productKey = popupParentEle.parentElement.parentElement.dataset.productkey;
                                            let productId = popupParentEle.querySelector('input[name=productId]').value;
                                            let productName = popupParentEle.querySelector('input[name=productName]').value;
                                            let planCode = popupParentEle.querySelector('input[name=planCode]').value;

                                            basicDetailsObj = generateBasicPayload(detailsObj, productKey, productId, productName, planCode)

                                            console.log(basicDetailsObj);

                                            let encryptBasicDetailsObj = aes.encrypt(secretKey, JSON.stringify(basicDetailsObj));

                                            location.href = redirectionLink + (redirectionLink.includes("?") ? "&" : "?") + "details=" + encryptBasicDetailsObj;
                                        }).catch(function (error) {
                                            console.error(error);
                                        })
                                    }).catch(function (error) {
                                        console.error(error);
                                    })
                                }
                            } else {
                                elememt.parentElement.previousElementSibling.querySelectorAll(".tab-content .chosenBtn.active").forEach(function (inputEle) {
                                    let redirectionLink = inputEle.getAttribute("data-redirect");
                                    if (redirectionLink != "" && redirectionLink !== undefined && redirectionLink != null && redirectionLink != "null") {
                                        callTokenLead().then(function (access_token) {
                                            planCreatedAnalytics(e, res.Message.split(" ").pop(), redirectionLink);
                                            closeallpopup();
                                            let popupParentEle = elememt.parentElement.parentElement;
                                            callGoalsHome(access_token, res, popupParentEle).then(function (res) {
                                                console.log(res);

                                                let detailsObj = aes.decrypt(secretKey, res.response);
                                                detailsObj = JSON.parse(detailsObj);

                                                let basicDetailsObj = {};

                                                let productKey = popupParentEle.parentElement.parentElement.dataset.productkey;
                                                let productId = popupParentEle.querySelector('input[name=productId]').value;
                                                let productName = popupParentEle.querySelector('input[name=productName]').value;
                                                let planCode = popupParentEle.querySelector('input[name=planCode]').value;

                                                basicDetailsObj = generateBasicPayload(detailsObj, productKey, productId, productName, planCode)

                                                console.log(basicDetailsObj);

                                                let encryptBasicDetailsObj = aes.encrypt(secretKey, JSON.stringify(basicDetailsObj));

                                                location.href = redirectionLink + (redirectionLink.includes("?") ? "&" : "?") + "details=" + encryptBasicDetailsObj;
                                            }).catch(function (error) {
                                                console.error(error);
                                            })
                                        }).catch(function (error) {
                                            console.error(error);
                                        })
                                        // if (inputEle.getAttribute('data-productkeyyes') == "radiance" || inputEle.getAttribute('data-productkeyno') == "radiance") {
                                        // } else {
                                        //     planCreatedAnalytics(e, res.Message.split(" ").pop(), redirectionLink);
                                        //     closeallpopup();
                                        //     location.href = redirectionLink;
                                        // }
                                    }
                                })
                            }
                        }).catch(function (error) {
                            console.log(error);
                        })

                    }).catch(function (error) {
                        console.error(error);
                    })
                }
            } else {
                if (input.length > 0) {

                    input.forEach(function (inputEle) {
                        if (inputEle && inputEle.type == 'text') {
                            var inputName = inputEle.name;
                            var inputValue = inputEle.value;

                            // Check if the input has a value
                            if (inputValue.trim() !== "") {
                                // Store the input value in the object with its key name
                                cookieObj[inputName] = inputValue;
                            }
                        } else if (inputEle && inputEle.type == 'radio') {
                            var inputName = inputEle.name;
                            var inputValue = inputEle.parentElement.textContent.trim();

                            // Check if the input has a value
                            if (inputValue.trim() !== "") {
                                // Store the input value in the object with its key name
                                cookieObj[inputName] = inputValue;
                            }
                        }
                    })

                } else {
                    if ($('.tab.custom-tab:visible').hasClass('active')) {
                        var inputName = 'gender';
                        var inputValue = $('.tab.custom-tab.active:visible').find('.gender-text').text().trim();

                        // Check if the input has a value
                        if (inputValue.trim() !== "") {
                            // Store the input value in the object with its key name
                            cookieObj[inputName] = inputValue;
                        }
                    }
                    else if ($('.tab-content .chosenBtn:visible').hasClass('active')) {
                        var inputName = 'invest in a market linked plan?';
                        var inputValue = $('.tab-content .chosenBtn.active:visible').text().trim();

                        // Check if the input has a value
                        if (inputValue.trim() !== "") {
                            // Store the input value in the object with its key name
                            cookieObj[inputName] = inputValue;
                        }
                    } else if ($('.tab-content .gender-tab:visible').hasClass('active')) {
                        var inputName = 'gender';
                        if ($('.tab-content .gender-tab.active:visible')[0].parentElement.parentElement.parentElement.parentElement.parentElement.querySelector(".child-plan-heading").hasAttribute("data-label") != true) {
                            var inputValue = $('.tab-content .gender-tab.active:visible').text().trim();

                            // Check if the input has a value
                            if (inputValue.trim() !== "") {
                                // Store the input value in the object with its key name
                                cookieObj[inputName] = inputValue;
                            }
                        }
                    }

                }
                if (popups[currentPopupIndex].parentElement.querySelector(".popup7").style.display == "block") {

                    let objString = JSON.stringify(cookieObj);
                    if (localStorage.hasOwnProperty('cookieObj')) {
                        localStorage.removeItem('cookieObj')
                    }
                    localStorage.setItem('cookieObj', objString);
                    cookieObj = {};
                    document.cookie = "*.indiafirst.com=" + encodeURIComponent(objString) + "; domain=*." +
                        location.hostname.split('.').reverse()[1] + "." +
                        location.hostname.split('.').reverse()[0] + "; path=/"

                    callTokenization().then(function (access_token) {
                        callGetLeadCreationApi(access_token).then(function (res) {
                            // var res = JSON.parse(aes.decrypt(secretKey,res.response));
                            console.log(res);
                            // if (localStorage.hasOwnProperty('cookieObj')) {
                            //     localStorage.removeItem('cookieObj')
                            // }
                            var elememt = "";
                            if (e.currentTarget != null) {
                                elememt = e.currentTarget;
                            } else {
                                elememt = e.target;
                            }
                            // closeallpopup();
                            if (elememt.hasAttribute("data-sucess-redirect") && elememt.getAttribute("data-sucess-redirect") != "null" && elememt.getAttribute("data-sucess-redirect") != "") {
                                let redirectionLink = elememt.getAttribute("data-sucess-redirect");
                                planCreatedAnalytics(e, res.Message.split(" ").pop(), redirectionLink);
                                if (redirectionLink != "" && redirectionLink !== undefined && redirectionLink != null && redirectionLink != "null") {
                                    callTokenLead().then(function (access_token) {
                                        closeallpopup();
                                        let popupParentEle = elememt.parentElement.parentElement;
                                        callGoalsHome(access_token, res, popupParentEle).then(function (res) {
                                            console.log(res);

                                            let detailsObj = aes.decrypt(secretKey, res.response);
                                            detailsObj = JSON.parse(detailsObj);

                                            let basicDetailsObj = {};

                                            let productKey = popupParentEle.parentElement.parentElement.dataset.productkey;
                                            let productId = popupParentEle.querySelector('input[name=productId]').value;
                                            let productName = popupParentEle.querySelector('input[name=productName]').value;
                                            let planCode = popupParentEle.querySelector('input[name=planCode]').value;

                                            basicDetailsObj = generateBasicPayload(detailsObj, productKey, productId, productName, planCode)

                                            console.log(basicDetailsObj);

                                            let encryptBasicDetailsObj = aes.encrypt(secretKey, JSON.stringify(basicDetailsObj));

                                            location.href = redirectionLink + (redirectionLink.includes("?") ? "&" : "?") + "details=" + encryptBasicDetailsObj;
                                        }).catch(function (error) {
                                            console.error(error);
                                        })
                                    }).catch(function (error) {
                                        console.error(error);
                                    })
                                }
                            } else {
                                elememt.parentElement.previousElementSibling.querySelectorAll(".tab-content .chosenBtn.active").forEach(function (inputEle) {
                                    let redirectionLink = inputEle.getAttribute("data-redirect");
                                    if (redirectionLink != "" && redirectionLink !== undefined && redirectionLink != null && redirectionLink != "null") {
                                        callTokenLead().then(function (access_token) {
                                            planCreatedAnalytics(e, res.Message.split(" ").pop(), redirectionLink);
                                            closeallpopup();
                                            let popupParentEle = elememt.parentElement.parentElement;
                                            callGoalsHome(access_token, res, popupParentEle).then(function (res) {
                                                console.log(res);

                                                let detailsObj = aes.decrypt(secretKey, res.response);
                                                detailsObj = JSON.parse(detailsObj);

                                                let basicDetailsObj = {};

                                                let productKey = popupParentEle.parentElement.parentElement.dataset.productkey;
                                                let productId = popupParentEle.querySelector('input[name=productId]').value;
                                                let productName = popupParentEle.querySelector('input[name=productName]').value;
                                                let planCode = popupParentEle.querySelector('input[name=planCode]').value;

                                                basicDetailsObj = generateBasicPayload(detailsObj, productKey, productId, productName, planCode)

                                                console.log(basicDetailsObj);

                                                let encryptBasicDetailsObj = aes.encrypt(secretKey, JSON.stringify(basicDetailsObj));

                                                location.href = redirectionLink + (redirectionLink.includes("?") ? "&" : "?") + "details=" + encryptBasicDetailsObj;
                                            }).catch(function (error) {
                                                console.error(error);
                                            })
                                        }).catch(function (error) {
                                            console.error(error);
                                        })
                                        // if (inputEle.getAttribute('data-productkeyyes') == "radiance" || inputEle.getAttribute('data-productkeyno') == "radiance") {
                                        // } else {
                                        //     planCreatedAnalytics(e, res.Message.split(" ").pop(), redirectionLink);
                                        //     closeallpopup();
                                        //     location.href = redirectionLink;
                                        // }
                                    }
                                })
                            }
                        }).catch(function (error) {
                            console.log(error);
                        })

                    }).catch(function (error) {
                        console.error(error);
                    })
                }

                currentPopupIndex++;
                showPopup(currentPopupIndex);
            }
            // planContinueAnalytics(e);
        }
        else {

            var input = popups[currentPopupIndex].querySelectorAll('input');

            input.forEach(function (inputEle) {
                if (inputEle && inputEle.type == 'text') {
                    var inputName = inputEle.name;
                    var inputValue = inputEle.value;

                    // Check if the input has a value
                    if (inputValue.trim() !== "") {
                        // Store the input value in the object with its key name
                        cookieObj[inputName] = inputValue;
                    }
                }
            })

            if ($('.tab-content .chosenBtn:visible').hasClass('active')) {
                var inputName = 'invest';
                var inputValue = $('.tab-content .chosenBtn.active:visible').text().trim();

                // Check if the input has a value
                if (inputValue.trim() !== "") {
                    // Store the input value in the object with its key name
                    cookieObj[inputName] = inputValue;
                }
            }

            if ($('.tab-content .gender-tab:visible').hasClass('active')) {
                var inputName = 'gender';
                var inputValue = $('.tab-content .gender-tab.active:visible').text().trim();

                // Check if the input has a value
                if (inputValue.trim() !== "") {
                    // Store the input value in the object with its key name
                    cookieObj[inputName] = inputValue;
                }
            }

            let objString = JSON.stringify(cookieObj);
            if (localStorage.hasOwnProperty('cookieObj')) {
                localStorage.removeItem('cookieObj')
            }
            localStorage.setItem('cookieObj', objString);
            cookieObj = {};
            document.cookie = "*.indiafirst.com=" + encodeURIComponent(objString) + "; domain=*." +
                location.hostname.split('.').reverse()[1] + "." +
                location.hostname.split('.').reverse()[0] + "; path=/"

            callTokenization().then(function (access_token) {

                callGetLeadCreationApi(access_token).then(function (res) {
                    // var res = JSON.parse(aes.decrypt(secretKey,res.response));
                    console.log(res);
                    // cookieObj = {};
                    // if (localStorage.hasOwnProperty('cookieObj')) {
                    //     localStorage.removeItem('cookieObj')
                    // }
                    var elememt = "";
                    if (e.currentTarget != null) {
                        elememt = e.currentTarget;
                    } else {
                        elememt = e.target;
                    }

                    if (elememt.hasAttribute("data-sucess-redirect") && elememt.getAttribute("data-sucess-redirect") != "null" && elememt.getAttribute("data-sucess-redirect") != "") {
                        console.log(res);
                        planCreatedAnalytics(e, res.Message.split(" ").pop(), elememt.getAttribute("data-sucess-redirect"));
                        closeallpopup();
                        let redirectionLink = elememt.getAttribute("data-sucess-redirect");
                        if (redirectionLink != "" && redirectionLink !== undefined && redirectionLink != null && redirectionLink != "null") {
                            callTokenLead().then(function (access_token) {
                                planCreatedAnalytics(e, res.Message.split(" ").pop(), redirectionLink);
                                closeallpopup();
                                let popupParentEle = elememt.parentElement.parentElement;
                                callGoalsHome(access_token, res, popupParentEle).then(function (res) {
                                    console.log(res);

                                    let detailsObj = aes.decrypt(secretKey, res.response);
                                    detailsObj = JSON.parse(detailsObj);

                                    let basicDetailsObj = {};

                                    let productKey = popupParentEle.parentElement.parentElement.dataset.productkey;
                                    let productId = popupParentEle.querySelector('input[name=productId]').value;
                                    let productName = popupParentEle.querySelector('input[name=productName]').value;
                                    let planCode = popupParentEle.querySelector('input[name=planCode]').value;

                                    basicDetailsObj = generateBasicPayload(detailsObj, productKey, productId, productName, planCode)

                                    console.log(basicDetailsObj);

                                    let encryptBasicDetailsObj = aes.encrypt(secretKey, JSON.stringify(basicDetailsObj));

                                    location.href = redirectionLink + (redirectionLink.includes("?") ? "&" : "?") + "details=" + encryptBasicDetailsObj;
                                }).catch(function (error) {
                                    console.error(error);
                                })
                            }).catch(function (error) {
                                console.error(error);
                            })
                        }
                    } else {
                        elememt.parentElement.previousElementSibling.querySelectorAll(".tab-content .chosenBtn.active").forEach(function (inputEle) {
                            let redirectionLink = inputEle.getAttribute("data-redirect");
                            let PolicyHolderAge = calculateAge(inputEle.closest(".chid-plan-section").querySelector('input[name="yourBDay"]').value);
                            if ($("[data-productkey]:visible").data("productkey") == "second-income" && PolicyHolderAge <= 45) {
                                redirectionLink = inputEle.nextElementSibling.getAttribute("data-redirect");
                            }
                            if (redirectionLink != "" && redirectionLink !== undefined && redirectionLink != null && redirectionLink != "null") {
                                callTokenLead().then(function (access_token) {
                                    planCreatedAnalytics(e, res.Message.split(" ").pop(), redirectionLink);
                                    closeallpopup();
                                    let popupParentEle = elememt.parentElement.parentElement;
                                    callGoalsHome(access_token, res, popupParentEle).then(function (res) {
                                        console.log(res);

                                        let detailsObj = aes.decrypt(secretKey, res.response);
                                        detailsObj = JSON.parse(detailsObj);

                                        let basicDetailsObj = {};

                                        let productKey = popupParentEle.parentElement.parentElement.dataset.productkey;
                                        let productId = popupParentEle.querySelector('input[name=productId]').value;
                                        let productName = popupParentEle.querySelector('input[name=productName]').value;
                                        let planCode = popupParentEle.querySelector('input[name=planCode]').value;

                                        basicDetailsObj = generateBasicPayload(detailsObj, productKey, productId, productName, planCode)

                                        console.log(basicDetailsObj);

                                        let encryptBasicDetailsObj = aes.encrypt(secretKey, JSON.stringify(basicDetailsObj));

                                        location.href = redirectionLink + (redirectionLink.includes("?") ? "&" : "?") + "details=" + encryptBasicDetailsObj;
                                    }).catch(function (error) {
                                        console.error(error);
                                    })
                                }).catch(function (error) {
                                    console.error(error);
                                })
                            }
                        })
                    }
                }).catch(function (error) {
                    console.log(error);
                })

            }).catch(function (error) {
                console.error(error);
            })

        }
    }

    function previousPopup() {
        if (currentPopupIndex > 0) {
            if (popups[currentPopupIndex].querySelector(".child-plan-heading") != null && popups[currentPopupIndex].querySelector(".child-plan-heading").hasAttribute("data-label"))
                if (cookieObj.hasOwnProperty("comments_" + popups[currentPopupIndex].querySelector(".child-plan-heading").getAttribute("data-label").replaceAll(" ", "_").toLowerCase())) {
                    delete (cookieObj[("comments_" + popups[currentPopupIndex].querySelector(".child-plan-heading").getAttribute("data-label").replaceAll(" ", "_").toLowerCase())])
                }
            if (popups[currentPopupIndex].classList.contains("closestblock")) {
                if (popups[currentPopupIndex].parentElement.querySelector(".closestrelated").hasAttribute("data-id")) {

                    if (popups[currentPopupIndex].parentElement.querySelector(".closestrelated").style.display == "block") {

                        popups[currentPopupIndex].parentElement.querySelector(".closestrelated").style.display = "none";
                        popups[currentPopupIndex].style.display = "block";
                        popups[currentPopupIndex].classList.remove("closestblock");
                        popups[currentPopupIndex].parentElement.querySelectorAll(".closestrelated").forEach(function (blocks) {
                            if (blocks.hasAttribute("data-id")) {
                                if (blocks.classList.contains("closestrelated")) {
                                    blocks.classList.remove('closestrelated')
                                }
                            }
                            if (blocks.classList.contains("closestblock")) {
                                blocks.classList.remove('closestblock')
                            }
                        })
                        popups[currentPopupIndex].parentElement.querySelectorAll(".closestblock").forEach(function (blocks) {
                            if (blocks.hasAttribute("data-id")) {
                                if (blocks.classList.contains("closestblock")) {
                                    blocks.classList.remove('closestblock')
                                }
                            }
                        })
                    } else {
                        popups[currentPopupIndex].parentElement.querySelector(".closestrelated").style.display = "block";
                        // popups[currentPopupIndex].style.display = "none";

                        let nextSibling = popups[currentPopupIndex].parentElement.querySelector(".closestrelated");
                        while (nextSibling !== null) {
                            if (!nextSibling.hasAttribute("data-id")) {
                                nextSibling.style.display = "none";
                                break;
                            }

                            // Move to the next sibling
                            nextSibling = nextSibling.nextElementSibling;
                        }
                        if (popups[currentPopupIndex].querySelector("input[type='radio']:checked").hasAttribute("data-relatedquestion")) {
                            if (popups[currentPopupIndex].classList.contains("closestblock")) {
                                popups[currentPopupIndex].classList.remove("closestblock");
                            }
                        }
                        currentPopupIndex--;

                    }
                }
            }
            else {
                if (popups[currentPopupIndex].nextElementSibling.classList.contains("closestblock")) {
                    if (popups[currentPopupIndex].querySelector("input[type='radio']:checked").hasAttribute("data-relatedquestion")) {

                        if (popups[currentPopupIndex].querySelector("input[type='radio']:checked").getAttribute("data-relatedquestion") == "lastpopup") {
                            if (popups[currentPopupIndex].style.display == "block") {
                                popups[currentPopupIndex].style.display = "none";
                                popups[currentPopupIndex].previousElementSibling.style.display = "block";
                                currentPopupIndex--;
                            } else {
                                popups[currentPopupIndex].style.display = "block";
                                popups[currentPopupIndex].parentElement.querySelector(".popup7").classList.remove("lastquestiondecision");
                                popups[currentPopupIndex].parentElement.querySelector(".popup7").style.display = "none";
                            }
                        } else {
                            popups[currentPopupIndex].style.display = "none";
                            popups[currentPopupIndex].previousElementSibling.style.display = "block";
                            currentPopupIndex--;
                        }
                    } else {
                        popups[currentPopupIndex].classList.remove("closestblock");
                        popups[currentPopupIndex].style.display = "block";
                        if (popups[currentPopupIndex].parentElement.querySelector(".closestrelated").style.display == "block") {
                            popups[currentPopupIndex].parentElement.querySelector(".closestrelated").style.display = "none";
                        }
                        currentPopupIndex--;
                    }


                } else if (popups[currentPopupIndex].nextElementSibling.querySelector("input[type='radio']:checked")) {
                    if (popups[currentPopupIndex].parentElement.querySelector(".popup7").classList.contains("lastquestiondecision")) {
                        popups[currentPopupIndex].parentElement.querySelector(".popup7").classList.remove("lastquestiondecision");
                        popups[currentPopupIndex].parentElement.querySelector(".terminaldecison").style.display = "block";
                        popups[currentPopupIndex].parentElement.querySelector(".popup7").style.display = "none";
                        // currentPopupIndex--;
                    } else {
                        if (popups[currentPopupIndex].nextElementSibling.querySelector("input[type='radio']:checked").hasAttribute("data-relatedquestion")) {
                            if (popups[currentPopupIndex].nextElementSibling.classList.contains("closestblock")) {

                                if (popups[currentPopupIndex].parentElement.querySelector(".popup7").classList.contains("lastquestiondecision")) {
                                    popups[currentPopupIndex].parentElement.querySelector(".popup7").classList.remove("lastquestiondecision");
                                    popups[currentPopupIndex].parentElement.querySelector(".terminaldecison").style.display = "block";
                                    popups[currentPopupIndex].parentElement.querySelector(".popup7").style.display = "none";
                                } else {
                                    popups[currentPopupIndex].nextElementSibling.style.display = "none";
                                    popups[currentPopupIndex].style.display = "block";
                                }
                            } else {
                                popups[currentPopupIndex].style.display = "none";
                                popups[currentPopupIndex].previousElementSibling.style.display = "block";
                                if (popups[currentPopupIndex].parentElement.querySelector(".terminaldecison") != null) {
                                    if (popups[currentPopupIndex].parentElement.querySelector(".terminaldecison").style.display == "block") { popups[currentPopupIndex].parentElement.querySelector(".terminaldecison").style.display = "none"; }
                                }

                            }
                            currentPopupIndex--;
                        } else {
                            if (popups[currentPopupIndex].parentElement.querySelector(".popup7").classList.contains("lastquestiondecision")) {
                                popups[currentPopupIndex].parentElement.querySelector(".popup7").classList.remove("lastquestiondecision");
                                popups[currentPopupIndex].parentElement.querySelector(".terminaldecison").style.display = "block";
                                popups[currentPopupIndex].parentElement.querySelector(".popup7").style.display = "none";
                                currentPopupIndex--;
                            } else {
                                if (popups[currentPopupIndex].querySelector("input[type='radio']:checked") != null) {
                                    if (popups[currentPopupIndex].querySelector("input[type='radio']:checked").getAttribute("data-relatedquestion") == "lastpopup") {
                                        if (popups[currentPopupIndex].style.display == "block") {
                                            popups[currentPopupIndex].style.display = "none";
                                            popups[currentPopupIndex].previousElementSibling.style.display = "block";
                                        }

                                    } else {
                                        currentPopupIndex--;
                                        showPopup(currentPopupIndex);
                                    }
                                } else {
                                    currentPopupIndex--;
                                    showPopup(currentPopupIndex);
                                }

                            }

                        }
                    }
                }
                else {
                    if (popups[currentPopupIndex].parentElement.querySelector(".popup7").classList.contains("lastquestiondecision")) {
                        popups[currentPopupIndex].parentElement.querySelector(".popup7").classList.remove("lastquestiondecision");
                        popups[currentPopupIndex].parentElement.querySelector(".terminaldecison").style.display = "block";
                        popups[currentPopupIndex].parentElement.querySelector(".popup7").style.display = "none";
                        currentPopupIndex--;
                    } else {
                        currentPopupIndex--;
                        showPopup(currentPopupIndex);
                    }
                }

            }
            if (popups[currentPopupIndex].parentElement.querySelector("#previousBtn").classList.contains("dsp-none")) {
                popups[currentPopupIndex].parentElement.querySelector("#previousBtn").classList.add("dsp-block")
            }
        }
        if (currentPopupIndex == 0) {
            popups[currentPopupIndex].parentElement.querySelector("#previousBtn").classList.add("dsp-none")
        }
    }

    function generateBasicPayload(detailsObj, productKey, productId, productName, planCode) {

        let basicDetailsObj = {};

        if (productKey == "RSIP") {
            basicDetailsObj.basicDetails.policyHolder.disclamer2 = true
        }
        if (productKey == "GPP") {
            basicDetailsObj.basicDetails.policyHolder.disclamer2 = true
            basicDetailsObj.basicDetails.policyHolder.isWithOutDetail = false
        }

        return basicDetailsObj = {
            "analyticsId": "analyticsId",
            "channelName": "channelName",
            "channelId": "channelId",
            "leadId": detailsObj.basicDetails.policyHolder.leadId,
            "mobileNumber": detailsObj.basicDetails.policyHolder.mobileNumber,
            "emailId": detailsObj.basicDetails.policyHolder.emailId,
            "productId": productId,
            "productName": productName,
            "planCode": planCode,
            "dateOfBirth": detailsObj.basicDetails.policyHolder.dateOfBirth ? convertDateFormat(detailsObj.basicDetails.policyHolder.dateOfBirth) : detailsObj.basicDetails.policyHolder.dateOfBirth,
            "userStage": "basic_info",
            "nvestId": "nvestId",
            "applicationNumber": detailsObj.applicationNo,
            "branchCode": "",
            "basicDetails": {
                "policyHolder": {
                    "fullName": detailsObj.basicDetails.policyHolder.fullName,
                    "countryCode": detailsObj.basicDetails.policyHolder.countryCode,
                    "mobileNumber": detailsObj.basicDetails.policyHolder.mobileNumber,
                    "dateOfBirth": detailsObj.basicDetails.policyHolder.dateOfBirth ? convertDateFormat(detailsObj.basicDetails.policyHolder.dateOfBirth) : detailsObj.basicDetails.policyHolder.dateOfBirth,
                    "emailId": detailsObj.basicDetails.policyHolder.emailId,
                    "gender": detailsObj.basicDetails.policyHolder.gender,
                    "buyFor": detailsObj.basicDetails.policyHolder.buyFor,
                    "disclamer1": true,
                    "isSmoker": detailsObj.basicDetails.policyHolder.isSmoker,
                    "proposalType": "Individual",
                    "leadId": detailsObj.basicDetails.policyHolder.leadId,
                    "firstname": detailsObj.basicDetails.policyHolder.firstname,
                    "lastname": detailsObj.basicDetails.policyHolder.lastname,
                    "middlename": detailsObj.basicDetails.policyHolder.middlename,
                    "lead_source": "Website Buy Online",
                    "utm_content": "",
                    "utm_source": "",
                    "utm_campaign": "",
                    "dateofPolicyStart": new Date().toISOString(),
                    "whatsappDisclaimer": false,
                    "pincode": detailsObj?.basicDetails?.policyHolder?.pincode,
                    "City": detailsObj?.basicDetails?.policyHolder?.City,
                    "occupation": detailsObj?.basicDetails?.policyHolder?.occupation,
                    "educationType": detailsObj?.basicDetails?.policyHolder?.educationType,
                    "annualIncome": detailsObj?.basicDetails?.policyHolder?.annualIncome,
                    "smoking": detailsObj?.basicDetails?.policyHolder?.smoking ? detailsObj?.basicDetails?.policyHolder?.smoking.includes('Yes') ? "Y" : "N" : "",
                    "residentialstatus": detailsObj?.basicDetails?.policyHolder?.residentialstatus
                },
                "insuredPerson": {}
            }
        }
    }

    const continueBtn = section.querySelector("#continueBtn");
    const previousBtn = section.querySelector("#previousBtn");

    if (continueBtn && previousBtn) {
        continueBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            e.preventDefault();
            if (document.querySelector(".iflloader-section") != "" && document.querySelector(".iflloader-section") != null) {
                document.querySelector(".iflloader-section").style.display =
                    "block";
            }
            var form = $('.child-plan-form:visible');
            var formValidation = isFormValid(form);

            if (form.find('input').hasClass('error-active')) {
                formValidation = false
            }

            dropdownValidation();

            $('.dropdown_container.goals:visible').each(function () {
                console.log(this.classList.contains('error-active'))
                if (this.classList.contains('error-active')) {
                    formValidation = false;
                }
            });

            if (formValidation) {

                if ($('.child-plan-form:visible').closest(".chid-plan-section")[0].querySelector('#previousBtn').classList.contains("dsp-none")) {
                    $('.child-plan-form:visible').closest(".chid-plan-section")[0].querySelector('#previousBtn').classList.remove("dsp-none")
                    $('.child-plan-form:visible').closest(".chid-plan-section")[0].querySelector('#previousBtn').classList.add("dsp-block")
                }

                var input = form[0].querySelectorAll('input');

                input.forEach(function (inputEle) {
                    if (inputEle && inputEle.type == 'text') {
                        var inputName = inputEle.name;
                        var inputValue = inputEle.value;

                        // Check if the input has a value
                        if (inputValue.trim() !== "") {
                            // Store the input value in the object with its key name
                            cookieObj[inputName] = inputValue;
                        }
                    }
                })
                if (form[0].querySelector(".tab-content .gender-tab.active") != null) {
                    var inputName = 'gender';
                    var inputValue = form[0].querySelector(".tab-content .gender-tab.active").textContent.replaceAll("\n", "").trim();

                    // Check if the input has a value
                    if (inputValue.trim() !== "") {
                        // Store the input value in the object with its key name
                        cookieObj[inputName] = inputValue;
                    }
                }
                cookieObj['utm_medium'] = form[0].parentElement.parentElement.parentElement.querySelector(".child-plan-tittle").innerText;
                if (form[0].parentElement.querySelector(".child-plan-heading").getAttribute("data-label") != null) {
                    let radioval;
                    if (form[0].querySelectorAll(".radio-btn").length > 0) {
                        form[0].querySelectorAll(".radio-btn").forEach(function (radio) {
                            if (radio.checked == true) {
                                radioval = radio.parentElement.innerText;
                            }
                        })
                        if (form[0].querySelector(".child-plan-input") != null) {
                            radioval += "/" + form[0].querySelector(".child-plan-input").value;
                        }
                        cookieObj['comments_' + form[0].parentElement.querySelector(".child-plan-heading").getAttribute("data-label").toLowerCase().replaceAll(" ", "_")] = form[0].parentElement.querySelector(".child-plan-heading").getAttribute("data-label") + " " + radioval;
                    } else if (form[0].querySelectorAll(".gender-tab").length > 0) {
                        cookieObj['comments_' + form[0].parentElement.querySelector(".child-plan-heading").getAttribute("data-label").toLowerCase().replaceAll(" ", "_")] = form[0].parentElement.querySelector(".child-plan-heading").getAttribute("data-label") + " " + form[0].querySelector(".gender-tab.active").innerText;
                    } else {
                        cookieObj['comments_' + form[0].parentElement.querySelector(".child-plan-heading").getAttribute("data-label").toLowerCase().replaceAll(" ", "_")] = form[0].parentElement.querySelector(".child-plan-heading").getAttribute("data-label") + " " + form[0].querySelector(".child-plan-input").value;
                    }
                }
                if (form[0].parentElement.querySelectorAll(".tab-tittle").length > 0) {
                    form[0].parentElement.querySelectorAll(".tab-tittle").forEach(function (tab) {
                        if (tab.hasAttribute("data-label")) {
                            cookieObj['comments_' + tab.getAttribute("data-label").toLowerCase().replaceAll(" ", "_")] = tab.getAttribute("data-label") + " " + tab.nextElementSibling.querySelector(".active").innerText;
                        }
                    })
                }

                if (form[0].parentElement.querySelectorAll("input").length > 0) {
                    form[0].parentElement.querySelectorAll("input").forEach(function (tab) {
                        if (tab.hasAttribute("data-child")) {
                            cookieObj['comments_' + tab.getAttribute("data-child").toLowerCase().replaceAll(" ", "_")] = tab.getAttribute("data-child") + " " + tab.value;
                        }
                    })
                }
                if (form[0].parentElement.querySelectorAll(".tab-tittle").length > 0) {
                    form[0].parentElement.querySelectorAll(".tab-tittle").forEach(function (tab) {
                        if (tab.hasAttribute("data-label")) {
                            cookieObj['comments_' + tab.getAttribute("data-label").toLowerCase().replaceAll(" ", "_")] = tab.getAttribute("data-label") + " " + tab.nextElementSibling.querySelector(".active").innerText;
                        }
                    })
                }
                if (form[0].querySelectorAll('.child-plan-form-wrapper .dropdown_container').length > 0) {
                    let dropdownEle = form[0].querySelectorAll('.child-plan-form-wrapper .dropdown_container ul')
                    dropdownEle.forEach((function (dropEle, index) {
                        cookieObj[form[0].querySelectorAll('.child-plan-form-wrapper .drop-wrap')[index].previousElementSibling.textContent.toLowerCase()] = dropEle.querySelector('li.active').getAttribute('data-value')
                    }))
                }
                // planContinueAnalytics(e);
                nextPopup(e);
                $('span.name').text(cookieObj.childsName ? cookieObj.childsName : cookieObj.yourName);
                document.querySelectorAll(".namelabel").forEach((popup) => {
                    var childsname = popup.innerHTML;
                    if (childsname.includes("&lt;&lt;child&gt;&gt;")) {
                        childsname = childsname.replace("&lt;&lt;child&gt;&gt;", (cookieObj.childsName ? cookieObj.childsName : cookieObj.yourName));
                        previousLabelName = cookieObj.childsName ? cookieObj.childsName : cookieObj.yourName;
                    }
                    else {
                        childsname = childsname.replace(previousLabelName, (cookieObj.childsName ? cookieObj.childsName : cookieObj.yourName))
                    }
                    popup.innerHTML = childsname;
                })
                document.querySelectorAll(".child-plan-heading").forEach((popup) => {
                    var childsname = popup.innerHTML;
                    if (childsname.includes('&lt;&lt;child&gt;&gt;')) {
                        childsname = childsname.replace("&lt;&lt;child&gt;&gt;", (cookieObj.childsName ? cookieObj.childsName : cookieObj.yourName));
                        previousLabelName = cookieObj.childsName ? cookieObj.childsName : cookieObj.yourName;
                    }
                    else {
                        childsname = childsname.replace(previousLabelName, (cookieObj.childsName ? cookieObj.childsName : cookieObj.yourName));
                    }
                    popup.innerHTML = childsname;
                })
            }
        });

        previousBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            planPrevAnalytics(e);
            previousPopup();
        });
    }
});

// Function to handle gender section tab clicks
function handleGenderTabClicks() {
    function handleTabClicks(selector) {
        const tabs = document.querySelectorAll(selector);
        if (tabs.length > 0) {
            tabs.forEach((tab) => {
                tab.addEventListener("click", () => {
                    tabs.forEach((t) => {
                        t.classList.remove("active");
                        t.querySelector(".img-white").style.display = "none";
                        t.querySelector(".img-gray").style.display = "inline";
                    });
                    tab.classList.add("active");
                    tab.querySelector(".img-white").style.display = "inline";
                    tab.querySelector(".img-gray").style.display = "none";
                });
            });
        }
    }

    handleTabClicks(".option1 .tab");
    handleTabClicks(".option2 .tab");
}

// Function to handle yes-no tab section
function handleYesNoTabSection() {
    // Function to handle tab click event
    function handleChosenBtnClick(chosenBtnId, event) {

        const chosenBtns = event.currentTarget.parentElement.querySelectorAll(".chosenBtn");
        if (chosenBtns.length > 0) {
            chosenBtns.forEach((btn) => {
                if (btn.id === chosenBtnId) {
                    btn.classList.add("active");
                } else {
                    btn.classList.remove("active");
                }
            });
        }
    }

    // Add event listeners to chosen buttons
    const chosenBtns = document.querySelectorAll(".chosenBtn");

    chosenBtns.forEach((btn) => {
        btn.addEventListener("click", (e) => handleChosenBtnClick(btn.id, e));
    });
}

// Initialize functions on DOMContentLoaded
document.addEventListener("DOMContentLoaded", () => {

    handleInputCloseButtons();
    handleGenderTabClicks();
    handleYesNoTabSection();
    dobCalenderInitialization();
    document.querySelectorAll('.child-plan-input[data-validation="onlynumeric"]').forEach((amountin) => {

        amountin.addEventListener('input', function (event) {
            if (event.currentTarget != null) {
                formatAndValidateAmountInput(event.currentTarget);
            }

        })
    });

    document.querySelectorAll('.child-plan-input[data-validation="annualIncomeValidation"]').forEach((amountin) => {

        amountin.addEventListener('input', function (event) {
            if (event.currentTarget != null) {
                formatAndValidateAmountInput(event.currentTarget);
            }

        })
    });

    $('.child-plan-form-wrrp').each(function () {
        $(this).find('.child-plan-form-wrapper input[type="radio"]').eq(0).prop('checked', true);
    })

    $('.gender-tab').each(function () {
        if ($(this).attr('id') == 'maleCustomTab') {
            $(this).addClass('active');
        }
    })

    const teasers = document.querySelectorAll(
        ".banner-cards .cmp-container .teaser.banner-cards__item"
    );
    const popups = document.querySelectorAll(".child-plan-calculator");

    teasers.forEach((teaser, index) => {
        teaser.addEventListener("click", function (ele) {
            ele.preventDefault();
            bannerCardAnalytics(ele);
            document.body.style.overflow = "hidden";
            // Hide all popups
            popups.forEach((popup) => {
                popup.style.display = "none";
            });
            // Display the corresponding popup based on index
            if (popups[index]) {
                popups[index].querySelectorAll('.child-plan-step')[0].style.display = 'block';
                popups[index].querySelector('form').reset();

                popups[index].style.display = "block";
                popups[index].querySelector('#previousBtn').classList.add('dsp-none');

                document.querySelector('body').style.overflow = 'hidden';
            }
        });
    });

    Array.from($('.dropdown_container.goals li')).forEach(function (eleLi) {
        $(eleLi).on('click', function (event) {
            $('body').css('overflow', 'hidden')
            let curTarget = event.target.closest('li');
            if ($(curTarget).attr('data-value').toLowerCase() == 'select') {
                $(curTarget).parents('.dropdown_container.goals').next().addClass('dsp-block');
                $(curTarget).parents('.dropdown_container.goals').next().text('This field is required');
                $(curTarget).parents('.dropdown_container.goals').addClass('error-active');
            } else {
                $(curTarget).parents('.dropdown_container.goals').next().addClass('dsp-none');
                $(curTarget).parents('.dropdown_container.goals').next().text('');
                $(curTarget).parents('.dropdown_container.goals').removeClass('error-active');
            }
        })
    })

    resetclose();

});

/* DOB calender Initialization */
function dobCalenderInitialization() {
    const currentDate = new Date();
    const inputField = document.querySelectorAll("#cal-inp-child");
    if (inputField.length > 0) {
        inputField.forEach(function (inputField) {
            if (!inputField.datePicker) {
                inputField.datePicker = datePicker;
                var datePicker = airDatePickerFn(inputField);
                inputField.datePicker = datePicker;

                // Event listener for input changes
                inputField.addEventListener('input', function (event) {
                    var inputValue = inputField.value;
                    var inputValue = inputField.value;

                    // Remove any characters that are not digits or slash (/)
                    var sanitizedValue = inputValue.replace(/[^\d\/]/g, '');
                    // Update the input field value with the sanitized value
                    inputField.value = sanitizedValue;
                    // Check if the input matches the format "dd/mm/yyyy" with slashes
                    if (/^\d{2}\/\d{2}\/\d{4}$/.test(inputValue)) {
                        var dateParts = inputValue.split('/');
                        var selectedDate = new Date(dateParts[2], dateParts[1] - 1, dateParts[0]);

                        // Check if the entered date is valid
                        if (!isNaN(selectedDate.getTime())) {
                            // Destroy existing datepicker instance
                            datePicker.destroy();

                            // Reinitialize datepicker with selected date
                            datePicker = airDatePickerFn(inputField);
                            if (inputField.dataset.key == 'childValidation') {
                                if (isOlderThan18(inputValue)) {
                                    datePicker.selectDate(selectedDate);
                                    $(this).removeClass('error-active');
                                    $(this).next('.error-txt').hide().text('');
                                } else {
                                    $(this).addClass('error-active');
                                    $(this).next('.error-txt').show().text('DOB Should be 18 Above');
                                }
                            } else {
                                datePicker.selectDate(selectedDate);
                            }
                            datePicker.show();
                        }
                    } else if (/^\d{1,2}$/.test(inputValue)) { // Check if input is one or two digits
                        if (parseInt(inputValue) > 31) return; // Prevent entering invalid day
                        if (inputValue.length === 2 && event.inputType !== 'deleteContentBackward') inputField.value += '/'; // Automatically add slash after day input
                    } else if (/^\d{2}\/\d{1,2}$/.test(inputValue)) { // Check if input is in format dd/m or dd/mm
                        var parts = inputValue.split('/');
                        if (parseInt(parts[1]) > 12) return; // Prevent entering invalid month
                        if (inputValue.length === 5 && event.inputType !== 'deleteContentBackward') inputField.value += '/'; // Automatically add slash after month input
                    } else if (/^\d{2}\/\d{2}\/\d{1,4}$/.test(inputValue)) { // Check if input is in format dd/mm/yyyy
                        if (inputValue.length > 10) {
                            inputField.value = inputValue.value.slice(0, 10);
                        }
                        if (inputValue.length === 10 && event.inputType !== 'deleteContentBackward') inputField.value += '/'; // Automatically add slash after year input
                    }

                    // Remove slash if user deletes it with backspace
                    if (event.inputType === 'deleteContentBackward' && inputValue.length === 2) {
                        inputField.value = inputValue.slice(0, -1); // Remove last character (slash)
                    } else if (event.inputType === 'deleteContentBackward' && inputValue.length === 5) {
                        inputField.value = inputValue.slice(0, -1); // Remove last character (slash)
                    } else if (event.inputType === 'deleteContentBackward' && inputValue.length === 10) {
                        inputField.value = inputValue.slice(0, -1); // Remove last character (slash)
                    }

                    if (inputValue == '') {
                        $(inputField).removeClass('error-active');
                        $(inputField).next('.error-txt').removeClass('d-block');
                    }
                });

                // Event listener for date selection
                datePicker.on('selectDate', function (date) {
                    var formattedDate = formatDate(date); // Custom function to format date as "dd/mm/yyyy"
                    inputField.value = formattedDate;
                    datePicker.hide();
                });

                inputField.addEventListener('keydown', function (event) {
                    if ((inputField.value.length === 2 || inputField.value.length === 5) && !['Backspace', 'Delete'].includes(event.key)) {
                        event.preventDefault(); // Prevent typing more than 2 digits for day and month
                    } else if (inputField.value.length >= 10 && !['Backspace', 'Delete'].includes(event.key)) {
                        if (inputField.value.length > 10) {

                            inputField.value = inputField.value.slice(0, 10);
                        }
                        event.preventDefault(); // Prevent typing more than 4 digits for year
                    }
                });
            }
        });
    }
}
/* DOB calender Initialization */

function resetclose() {
    const closeButtons = document.querySelectorAll("#closePopupBtn");
    if (closeButtons.length > 0) {
        closeButtons.forEach((button) => {
            button.addEventListener("click", function () {
                cookieObj = {};
                document.body.style.overflow = "";
                if (localStorage.hasOwnProperty('cookieObj')) {
                    localStorage.removeItem('cookieObj')
                }
                if (document.querySelector(".iflloader-section") != "" && document.querySelector(".iflloader-section") != null) {
                    document.querySelector(".iflloader-section").style.display ="none";
                }
                // Hide the corresponding popup when close button is clicked
                const popup = button.closest(".child-plan-calculator");
                currentPopupIndex = 0;
                if (popup) {
                    popup.querySelectorAll('.child-plan-step').forEach(function (step) {
                        step.style.display = 'none';
                    });
                    popup.style.display = "none";
                    document.querySelector('body').style.overflow = 'unset';
                    popup.querySelectorAll(".child-plan-form").forEach((forms) => {
                        forms.reset();
                        $(forms).find('input').next('.cross-icon').css('display', 'none');
                        $(forms).find('input').removeClass('error-active');
                        $(forms).find('.error-txt').removeClass('d-block').text('');
                        const inputField = document.querySelectorAll("#cal-inp-child");
                        if (inputField.length > 0) {
                            inputField.forEach(function (inputField) {
                                if (inputField.datePicker) {
                                    inputField.datePicker.destroy(); // Destroy existing date picker instance
                                }
                                var datePicker = airDatePickerFn(inputField); // Initialize new date picker
                                inputField.datePicker = datePicker; // Store reference to the new date picker instance
                            });
                        }
                        dobCalenderInitialization();

                        $('.child-plan-form-wrrp').find('.child-plan-form-wrapper input[type="radio"]').prop('checked', false);
                        $('.child-plan-form-wrrp').each(function () {
                            $(this).find('.child-plan-form-wrapper input[type="radio"]').eq(0).prop('checked', true);
                        })

                        $('.gender-tab').removeClass('active');
                        $('.gender-tab').each(function () {
                            if ($(this).attr('id') == 'maleCustomTab') {
                                $(this).addClass('active');
                                $(this).find('.img-white').css('display', 'inline');
                                $(this).find('.img-gray').css('display', 'none');
                            } else {
                                $(this).find('.img-white').css('display', 'none');
                                $(this).find('.img-gray').css('display', 'inline');
                            }
                        })


                        $('.tab-container').each(function (index, element) {
                            element.querySelectorAll(".custom-tab").forEach(function (elememtcheck, position) {
                                if (position == 0) {
                                    elememtcheck.classList.add("active")
                                } else {
                                    elememtcheck.classList.remove("active")
                                }
                            })
                        })

                        $('.tab-container').each(function (index, element) {
                            element.querySelectorAll(".chosenBtn").forEach(function (elememtcheck, position) {
                                if (position == 0) {
                                    elememtcheck.classList.add("active")
                                } else {
                                    elememtcheck.classList.remove("active")
                                }
                            })

                        })

                    })
                }
            });
        });
    }
}

function formatAndValidateAmountInput(input) {
    // Remove all non-numeric characters
    let value = input.value.replace(/[^\d]/g, '');

    // Remove leading zeros
    value = value.replace(/^0+/, '');

    // Convert the value to a number and format it with INR commas
    value = Number(value).toLocaleString('en-IN');
    if (value == '0') {
        value = '';
    }
    // Update the input value
    input.value = value;
}

function airDatePickerFn(element) {
    var currentDate = new Date()
    var eighteenYearsAgo = new Date(currentDate.getFullYear() - 18, currentDate.getMonth(), currentDate.getDate());
    if (element.dataset.key == 'childValidation') {
        var airDatepicker = new AirDatepicker(element, {
            container: '#scroll-container',
            position({ $datepicker, $target, $pointer, done }) {
                let popper = Popper.createPopper($target, $datepicker, {
                    placement: 'bottom',
                    modifiers: [
                        {
                            name: 'flip',
                            options: {
                                padding: {
                                    top: 64
                                }
                            }
                        },
                        {
                            name: 'offset',
                            options: {
                                offset: [0, 20]
                            }
                        },
                        {
                            name: 'arrow',
                            options: {
                                element: $pointer
                            }
                        }
                    ]
                })
                return function completeHide() {
                    popper.destroy();
                    done();
                }
            },
            autoClose: true,
            locale: {
                days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                daysMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
                months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
                monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                dateFormat: 'dd/MM/yyyy',
            },
            onSelect: function (formattedDate) {
                $(element).removeClass('error-active');
                $(element).next().removeClass('d-block');
                $(element).next().text('');
            },
            maxDate: eighteenYearsAgo
        });
    } else {
        var airDatepicker = new AirDatepicker(element, {
            container: '#scroll-container',
            position({ $datepicker, $target, $pointer, done }) {
                let popper = Popper.createPopper($target, $datepicker, {
                    placement: 'bottom',
                    modifiers: [
                        {
                            name: 'flip',
                            options: {
                                padding: {
                                    top: 64
                                }
                            }
                        },
                        {
                            name: 'offset',
                            options: {
                                offset: [0, 20]
                            }
                        },
                        {
                            name: 'arrow',
                            options: {
                                element: $pointer
                            }
                        }
                    ]
                })
                return function completeHide() {
                    popper.destroy();
                    done();
                }
            },
            autoClose: true,
            locale: {
                days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                daysMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
                months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
                monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                dateFormat: 'dd/MM/yyyy',
            },
            onSelect: function () {
                $(element).removeClass('error-active');
                $(element).next().removeClass('d-block');
                $(element).next().text('');
            },
        });
    }
    airDatepicker.init();
    return airDatepicker;
}

function formatDate(date) {
    var day = date.getDate();
    var month = date.getMonth() + 1;
    var year = date.getFullYear();

    // Ensure two digits for day and month
    day = day < 10 ? '0' + day : day;
    month = month < 10 ? '0' + month : month;

    return day + '/' + month + '/' + year;
}

function isOlderThan18(inputDate) {
    // Check if the input date is already formatted as "dd/mm/yyyy"
    if (/^\d{2}\/\d{2}\/\d{4}$/.test(inputDate)) {
        // Parse the input date without formatting
        var parts = inputDate.split('/');
        var day = parseInt(parts[0], 10);
        var month = parseInt(parts[1], 10);
        var year = parseInt(parts[2], 10);
    } else {
        // Parse the input date in "dd/mm/yyyy" format
        var parts = inputDate.split('/');
        var day = parseInt(parts[0], 10);
        var month = parseInt(parts[1], 10);
        var year = parseInt(parts[2], 10);
    }

    var inputDateObj = new Date(year, month - 1, day);

    // Calculate the date 18 years ago
    var eighteenYearsAgo = new Date();
    eighteenYearsAgo.setFullYear(eighteenYearsAgo.getFullYear() - 18);

    // Compare the input date with 18 years ago
    return inputDateObj <= eighteenYearsAgo;
}

function closeallpopup() {
    let popup = document.querySelectorAll(".child-plan-calculator");
    currentPopupIndex = 0;
    popup.forEach(function (elememt) {
        if (elememt.style.display == "block") {
            elememt.style.display = "none"
        }
        popup = elememt;
        popup.querySelectorAll('.child-plan-step').forEach(function (step) {
            step.style.display = 'none';
        });
        popup.style.display = "none";
        document.querySelector('body').style.overflow = 'unset';
        popup.querySelectorAll(".child-plan-form").forEach((forms) => {
            forms.reset();
            $(forms).find('input').next('.cross-icon').css('display', 'none');
            $(forms).find('input').removeClass('error-active');
            $(forms).find('.error-txt').removeClass('d-block').text('');
            const inputFields = document.querySelectorAll("#cal-inp-child");
            if (inputFields.length > 0) {
                inputFields.forEach(function (inputField) {
                    inputField.datePicker = datePicker;
                    var datePicker = airDatePickerFn(inputField);
                    datePicker.destroy();
                })
            }
            dobCalenderInitialization();


            $('.child-plan-form-wrrp').find('.child-plan-form-wrapper input[type="radio"]').prop('checked', false);
            $('.child-plan-form-wrrp').each(function () {
                $(this).find('.child-plan-form-wrapper input[type="radio"]').eq(0).prop('checked', true);
            })

            $('.gender-tab').removeClass('active');
            $('.gender-tab').each(function () {
                if ($(this).attr('id') == 'maleCustomTab') {
                    $(this).addClass('active');
                }
            })

            $('.tab-container').each(function (index, element) {
                element.querySelectorAll(".custom-tab").forEach(function (elememtcheck, position) {
                    if (position == 0) {
                        elememtcheck.classList.add("active")
                    } else {
                        elememtcheck.classList.remove("active")
                    }
                })
            })

            $('.tab-container').each(function (index, element) {
                element.querySelectorAll(".chosenBtn").forEach(function (elememtcheck, position) {
                    if (position == 0) {
                        elememtcheck.classList.add("active")
                    } else {
                        elememtcheck.classList.remove("active")
                    }
                })

            })

        })
        document.querySelector('body').style.overflow = 'unset';
    })
}

function calculateAge(birthdateStr) {
    const [day, month, year] = birthdateStr.split('/').map(Number);

    const birthDate = new Date(year, month - 1, day);

    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();

    if (today < new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate())) {
        age--;
    }

    return age;
}

function dropdownValidation() {
    Array.from($('.dropdown_container.goals:visible')).forEach(function (ele) {
        if ($(ele).find('.selectedText').text().toLowerCase() == 'select') {
            $(ele).next().addClass('dsp-block');
            $(ele).next().text('This field is required');
            $(ele).addClass('error-active');
        } else {
            $(ele).next().addClass('dsp-none');
            $(ele).next().text('');
            $(ele).removeClass('error-active');
        }
    })
}

function convertDateFormat(dateString) {
    // Split the date by '-'
    let parts = dateString.split('-');

    // Return the new formatted date as 'yyyy-mm-dd'
    return `${parts[0]}-${parts[2]}-${parts[1]}`;
}
