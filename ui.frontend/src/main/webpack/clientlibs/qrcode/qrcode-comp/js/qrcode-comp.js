import { isFormValid } from "../../../navigationifl/header/js/validation";
import { ifscCodeDetails, ifscCodeToken, lmsLeadCreation, qrBranchFn } from "./api";

document.addEventListener('DOMContentLoaded', function () {
    crossIconFunctionalityEvents();
    submitbtnfunctionality();

    $('#branchCode, #ifscCode').on('input', function () {
        let inputValue = $(this).val();
        // Capitalize the entire input value
        inputValue = inputValue.toUpperCase();
        $(this).val(inputValue);
    });

    $('.input-div.firstName input').attr('tabindex', 2);
    $('.input-div.lastName input').attr('tabindex', 3);

    const chooseGoalObjMapping = {
        "Plan your Child’s Future": ["IndiaFirst Life Little Champ Plan", "IndiaFirst Life Long Guaranteed Income Plan", "IndiaFirst Life Wealth Maximizer Plan"],
        "Plan to Save Tax": ["IndiaFirst Money Balance Plan", "Cashback Plan", "IndiaFirst Life Mahajeevan Plus Plan", "IndiaFirst Life Smart Pay Plan", "IndiaFirst Life Guaranteed Benefit Plan", "IndiaFirst Smart Save Plan"],
        "Plan your Retirement": ["IndiaFirst Life Guaranteed Pension Plan", "IndiaFirst Life Guaranteed Annuity Plan", "IndiaFirst Life Long Guaranteed Income Plan", "IndiaFirst Guaranteed Retirement Plan"],
        "Plan for Savings": ["IndiaFirst Life Guaranteed Benefit Plan", "IndiaFirst Life Long Guaranteed Income Plan", "IndiaFirst Life Fortune Plus Plan", "IndiaFirst Life Smart Pay Plan", "IndiaFirst Money Balance Plan", "IndiaFirst Life Saral Bachat Bima Plan"],
        "Plan for Protection": ["IndiaFirst Life Guaranteed Protection Plan", "IndiaFirst Life e-Term Plus Plan", "IndiaFirst Life Plan", "IndiaFirst Anytime Plan", "IndiaFirst Life Saral Jeevan Bima Plan"],
    }

    let chooseGoal = document.querySelectorAll('.qrcode-form .chooseGoal .dropdown-content li')
    let productDropdownEle = document.querySelector('.qrcode-form .productDropdown .dropdown-content');
    productDropdownEle.innerHTML = ""
    chooseGoal.forEach(function (chooseGoalItem) {
        chooseGoalItem.addEventListener('click', function (e) {
            Object.keys(chooseGoalObjMapping).forEach(function (item) {
                if (item == e.currentTarget.getAttribute('data-value')) {
                    productDropdownEle.innerHTML = ""
                    chooseGoalObjMapping[item].forEach(function (item) {
                        productDropdownEle.innerHTML += renderProduct(item)
                    })
                }
            })
        })
    })

    if (document.getElementById('branchCode')) {
        let branchCode = document.getElementById('branchCode');
        $('#branchCode').on('input', function () {
            let branchCodeDetailsObj = {
                "qrId": '',
                "branchCode": branchCode.value,
                "bmCode": "",
                "ifscCode": ""
            }
            if (branchCode.value !== "" && branchCode.value.length >= 5) {
                qrBranchFn(branchCodeDetailsObj);
            }
        })
    }

    // Check if the #ifscCode element exists in the DOM
    if (document.getElementById('ifscCode')) {
        $('#ifscCode').on('input', function (e) {
            if (e.target.value == "") {
                $('.staffDropdown .selectedText').html('Select');
                $('.staffDropdown .selectedText').removeAttr('data-obj');
                // $('.staffDropdown .dropdown-content').html('');
                $('.apiError').text('');
            }
        });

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
                    qrBranchFn(branchCodeDetails);
                } catch (error) {
                    console.error('An error occurred:', error);
                }
            } else {
                console.log('IFSC code value not valid');
            }
        });
    }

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

    $(document).ready(function () {
        // Delegate the event to the parent container
        $(document).on('click', '.dropdown_container.qrcodeform-dropdown:visible li', function (event) {
            let curTarget = event.target.closest('li'); // Get the clicked 'li' element
            let dropdownContainer = $(curTarget).closest('.dropdown_container.qrcodeform-dropdown');
            let errorMessageContainer = dropdownContainer.next(); // The element that holds error messages

            // Check if the selected value is 'select'
            if ($(curTarget).attr('data-value').toLowerCase() === 'select') {
                // Show error message
                errorMessageContainer.addClass('dsp-block');
                errorMessageContainer.text('This field is required');
                dropdownContainer.addClass('error-active');
            } else {
                // Hide error message
                errorMessageContainer.removeClass('dsp-block');
                errorMessageContainer.text('');
                dropdownContainer.removeClass('error-active');
            }
        });
    });

});


