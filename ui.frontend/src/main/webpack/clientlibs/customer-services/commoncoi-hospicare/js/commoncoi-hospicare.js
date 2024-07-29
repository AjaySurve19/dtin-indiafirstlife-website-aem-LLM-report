import { isFormValid } from "../../../navigationifl/header/js/validation";
import { callGetFSurrenderForm } from './api'

$(document).ready(function () {

    // Get query param
    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);

    const productType = urlParams.get('param1');
    const filterType = urlParams.get('param2');
    const applicationNumber = urlParams.get('param3');
    console.log('param1', productType);
    console.log('param2', filterType);
    console.log('param3', applicationNumber);

    let queryReq = {
        "productType": productType,
        "filterType": filterType,
        "applicationNumber": applicationNumber,
    }

    if (productType && filterType && applicationNumber && productType !== "" && filterType !== "" && applicationNumber !== "") {
        callGetFSurrenderForm(queryReq).then(function (res) {
            // console.log(res);
            if (res.esb_COI_Generic_Resp.code == 200 && res.esb_COI_Generic_Resp.message.toLowerCase() == "success") {
                const base64String = res.esb_COI_Generic_Resp.byteStream; // Assuming x.byteStream contains the Base64 string representing the PDF data
                $('.error2-txt').remove();
                if (document.querySelector('.iflloader-section') != "") {
                    document.querySelector('.iflloader-section').style.display = "none";

                }
                document.querySelector('.popup-thankyou').style.display = 'block';
                document.body.style.overflow = 'hidden';
                let pdfName = $('.colNumberLabel').hasClass('dsp-none') ? $('.register-wrapper #registerLabel').val() : $('.register-wrapper #colNumberLabel').val();
                downloadPdf(base64String, `${pdfName}.pdf`);
                $('.input_wrapper').find('input').val('');
                $('.input_wrapper').find('.right-icon-place').css('display', 'none')
            } else {
                console.log('Error');
                if (document.querySelector('.iflloader-section') != "") {
                    document.querySelector('.iflloader-section').style.display = "none";

                }
                document.querySelector('.popup-thankyou').style.display = 'none';
                // Check if any error messages with class 'error2-txt' exist
                var existingErrorMessages = document.querySelectorAll('.pmjjby-banner-right .error2-txt');
                if (existingErrorMessages.length >= 1) {
                    // If more than one error message exists, remove all except one
                    existingErrorMessages.forEach(function (error) {
                        error.remove();
                    })
                } else if (existingErrorMessages.length === 0) {
                    // If no error messages exist, append the error message
                    $('.pmjjby-banner-subheading').after(`<span class="error2-txt">${res.esb_COI_Generic_Resp.msg}</span>`);
                }
            }
        }).catch(function (error) {
            console.error(error);
        });
    }

    // Get query param

    const closeThankYouBtn = document.querySelectorAll('.cross-img-popup');
    const thankYouPopup = document.querySelector('.popup-thankyou');
    if (closeThankYouBtn) {
        closeThankYouBtn.forEach(function (btn) {
            btn.addEventListener('click', function () {
                thankYouPopup.style.display = "none";
                document.querySelector(".pmjjby-banner-form #cal-inp").value = "";
                document.querySelector(".pmjjby-banner-form .register-wrapper input").value = "";
                document.body.style.overflow = 'auto';
            })
        })
    }
    // if (document.querySelector(".popup-thankyou") != null) {
    //     document.querySelector(".popup-thankyou").addEventListener('click', function (event) {
    //         if (event.target === document.querySelector(".popup-thankyou")) {
    //             thankYouPopup.style.display = 'none';
    //             document.body.style.overflow = 'auto'; // Enable scrolling
    //         } else if (event.target === document.querySelector(".popup-thankyou-section")) {
    //             thankYouPopup.style.display = 'none';
    //             document.body.style.overflow = 'auto'; // Enable scrolling
    //         }
    //         document.querySelector(".pmjjby-banner-form #cal-inp").value = "";
    //         document.querySelector(".pmjjby-banner-form .register-wrapper input").value = "";
    //     })
    // }
    // Loop through each dropdown container
    $('.dropdown_container').each(function () {
        // Set the default value to the first option within this dropdown
        var defaultOption = $(this).find('.dropdown_wrap .dropdown-content li:first-child').text();
        $(this).find('.dropdown_wrap .selectedText').text(defaultOption);
    });

    if ($('#registerLabel').hasClass('dsp-none')) {
        $('#masterPolicy').parents('.left_side_inputs_wrap').css('display', 'flex');
    } else {
        $('#masterPolicy').parents('.left_side_inputs_wrap').css('display', 'none');
    }

    Array.from($('#numberType .dropdown_wrap ul li')).forEach(function (ele) {
        if ($(ele).text().trim() == $('#numberType .selectedText').text().trim()) {
            // console.log($(ele));
            $('#numberType .input_label').addClass('dsp-none');
        }
    })

    $('#numberType .dropdown_wrap ul li').on('click', function (e) {
        $('.label label').addClass('dsp-none');
        $(`.${$(this).attr('value')}`).removeClass('dsp-none');
        let eleID = $(`.${$(this).attr('value')}`).attr('id');
        $('.register-wrapper input').addClass('dsp-none');
        $(`.register-wrapper #${eleID}`).removeClass('dsp-none');
        $(`.register-wrapper #${eleID}`).val('');
        $(`.register-wrapper .error-txt`).removeClass('d-block');
        $(`.register-wrapper #${eleID}`).removeClass('error-active');
        $(`.register-wrapper .error-txt`).html('');
        $('.register-wrapper .right-icon-place').hide();
        if (eleID == 'registerLabel') {
            $('#masterPolicy').parents('.left_side_inputs_wrap').css('display', 'none');
            $('#masterPolicy').removeClass('dsp-none');
            $('#masterPolicy').val('');
        } else {
            $('#masterPolicy').parents('.left_side_inputs_wrap').css('display', 'flex');
            $('#masterPolicy').removeClass('dsp-none');
            $('#masterPolicy').val('');
        }
    })

    $('.download-buttn').on('click', function (event) {

        var form = $(this).parents('.left_side_inputs');
        var formvaldation = isFormValid(form);

        document.querySelectorAll(".pmjjby-banner-form .left_side_inputs_wrap input").forEach(function (input) {
            if (input.hasAttribute("data-required")) {
                if (input.value.trim() == "" || input.value == undefined) {
                    if (input.getAttribute("data-required") == "no") {
                        if (input.classList.contains("error-active")) {
                            input.classList.remove("error-active");
                            input.nextElementSibling.classList.remove("d-block")
                            input.parentElement.querySelector("span").innerText = "";
                            input.parentElement.classList.add("valid")
                        }
                    }
                }
            } else {
                if (input.parentElement.querySelector("span").innerText != "") {
                    if (!input.classList.contains("error-active")) {
                        input.classList.add("error-active")
                    }
                }
            }
        })
        var validcounter = 0;
        document.querySelectorAll(".pmjjby-banner-form .left_side_inputs_wrap input").forEach(function (input) {
            if (input.parentElement.classList.contains("valid")) {
                validcounter++;
            }
        })

        if (validcounter == document.querySelectorAll(".pmjjby-banner-form .left_side_inputs_wrap input").length) {
            formvaldation = true;
        }

        if (formvaldation) {

            queryReq = {
                "productType": '',
                "filterType": '',
                "applicationNumber": '',
            }

            callGetFSurrenderForm(queryReq).then(function (res) {
                // console.log(res);
                if (res.esb_COI_Generic_Resp.code == 200 && res.esb_COI_Generic_Resp.message.toLowerCase() == "success") {
                    const base64String = res.esb_COI_Generic_Resp.byteStream; // Assuming x.byteStream contains the Base64 string representing the PDF data
                    $('.error2-txt').remove();
                    if (document.querySelector('.iflloader-section') != "") {
                        document.querySelector('.iflloader-section').style.display = "none";

                    }
                    document.querySelector('.popup-thankyou').style.display = 'block';
                    document.body.style.overflow = 'hidden';
                    let pdfName = $('.colNumberLabel').hasClass('dsp-none') ? $('.register-wrapper #registerLabel').val() : $('.register-wrapper #colNumberLabel').val();
                    downloadPdf(base64String, `${pdfName}.pdf`);
                    $('.input_wrapper').find('input').val('');
                    $('.input_wrapper').find('.right-icon-place').css('display', 'none')
                } else {
                    console.log('Error');
                    if (document.querySelector('.iflloader-section') != "") {
                        document.querySelector('.iflloader-section').style.display = "none";

                    }
                    document.querySelector('.popup-thankyou').style.display = 'none';
                    // Check if any error messages with class 'error2-txt' exist
                    var existingErrorMessages = document.querySelectorAll('.pmjjby-banner-right .error2-txt');
                    if (existingErrorMessages.length >= 1) {
                        // If more than one error message exists, remove all except one
                        existingErrorMessages.forEach(function (error) {
                            error.remove();
                        })
                    } else if (existingErrorMessages.length === 0) {
                        // If no error messages exist, append the error message
                        $('.pmjjby-banner-subheading').after(`<span class="error2-txt">${res.esb_COI_Generic_Resp.msg}</span>`);
                    }
                }
            }).catch(function (error) {
                console.error(error);
            });
        }

    });

    crossIconFunctionalityEvents();
});

