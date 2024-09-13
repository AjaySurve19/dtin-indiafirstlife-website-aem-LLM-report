import { isFormValid } from "../../../navigationifl/header/js/validation";
import { ifscCodeDetails, ifscCodeToken, lmsLeadCreation, qrBranchFn } from "./api";
import { renderDropdown } from "./render";

document.addEventListener('DOMContentLoaded', function () {
    crossIconFunctionalityEvents();
    submitbtnfunctionality();
    // Attach the error checking function to click events

    Array.from($('.dropdown_container.qrcodeform-dropdown:visible li')).forEach(function (eleLi) {
        $(eleLi).on('click', function (event) {
            let curTarget = event.target.closest('li');
            if ($(curTarget).attr('data-value').toLowerCase() == 'select') {
                $(curTarget).parents('.dropdown_container.qrcodeform-dropdown').next().addClass('dsp-block');
                $(curTarget).parents('.dropdown_container.qrcodeform-dropdown').next().text('This field is required');
                $(curTarget).parents('.dropdown_container.qrcodeform-dropdown').addClass('error-active');
            } else {
                $(curTarget).parents('.dropdown_container.qrcodeform-dropdown').next().addClass('dsp-none');
                $(curTarget).parents('.dropdown_container.qrcodeform-dropdown').next().text('');
                $(curTarget).parents('.dropdown_container.qrcodeform-dropdown').removeClass('error-active');
            }
        })
    })


    document.getElementById('ifscCode').addEventListener('input', async function (event) {
        const ifscCodeEle = event.target;
        const originalValue = ifscCodeEle.value;
        const upperCaseValue = originalValue.toUpperCase();

        ifscCodeEle.value = upperCaseValue;

        if (upperCaseValue.length > 10) {
            try {
                const accessToken = await ifscCodeToken();
                const res = await ifscCodeDetails(accessToken, upperCaseValue);
                console.log(res.data[0]);

                const branchCodeDetails = res.data[0];
                const qrResult = await qrBranchFn(branchCodeDetails);
                console.log(qrResult);
                // let qrResult = {
                //     "qrBranchList": [
                //         {
                //             "branchName": "BILARI ",
                //             "lgCode": "B0113735",
                //             "lgName": "KUMARI ANJU",
                //             "spCode": "DB164761",
                //             "spName": "MAYANK SIROHI",
                //             "channelCode": "BAZH0003",
                //             "bdmAgentCode": "1005210",
                //             "bdmAgentName": "Nidhish Saxena"
                //         },
                //         {
                //             "branchName": "BILARI ",
                //             "lgCode": "B0117420",
                //             "lgName": "DIGRA AMANDEEP",
                //             "spCode": "DB164761",
                //             "spName": "MAYANK SIROHI",
                //             "channelCode": "BAZH0003",
                //             "bdmAgentCode": "1005210",
                //             "bdmAgentName": "Nidhish Saxena"
                //         },
                //         {
                //             "branchName": "BILARI ",
                //             "lgCode": "B0126813",
                //             "lgName": "SHIVAM VISHNOI",
                //             "spCode": "DB164761",
                //             "spName": "MAYANK SIROHI",
                //             "channelCode": "BAZH0003",
                //             "bdmAgentCode": "1005210",
                //             "bdmAgentName": "Nidhish Saxena"
                //         },
                //         {
                //             "branchName": "BILARI ",
                //             "lgCode": "VB175885",
                //             "lgName": "VERMA ABHAY",
                //             "spCode": "DB164761",
                //             "spName": "MAYANK SIROHI",
                //             "channelCode": "BAZH0003",
                //             "bdmAgentCode": "1005210",
                //             "bdmAgentName": "Nidhish Saxena"
                //         }
                //     ]
                // }
                renderDropdown(qrResult.qrBranchList);
                let staffName = document.querySelectorAll('.qrcode-form .staffDropdown li');
                console.log(staffName);
                staffName.forEach(function (eleLi) {
                    eleLi.addEventListener('click', function (e) {
                        let lgCode = this.dataset.lgcode;
                        let spcode = this.dataset.spcode;
                        let channelcode = this.dataset.channelcode;
                        let bdmagentcode = this.dataset.bdmagentcode;
                        let detailsObj = {
                            lgCode: lgCode,
                            spcode: spcode,
                            channelcode: channelcode,
                            bdmagentcode: bdmagentcode,
                        }
                        this.parentElement.parentElement.querySelector('.selectedText').setAttribute('data-obj', JSON.stringify(detailsObj));
                    })
                })
            } catch (error) {
                console.error('An error occurred:', error);
            }
        } else {
            console.log('IFSC code value not valid');
        }
    });

    let links = document.querySelectorAll('.qrcode-btns-main-cont .qrcode-btns-teaser .cmp-teaser__action-link');

    links.forEach(function (item) {
        if (item.href.split('#')[1] !== "" && item.href.split('#')[1] !== undefined) {
            item.addEventListener('click', function (e) {
                e.preventDefault(); // Prevent the default link behavior

                // Extract the ID from the link's href
                let id = e.target.href.split('#')[1];

                // Hide the current container
                document.querySelector('.qrcode-btns-main-cont').classList.add('dsp-none');

                // Show the targeted container
                document.getElementById(id).parentElement.style.display = "block";

                // Scroll to the top of the page
                window.scrollTo(0, 0);
            });
        }
    });
});