function submitbtnfunctionality() {
    var submitBtn = document.querySelector("#qrcode-submit");

    // if (submitBtn) {
    //     submitBtn.addEventListener("click", function (event) {
    //         event.preventDefault();

    //         // Validate form inputs
    //         var form = $(this).closest(".qrcode-form").find(".input-wrapper");
    //         var formValidation = isFormValid(form);

    //         // Validate dropdowns
    //         Array.from($('.dropdown_container.qrcodeform-dropdown:visible')).forEach(function (ele) {
    //             if ($(ele).find('.selectedText').text().toLowerCase() == 'select') {
    //                 $(ele).next().addClass('dsp-block');
    //                 $(ele).next().text('This field is required');
    //                 $(ele).addClass('error-active');
    //                 formValidation = false;
    //             } else {
    //                 $(ele).next().addClass('dsp-none');
    //                 $(ele).next().text('');
    //                 $(ele).removeClass('error-active');
    //             }
    //         })

    //         if (formValidation) {
    //             console.log("form is valid");
    //             var ifLoaderSection = document.querySelector(".iflloader-section");

    //             if (ifLoaderSection) {
    //                 ifLoaderSection.style.display = "block";
    //             }

    //             // API CALL WILL BE HERE
    //             let formEle = document.querySelector('.qrcode-form');
    //             lmsLeadCreation(formEle).then(function (res) {
    //                 // console.log(res);
    //                 if (document.querySelector('.iflloader-section') != "") {
    //                     document.querySelector('.iflloader-section').style.display = "none";
    //                 }
    //                 $('#thankYouPopup .popup-thankyou').css('display', 'block');
    //                 $('.qrcode-form')[0].reset();
    //                 $('.input-wrapper .right-icon-place').hide();
    //                 $('.qrcodeform-dropdown .selectedText').html('Select');
    //                 $('.qrcodeform-dropdown .selectedText').removeAttr('data-obj');
    //                 // $('.qrcodeform-dropdown .dropdown-content').html('');
    //             }).catch(function (e) {
    //                 console.error(e)

    //             })
    //             // API CALL WILL BE HERE
    //         }
    //     });
    // }
    if (submitBtn) {
        submitBtn.addEventListener("click", function (event) {
            event.preventDefault();

            // Validate form inputs
            var form = $(this).closest(".qrcode-form").find(".input-wrapper");
            var formValidation = isFormValid(form);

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
            });

            if (formValidation) {
                console.log("form is valid");
                var ifLoaderSection = document.querySelector(".iflloader-section");

                if (ifLoaderSection) {
                    ifLoaderSection.style.display = "block";
                }

                // API CALL WILL BE HERE
                let formEle = document.querySelector('.qrcode-form');
                lmsLeadCreation(formEle).then(function (res) {
                    // Hide loader when the response is received
                    if (document.querySelector('.iflloader-section') !== "") {
                        document.querySelector('.iflloader-section').style.display = "none";
                    }

                    // Show Thank You popup
                    $('#thankYouPopup .popup-thankyou').css('display', 'block');

                    // Reset the form elements
                    $('.qrcode-form')[0].reset();

                    // Reset dropdowns
                    $('.qrcodeform-dropdown .selectedText').html('Select').removeAttr('data-obj');

                    // Reset any other UI changes (like hiding icons and dropdowns)
                    $('.input-wrapper .right-icon-place').hide();

                }).catch(function (e) {
                    console.error(e);
                    // Optionally show an error message to the user
                });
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
        $('.staffDropdown .selectedText').html('Select');
        $('.staffDropdown .selectedText').removeAttr('data-obj');
        // $('.staffDropdown .dropdown-content').html('');
        $('.apiError').text('');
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

function renderProduct(data) {
    let html = `<li data-value="${data}"><a data-value="${data}">${data}</a></li>`
    return html;
}


if (document.querySelector("#thankYouPopup .popup-thankyou") != null) {
    document.querySelector("#thankYouPopup .popup-thankyou").addEventListener('click', function (event) {
        if (event.target === document.querySelector("#thankYouPopup .popup-thankyou")) {
            document.querySelector("#thankYouPopup .popup-thankyou").style.display = 'none';
            document.body.style.overflow = 'auto'; // Enable scrolling
        } else if (event.target === document.querySelector("#thankYouPopup .popup-thankyou-section")) {
            document.querySelector("#thankYouPopup .popup-thankyou").style.display = 'none';
            document.body.style.overflow = 'auto'; // Enable scrolling
        } else if (event.target.classList.contains("cross-img-popup")) {
            document.querySelector("#thankYouPopup .popup-thankyou").style.display = 'none';
            document.body.style.overflow = 'auto'; // Enable scrolling
        }
    });
}
