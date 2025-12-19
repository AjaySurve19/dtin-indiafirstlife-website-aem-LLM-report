import { uploadomnidocstoken } from "./api";
import { callHyperTokenization } from "./api";
import { callHyperDataApi } from "./api";
import { isFormValid } from "../../../navigationifl/header/js/validation";


$(document).ready(function () {
    Array.from($('.dropdown_container.hyper-personalization li')).forEach(function (eleLi) {
        $(eleLi).on('click', function (event) {
            let curTarget = event.target.closest('li');
            if ($(curTarget).attr('data-value').toLowerCase() == 'select') {
                $(curTarget).parents('.dropdown_container.hyper-personalization').next().addClass('dsp-block');
                $(curTarget).parents('.dropdown_container.hyper-personalization').next().text('This field is required');
                $(curTarget).parents('.dropdown_container.hyper-personalization').addClass('error-active');
            } else {
                $(curTarget).parents('.dropdown_container.hyper-personalization').next().addClass('dsp-none');
                $(curTarget).parents('.dropdown_container.hyper-personalization').next().text('');
                $(curTarget).parents('.dropdown_container.hyper-personalization').removeClass('error-active');
            }
        })
    });

    $('.lang-form-toggle').on('click', function () {
        const $target = $('.hyper-personalization-cont');

        if ($target.is(':visible')) {
            $target.css('display', 'none');
        } else {
            $target.css('display', 'flex');

            const scrollOffset = 400;
            $('html, body').animate({
                scrollTop: $target.offset().top - scrollOffset
            }, 600);
        }
    });

    $('.hyper-personalization-cont .submit-btn').on('click', function () {
        var form = $('.hyper-personalization-cont:visible');
        var formvalidation = isFormValid(form);

        dropdownValidation();

        $('.dropdown_container.hyper-personalization:visible').each(function () {
            console.log(this.classList.contains('error-active'))
            if (this.classList.contains('error-active')) {
                formvalidation = false;
            }
        });

        if (formvalidation) {
            callHyperTokenization().then(function (access_token) {
                callHyperDataApi(access_token).then(function (res) {
                    console.log(res);
                    $('.hyper-personalization-popup.popup-thankyou').css('display', 'block');
                    document.body.style.overflow = 'hidden';
                    $('.hyper-personalization-cont .selectedText').each(function () {
                        $(this).text($(this).attr('data-text')); 
                    });
                });
            });
        }  
    });

    $('.hyper-personalization-popup.popup-thankyou').on('click', function(){
        $('.hyper-personalization-popup.popup-thankyou').css('display', 'none');
        document.body.style.overflow = 'auto';
    });
});

export function fileupload() {
    var fileInputs = document.querySelectorAll(".jsFileInput");
    if (fileInputs) {
        fileInputs.forEach(function (input) {
            input.querySelector(".upload-file").addEventListener("click", function (element) {
                element.currentTarget.parentElement.querySelector('input[type=file]').click();
                $('.uploadsubmit').text('Submit')
                $('.success-msg').remove()
            });
            input.addEventListener("input", function (element) {
                if (element.target.files.length > 0) {
                    var maxFileSize = 2;
                    element.currentTarget.querySelectorAll(".input-field span").forEach(function (e) {
                        if (!e.parentElement.classList.contains("upload-file")) {
                            e.innerText = element.target.value.split("\\").pop();
                        }
                    });
                    if ((element.target.files[0].size / (1024 * 1024)) > maxFileSize) {
                        element.currentTarget.querySelector(".active-state").classList.remove("active-state");
                        element.currentTarget.querySelector(".error-file").classList.add("active-state");
                    }
                    else {
                        element.currentTarget.querySelector(".active-state").classList.remove("active-state");
                        element.currentTarget.querySelector(".success-file").classList.add("active-state");
                    }
                }
            });
        });
    }
    document.querySelectorAll(".input_wrapper .jsFileInput .input-discard").forEach(function (discardElem) {
        if (discardElem) {
            discardElem.addEventListener("click", function (element) {
                element.currentTarget.parentElement.parentElement.querySelector('input[type=file]').value = "";
                element.currentTarget.parentElement.querySelectorAll(".input-field span").forEach(function (e) {
                    e.innerText = "";
                    $('.uploadsubmit').text('Submit')
                    $('.success-msg').remove()
                });
                element.currentTarget.parentElement.parentElement.querySelector(".active-state").classList.remove("active-state");
                element.currentTarget.parentElement.parentElement.querySelector(".upload-file").classList.add("active-state");
            });
        }
    });
}

export function docsubmit() {
    $(".track-claim-card .uploadsubmit").click(function (element) {
        uploadomnidocstoken(element);
    })
}

function dropdownValidation() {
    Array.from($('.dropdown_container.hyper-personalization:visible')).forEach(function (ele) {
        if ($(ele).find('.selectedText').text().toLowerCase().includes('select')) {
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

export function getHyperPersonalizationData() {

    var preferredLanguageSpoken = $('.pre-lang-spoken .dropdown-content li.active').data('value');
    var preferredLanguageWritten = $('.pre-lang-written .dropdown-content li.active').data('value');
    var preferredMode = $('.pre-mode .dropdown-content li.active').data('value');
    var preferredTime = $('.pre-time .dropdown-content li.active').data('value');
    let currentDate = getCurrentDateDDMMYYYY();
    var policyNumber;
    if(JSON.parse(sessionStorage.getItem("trackdetails"))?.getTrackClaimData){
        policyNumber = JSON.parse(sessionStorage.getItem("trackdetails"))?.getTrackClaimData[0]?.policyNumber;
    }

    let hyperPersonalizationData = {
        
        "clientid": "", 
        "policy": policyNumber ? policyNumber : "20507629",  
        "source_applications_name": "Website",  
        "pref_lang_spoken": preferredLanguageSpoken ? preferredLanguageSpoken : "",     
        "pref_lang_written": preferredLanguageWritten ? preferredLanguageWritten : "",    
        "pref_mode": preferredMode ? preferredMode : "", 
        "pref_time_slot": preferredTime ? preferredTime : "",   
        "updated_date": currentDate,  
        "hyper_created_date": currentDate,
    }

    return hyperPersonalizationData;
}

function getCurrentDateDDMMYYYY() {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();
    return `${dd}-${mm}-${yyyy}`;
}