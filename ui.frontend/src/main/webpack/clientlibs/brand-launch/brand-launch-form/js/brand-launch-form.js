import { callTokenizationCreateCaseApi } from "./api";
import { isFormValid } from "../../../navigationifl/header/js/validation";
import { bookCallButtonHeader, getCallBackButtonsHeader, otherCtaAnalytics } from "../js/analytics";
import { resetDatepicker, formatDate } from "../../../customer-service/ask-expert/js//ask-expert"


document.addEventListener('DOMContentLoaded', function () {
    dobCalenderInitialization();
    bookSlotButtonClickEvent();
    timesslotbtnevent();
    backBtnClickEvent();
    bookNowButtonClickEvent();
    crossIconFunctionalityEvents();

    const el = document.querySelector('.brandLaunch-form-wrapper .pick-slot-screen-two .input-div');

    if (!el) return; // safety check
    el.addEventListener('click', (e) => {
        const after = getComputedStyle(el, '::after');
        const rect = el.getBoundingClientRect();

        const w = parseFloat(after.width);
        const h = parseFloat(after.height);
        const top = rect.top + parseFloat(after.top);
        const left = rect.left + parseFloat(after.left);

        if (
            e.clientX >= left &&
            e.clientX <= left + w &&
            e.clientY >= top &&
            e.clientY <= top + h
        ) {
            console.log('clicked');
            event.currentTarget.querySelector('#caldate-timeSlot').datePicker.show();
        }
    });

});

document.querySelectorAll('.radio-input').forEach(radio => {
    radio.addEventListener('click', function () {
        // Remove 'active' from all radio buttons
        document.querySelectorAll('.radio').forEach(r => r.classList.remove('active'));

        // Add 'active' class to parent radio div
        this.closest('.radio').classList.add('active');

    });
});

/* DOB calender Initialization */
function dobCalenderInitialization() {
    const currentDate = new Date();
    const inputField = document.querySelectorAll("#caldate-timeSlot");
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
            showOnClick: true,
            showOnFocus: true,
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
            minDate: currentDate,
            onSelect: function () {
                $(element).removeClass('error-active');
                $(element).next().next().removeClass('d-block');
                $(element).next().next().text('');
            },
            maxDate: new Date()
        });
    }
    airDatepicker.init();
    return airDatepicker;
}

function bookSlotButtonClickEvent() {
    const bookSlotBtn = document.querySelector('.book-call');

    if (bookSlotBtn) {
        bookSlotBtn.addEventListener('click', function (e) {
            e.preventDefault();

            var form = $(event.target).closest('.brand-launch-form');
            var formValidation = isFormValid(form);
            if (formValidation) {
                if(document.querySelector('#authoriseId').checked){
                    $(document.querySelector('#authoriseId').closest('.checkbox-wrapper').querySelector('.error-checkbox')).css('display','none');
                    if (document.querySelector('.iflloader-section') != '' && document.querySelector('.iflloader-section') != null) {
                        document.querySelector('.iflloader-section').style.display = "block";

                    }

                    var namevalue = document.querySelector(".brand-launch-form #nameinput").value;
                    var nameParts = namevalue.split(' ');
                    var firstName = nameParts[0];
                    var lastName = nameParts.slice(1).join(' '); // Join the remaining parts as last name
                    var mobilevalue = document.querySelector(".brand-launch-form #mobileinput").value;
                    var gendervalue = document.querySelector('.gender-box-main-container .radio.active .r-value').textContent.trim();
                    bookCallButtonHeader(e.currentTarget.innerText.trim(), mobilevalue, gendervalue);
                    console.log(namevalue, mobilevalue, gendervalue);

                    let clientData = {

                        'firstname': firstName,
                        'lastname': lastName,
                        'mobileno': mobilevalue,
                        'gender': gendervalue,
                        'comment': 'Urgent Urgent Urgent'

                    }

                    let identifer = 'bookCall';

                    callTokenizationCreateCaseApi(clientData, identifer, form);
                }
                else{
                    $(document.querySelector('#authoriseId').closest('.checkbox-wrapper').querySelector('.error-checkbox')).css('display','block');
                }
            }

        });
    }
}

function timesslotbtnevent() {

    const timeslotBtn = document.querySelector('.pick-slot');

    if (timeslotBtn) {
        timeslotBtn.addEventListener('click', function (e) {
            if ($('.pick-slot-call #caldate-timeSlot').length > 0) {
                $('.pick-slot-call #caldate-timeSlot').val(formatDate(new Date()));
            }
            e.preventDefault()
            var form = $(event.target).closest('.brand-launch-form');
            var formValidation = isFormValid(form);
            if (formValidation) {
                if(document.querySelector('#authoriseId').checked){
                    $(document.querySelector('#authoriseId').closest('.checkbox-wrapper').querySelector('.error-checkbox')).css('display','none');
                    $('.main-form-screen-one').css('display', 'none');
                    $('.pick-slot-screen-two').css('display', 'block');
                    otherCtaAnalytics(e);
                }
                else{
                    $(document.querySelector('#authoriseId').closest('.checkbox-wrapper').querySelector('.error-checkbox')).css('display','block');
                }
            }

        });
    }
}

function backBtnClickEvent(){

    const backBtn = document.querySelector('.pick-slot-screen-two .back-form-btn');

    if(backBtn){
        backBtn.addEventListener('click', function (e) {
            e.preventDefault()
            $('.main-form-screen-one').css('display', 'block');
            $('.pick-slot-screen-two').css('display', 'none');
            otherCtaAnalytics(e);
        });
    }
}

function bookNowButtonClickEvent() {
    const booknowbtn = document.querySelector('#book-call-btn')
    if (booknowbtn) {
        booknowbtn.addEventListener('click', function (e) {
                e.preventDefault();

                var namevalue = document.querySelector(".brand-launch-form #nameinput").value;
                var nameParts = namevalue.split(' ');
                var firstName = nameParts[0];
                var lastName = nameParts.slice(1).join(' '); // Join the remaining parts as last name
                var mobilevalue = document.querySelector(".brand-launch-form #mobileinput").value;
                var gendervalue = document.querySelector('.gender-box-main-container .radio.active .r-value').textContent.trim();

                var askdatevalue = document.querySelector(".pick-slot-screen-two #caldate-timeSlot").value;
                var timeSlotTime = document.querySelector('.pick-slot-call .select.bookTime').placeholder;

                let clientData = {

                    'firstname': firstName,
                    'lastname': lastName,
                    'mobileno': mobilevalue,
                    'gender': gendervalue,
                    'date': askdatevalue,
                    'time': timeSlotTime
                }

                let identifer = 'timeSlot';
                getCallBackButtonsHeader(askdatevalue, timeSlotTime);
                callTokenizationCreateCaseApi(clientData, identifer);
        });

    }

}

function crossIconFunctionalityEvents() {
    var crossIcons = $('.main-form-screen-one .brand-launch-form .input-div .right-icon-place');
    var inputFields = $('.main-form-screen-one .brand-launch-form .input-div .brand-launch-form-input');



    crossIcons.on('click', function (event) {
        var inputWrapper = $(event.target).closest('.input-div');
        inputWrapper.find('input').val('');
        inputWrapper.find('input').removeClass('error-active');
        inputWrapper.find('.error-txt').text('');
        $(this).hide();




    });

    inputFields.on('input', function (event) {
        var crossIcon = $(event.target).closest('.input-div').find('.right-icon-place');
        if (crossIcon.length) {
            if ($(event.target).val().trim() !== '') {
                crossIcon.show();
            } else {
                crossIcon.hide();
            }
        }
    });
}