function downloadPdf(base64String, fileName) {
    // Convert Base64 string to Uint8Array
    const byteCharacters = atob(base64String);
    const byteArray = new Uint8Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
        byteArray[i] = byteCharacters.charCodeAt(i);
    }

    // Create a Blob from the Uint8Array
    const blob = new Blob([byteArray], { type: 'application/pdf' });

    // Create a URL representing the PDF
    const pdfUrl = URL.createObjectURL(blob);

    // Create a temporary anchor element
    const anchor = document.createElement('a');
    anchor.href = pdfUrl;
    anchor.download = fileName; // Set the filename for the downloaded file

    // Trigger a click event on the anchor element to initiate download
    anchor.click();

    // Cleanup when URL is no longer needed
    URL.revokeObjectURL(pdfUrl);
}

function crossIconFunctionalityEvents() {
    var crossIcons = $('.register-wrapper .right-icon-place');
    var inputFields = $('.register-wrapper input');

    crossIcons.on('click', function (event) {
        var inputWrapper = $(event.target).closest('.register-wrapper');
        inputWrapper.find('input').val('');
        inputWrapper.find('input').removeClass('error-active');
        inputWrapper.find('.error-txt').text('');
        $(this).hide();
    });

    inputFields.on('input', function (event) {
        var crossIcon = $(event.target).closest('.register-wrapper').find('.right-icon-place');
        if (crossIcon.length) {
            if ($(event.target).val().trim() !== '') {
                crossIcon.show();
            } else {
                crossIcon.hide();
            }
        }
    });

}