function submitbtnfunctionality() {
    var submitBtn = document.querySelector("#qrcode-submit");

    if (submitBtn) {
        submitBtn.addEventListener("click", function (event) {
            event.preventDefault();
            // Validate dropdowns
            Array.from($('.dropdown_container.qrcodeform-dropdown:visible')).forEach(function (ele) {
                if ($(ele).find('.selectedText').text().toLowerCase() == 'select') {
                    $(ele).next().addClass('dsp-block');
                    $(ele).next().text('This field is required');
                    $(ele).addClass('error-active');
                    formValidation = false;
                } else {
                    $(ele).next().addClass('dsp-none');
                    $(ele).next().text('');
                    $(ele).removeClass('error-active');
                }
            })

            // Validate form inputs
            var form = $(this).closest(".qrcode-form").find(".input-wrapper");
            var formValidation = isFormValid(form);

            if (formValidation) {
                console.log("form is valid");
                var ifLoaderSection = document.querySelector(".iflloader-section");

                if (ifLoaderSection) {
                    ifLoaderSection.style.display = "block";
                }

                // API CALL WILL BE HERE
                let formEle = document.querySelector('.qrcode-form');
                lmsLeadCreation(formEle).then(function (res) {
                    console.log(res);
                }).catch(function (e) {
                    console.error(e)
                })
                // API CALL WILL BE HERE
            }
        });
    }
}

function crossIconFunctionalityEvents() {
    var crossIcons = $('.input-div .right-icon-place');
    var inputFields = $('.input-div input');

    // Event handler for cross icon clicks
    crossIcons.on('click', function (event) {
        var inputWrapper = $(event.target).closest('.input-div');
        var inputField = inputWrapper.find('input');

        // Check if the input field's ID is 'dateinput'
        if (inputField.attr('id') !== 'dateinput') {
            inputField.val('');
            inputField.removeClass('error-active');
            inputWrapper.find('.error-txt').text('');
            $(this).hide();
        }
    });

    // Event handler for input changes
    inputFields.on('input', function (event) {
        var inputField = $(event.target);

        // Check if the input field's ID is 'dateinput'
        if (inputField.attr('id') !== 'dateinput') {
            var crossIcon = inputField.closest('.input-div').find('.right-icon-place');
            if (crossIcon.length) {
                if (inputField.val().trim() !== '') {
                    crossIcon.show();
                } else {
                    crossIcon.hide();
                }
            }
        } else {
            // Hide cross icon for the input field with ID 'dateinput'
            $(event.target).closest('.input-div').find('.right-icon-place').hide();
        }
    });
}
