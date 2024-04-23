import { isFormValid } from "../../../../navigationifl/header/js/validation";
import { callTokenizationApiIFLI } from "../js/api";
import { clearBookTimePopupValues } from "../../../../customer-service/popup/js/popup";
import { FeedbackDateAnalytics } from "../../getcallbackcmp/js/analytics";
import { getCallBackButtons } from "../js/analytics";

document.addEventListener('DOMContentLoaded', function () {
    calenderInitialization();
    newUserCallBackClick();
    newUserBookCallClick();
    closePopupEvent();
    bookTimeEvent();
});

function calenderInitialization() {
    var inputField = document.getElementById('datecalender');
    var datePicker = airDatePickerFn(inputField);

    // Event listener for input changes
    inputField.addEventListener('input', function (event) {
        var inputValue = inputField.value;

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

}

function closePopupEvent() {
    let closePopupIcons = document.querySelectorAll('.cross-img-popup');
    if (closePopupIcons) {
        closePopupIcons.forEach(function(closePopupIcon) {
            closePopupIcon.addEventListener('click', function () {
                document.querySelector('.popup-thankyou').style.display = 'none';
                document.body.style.overflow = 'auto';
                if (document.querySelectorAll(".your-details-container .your-details-data").length == 1 || document.querySelectorAll(".your-details-container .your-details-data") == null || document.querySelectorAll(".your-details-container")[0].style.display == '' || document.querySelectorAll(".your-details-container")[0].style.display == 'none') {
                    if (document.querySelector('.feedback-comment') != null) {
                        //remove feedback comment
                        document.querySelector('.feedback-comment').value = "";
                    }

                    //remove feedback checkbox
                    if (document.querySelector('#vehicle1') != null) {
                        var remfeedbackcheck = document.querySelector('#vehicle1');
                        remfeedbackcheck.checked = false;
                    }
                    if (document.querySelector('.get-back-tab .gender-select .selectedText') != null) {
                        //remove feedback dropdown
                        document.querySelector('.get-back-tab .gender-select .selectedText').innerHTML = document.querySelector('.get-back-tab .gender-select .selectedText').getAttribute("data-default")
                    }
                    if (document.querySelector('.get-back-tab .reasonforcall-wrapper .gender-select .selectedText') != null) {
                        //remove feedback dropdown
                        document.querySelector('.get-back-tab  .reasonforcall-wrapper .gender-select .selectedText').innerHTML = document.querySelector('.get-back-tab .reasonforcall-wrapper .gender-select .selectedText').getAttribute("data-default")
                    }
                    if (document.querySelector('.getcallback-container .select-concern-catergory .selectedText') != null) {
                        //remove feedback dropdown
                        document.querySelector('.getcallback-container .select-concern-catergory .selectedText').innerHTML = document.querySelector('.getcallback-container .select-concern-catergory .selectedText').getAttribute("data-default")
                    }

                    //remove span value from inactive tabs
                    var removespanvalue = document.querySelector('.error-txt');
                    removespanvalue.innerHTML = '';

                    //remove input value form inactive tabs
                    var removeinputvalue = document.querySelectorAll('.policy-email');
                    removeinputvalue.forEach(function (removeElement) {
                        removeElement.value = '';
                        if (removeElement.classList.contains("error-active")) {
                            removeElement.classList.remove('error-active');
                        }
                    })
                    document.querySelector(".calender-wrapper input").value = '';
                    if (document.querySelector(".calender-wrapper input").classList.contains("error-active")) {
                        document.querySelector(".calender-wrapper input").classList.remove("error-active");
                        document.querySelector(".calender-wrapper span").innerHTML = '';
                    }
                    // Get all <li> elements inside the dropdown
                    var listItems = document.querySelectorAll('.get-back-tab .dropdown-content li');

                    // Remove "active" class from all <li> elements
                    listItems.forEach(function (li) {
                        li.classList.remove('active');
                    });

                    // Add "active" class to the first <li> element
                    listItems[0].classList.add('active');

                    //remove input cross icon 
                    var removecrossicon = document.querySelector('.right-icon-place');
                    removecrossicon.style.display = "none";

                    var letfetchbutton = document.querySelector('.fetch-details-btn')
                    letfetchbutton.style.backgroundColor = '#19417A';
                    if (document.querySelector('.fetch-details-btn').hasAttribute('disabled')) {
                        document.querySelector('.fetch-details-btn').removeAttribute('disabled')
                    }
                    /* Hide API Error */
                    let apiError = document.querySelector('.getcallback-container .getcustomerdetails-error');
                    if (apiError && apiError.style.display == 'block') {
                        apiError.style.display = 'none';
                    }
                    /* hide customer policy details block */
                    if (document.querySelector(".hidden-block").style.display == "block") {
                        document.querySelector(".hidden-block").style.display = "none";
                    }
                    var removespanvalue = document.querySelector('.error-txt');
                    removespanvalue.innerHTML = '';

                    var removeinputvalue = document.querySelectorAll('.addname-value, .dateofbirth');
                    removeinputvalue.forEach(function (removeElement) {
                        removeElement.value = '';

                        removeElement.classList.remove('error-active');
                        let datecalander = document.getElementById('datecalender');
                        datecalander.nextElementSibling.classList.remove('d-block')
                        datecalander.nextElementSibling.innerHTML = ""
                        datecalander.classList.remove('error-active')

                        //remove cross icon from inputs
                        var removeIcons = document.querySelectorAll('.input_wrapper .right-icon-place');

                        if (removeIcons.length > 0) {
                            removeIcons.forEach(function (icon) {
                                icon.style.display = 'none';
                            });
                        }
                    })
                }
                /* clear inputs Book a time Popup */
                clearBookTimePopupValues();
            });
        });
    }
}

/* Open Thank You Pop up on Lead creation success */
export function openThankYouPopup() {
    document.querySelector('.popup-thankyou').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function bookTimeEvent() {
    //book time slot
    const timeSlotBtn = document.querySelector('#boottimeslot');
    const bookTimeSlotPopup = document.getElementById('askopenpopup');
    const closeBookTimeSlotPopupBtn = document.getElementById('askclosepopup');

    /* New user form Book Time Button Click Start */
    if (timeSlotBtn) {
        timeSlotBtn.addEventListener('click', function (event) {
            event.preventDefault(); // Prevent the default form submission behavior
            var form = $(event.target).closest('.getcallback-tab-section');

            var formValidation = isFormValid(form);
            if (formValidation) {
                bookTimeSlotPopup.setAttribute('data-key', event.target.getAttribute("data-key"));
                bookTimeSlotPopup.style.display = 'block';
                document.body.style.overflow = 'hidden';
                $('#air-datepicker-global-container').addClass('z-index-max');
                if ($('#askopenpopup').length > 0) {
                    $('#askopenpopup').val(formatDate(new Date()));
                }
                getCallBackButtons(event.target);
            }// Disable scrolling
        });
    }


    /* Book Time Popup Button Click Start */
    /* Commented as added in popup.js */
    /*  if(bookTimeSlotPopup){
         bookTimeSlotPopup.addEventListener('click', function (event) {
             if (event.target === bookTimeSlotPopup) {
                 bookTimeSlotPopup.style.display = 'none';
                 document.body.style.overflow = 'auto'; // Enable scrolling
                 
             }
         });
     } */


    /* Book Time Popup Close Button Click Start */
    /* Commented as added in popup.js */
    /*  if(closeBookTimeSlotPopupBtn){
         closeBookTimeSlotPopupBtn.addEventListener('click', function () {
             bookTimeSlotPopup.style.display = 'none';
             document.body.style.overflow = 'auto'; // Enable scrolling
             // clear inputs Book a time Popup
             clearBookTimePopupValues(); 
             $('#air-datepicker-global-container').removeClass('z-index-max');
             
         });=
     }   */

}

function newUserCallBackClick() {
    let callBackButton = document.querySelector('.getcallback-tab-section .submit-feedback-btn');
    if (callBackButton) {
        callBackButton.addEventListener('click', function (event) {
            var form = $(event.target).closest('.getcallback-tab-section');
            console.log(form);

            var formValidation = isFormValid(form);
            if (formValidation) {

                if (document.querySelector('.iflloader-section') != '' && document.querySelector('.iflloader-section') != null) {
                    document.querySelector('.iflloader-section').style.display = "block";

                }
                callTokenizationApiIFLI();
            } else {
                console.log("Form is not valid");
                form.find(".email-gender-wrapper input").each(function () {
                    if (this.classList.contains("dsp-none") && this.classList.contains("error-active")) {
                        this.classList.remove("error-active")
                    }
                    if (form.find(".email-gender-wrapper .dateofb-wrapper .error-txt")[0].innerHTML != '' && (!this.classList.contains("dsp-none"))) {
                        this.classList.add("error-active")
                    }

                });
                document.querySelector(".hidden-block").style.display = "none";
            }

        })
    }
}

function newUserBookCallClick() {
    let bookCallButton = document.querySelector('.askexpert-open #book-now-btn');
    if (bookCallButton) {
        bookCallButton.addEventListener('click', function (event) {
            event.preventDefault();
            var form = $(event.target).closest('.askexpert-open').find('form');
            var bookCallData = event;

            var formValidation = isFormValid(form);
            var formValidationflag = false;
            $('.book-slot input').each(function () {
                if ($(this).hasClass('select')) {
                    formValidationflag = true;
                }
            })

            if (formValidationflag === true) {
                formValidation = true
            }
            if (formValidation) {
                if (document.querySelector('.iflloader-section') != '' && document.querySelector('.iflloader-section') != null) {
                    document.querySelector('.iflloader-section').style.display = "block";

                }
                let count = 0;
                document.querySelectorAll('.book-slot .bookTime').forEach(function (div) {
                    if (div.classList.contains("select")) {
                        count++;
                    }
                });
                if (count == 0) {
                    document.querySelector(".ask-popup .bookslot-error").innerText = "Please select the time slot";
                }
                if ((event.target.closest('.askexpert-open')).getAttribute('data-key') == 'bookSlotButtonNewUser' && (count = !0)) {
                    callTokenizationApiIFLI(bookCallData);
                }
            } else {
                form.find(".datecal-wrapper input").each(function () {
                    if (this.classList.contains("dsp-none") && this.classList.contains("error-active")) {
                        this.classList.remove("error-active")
                    }
                    if (form.find(".datecal-wrapper .error-txt").text() != '' && (!this.classList.contains("dsp-none"))) {
                        this.classList.add("error-active")
                    }

                });
                let count = 0;
                document.querySelectorAll('.book-slot .bookTime').forEach(function (div) {
                    if (div.classList.contains("select")) {
                        count++;
                    }
                });
                if (count == 0) {
                    document.querySelector(".ask-popup .bookslot-error").innerText = "Please select the time slot";
                }
            }

        })
    }

}


var imgElements = document.querySelectorAll('.getcallback-tab-section .right-icon-place');

imgElements.forEach(function (imgElement) {
    imgElement.addEventListener('click', function (event) {
        // Clear the input value
        imgElement.style.display = 'none';

        var triggerthis = imgElement.getAttribute('data-id');
        document.getElementById(triggerthis).value = '';
    });
});


var emailElements = document.querySelectorAll(".addname-value");
if (emailElements.length > 0) {
    // Iterate through the NodeList and add the input event listener to each element
    emailElements.forEach(function (emailElement) {
        emailElement.addEventListener("input", function (event) {
            // Check if the input has a value
            if (emailElement.value.trim() !== '') {
                event.target.nextElementSibling.style.display = 'block'; // Display the cross image
                var eventId = event.target.getAttribute('id');

                event.target.nextElementSibling.setAttribute('data-id', eventId);
            } else {
                event.target.nextElementSibling.style.display = 'none';  // Hide the cross image
            }
        });
    });
}

let cmpTabs = document.querySelectorAll('.cmp-tabs__tab');
Array.from(cmpTabs).forEach(function (eleTab) {
    eleTab.addEventListener('click', function (e) {
        //remove span value from inactive tabs
        var removespanvalue = document.querySelector('.getcallback-container .error-txt');
        removespanvalue.innerHTML = '';

        var removeinputvalue = document.querySelectorAll('.addname-value, .dateofbirth');
        removeinputvalue.forEach(function (removeElement) {
            removeElement.value = '';

            removeElement.classList.remove('error-active');
            let datecalander = document.getElementById('datecalender');
            datecalander.nextElementSibling.classList.remove('d-block')
            datecalander.nextElementSibling.innerHTML = ""
            datecalander.classList.remove('error-active')

            //remove cross icon from inputs
            var removeIcons = document.querySelectorAll('.input_wrapper .right-icon-place');

            if (removeIcons.length > 0) {
                removeIcons.forEach(function (icon) {
                    icon.style.display = 'none';
                });
            }
            if (document.querySelector('.get-back-tab .reasonforcall-wrapper .gender-select .selectedText') != null) {
                //remove feedback dropdown
                document.querySelector('.get-back-tab  .reasonforcall-wrapper .gender-select .selectedText').innerHTML = document.querySelector('.get-back-tab .reasonforcall-wrapper .gender-select .selectedText').getAttribute("data-default")
            }
            if (document.querySelector('.getcallback-container .select-concern-catergory .selectedText') != null) {
                //remove feedback dropdown
                document.querySelector('.getcallback-container .select-concern-catergory .selectedText').innerHTML = document.querySelector('.getcallback-container .select-concern-catergory .selectedText').getAttribute("data-default")
            }

            // Get all <li> elements inside the dropdown
            var listItems = document.querySelectorAll('.get-back-tab .dropdown-content li');

            // Remove "active" class from all <li> elements
            listItems.forEach(function (li) {
                li.classList.remove('active');
            });

            // Add "active" class to the first <li> element
            listItems[0].classList.add('active');
            let apiError = document.querySelector('.getcallback-container .getcustomerdetails-error');
            if (apiError && apiError.style.display == 'block') {
                apiError.style.display = 'none';
            }



            // Check if the next sibling exists before trying to remove the class
            var nextSibling = removeElement.nextElementSibling.nextElementSibling;
            if (nextSibling) {
                nextSibling.className = nextSibling.className.replace('d-block', '');
                nextSibling.innerHTML = '';
            }
        });

    })
})