document.addEventListener('DOMContentLoaded', function () {
    var inputFields = document.querySelectorAll('#cal-inp-pmjjby');

    inputFields.forEach(function (inputField) {
        var datePicker = airDatePickerFn(inputField);

        // Event listener for input changes
        inputField.addEventListener('input', function (event) {
            var inputValue = inputField.value;

            // Check if the input matches the format "dd/mm/yyyy" with slashes
            if (/^\d{2}\/\d{2}\/\d{4}$/.test(inputValue)) {
                var dateParts = inputValue.split('/');
                var selectedDate = new Date(dateParts[2], dateParts[1] - 1, dateParts[0]);

                // Check if the entered date is valid
                var currentDate = new Date();
                var errorSpan = $(this).next();
                if (!isNaN(selectedDate.getTime())) {
                    // Destroy existing datepicker instance
                    datePicker.destroy();

                    // Reinitialize datepicker with selected date
                    datePicker = airDatePickerFn(inputField);
                    datePicker.selectDate(selectedDate);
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

            // Update datepicker when the year is manually entered
            if (/^\d{2}\/\d{2}\/\d{4}$/.test(inputValue)) {
                var dateParts = inputValue.split('/');
                var selectedYear = parseInt(dateParts[2]);
                if (selectedYear !== new Date().getFullYear()) {
                    var selectedDate = new Date(selectedYear, dateParts[1] - 1, dateParts[0]);
                    datePicker.selectDate(selectedDate);
                }
            }
        });

        // Event listener for date selection
        datePicker.on('selectDate', function (date, data) {
            var formattedDate = formatDate(date);
            inputField.value = formattedDate;
            // hideError(); // Hide error message when a valid date is selected
            datePicker.hide();
        });
    });

    inputFields.forEach(function (inputField) {
        inputField.addEventListener('keydown', function (event) {
            // Allow only digits and certain special keys (e.g., arrow keys, backspace, delete)
            if (!/^\d$/.test(event.key) && !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Backspace', 'Delete', 'Tab'].includes(event.key)) {
                event.preventDefault();
            } else if ((inputField.value.length === 2 || inputField.value.length === 5) && !['Backspace', 'Delete'].includes(event.key)) {
                event.preventDefault(); // Prevent typing more than 2 digits for day and month
            } else if (inputField.value.length >= 10 && !['Backspace', 'Delete'].includes(event.key)) {
                event.preventDefault(); // Prevent typing more than 4 digits for year
            }
        });
    });
});

function airDatePickerFn(element) {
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
        maxDate: new Date(),
        locale: {
            days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
            daysMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
            months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
            monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            dateFormat: 'dd/MM/yyyy',
        },
    });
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