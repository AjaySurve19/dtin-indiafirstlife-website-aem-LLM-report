import { isFormValid } from "../../../navigationifl/header/js/validation";
import { callTokenizationGetCustomerDetails, callGetCustomerDetailsApi } from './api';
document.addEventListener('DOMContentLoaded', function () {

    crossIconFunctionalityEvents();
    submitButtonClickEvent();
});

function crossIconFunctionalityEvents() {
    var crossIcons = $('.input_wrap .right-icon-place');
    var inputFields = $('.left_side_inputs_wrap input');

    crossIcons.on('click', function (event) {
        var inputWrapper = $(event.target).closest('.input_wrap');
        inputWrapper.find('input').val('');
        inputWrapper.find('input').removeClass('error-active');
        inputWrapper.find('.error-txt').text('');
        $(this).hide();
    });

    inputFields.on('input', function (event) {
        var crossIcon = $(event.target).closest('.input_wrapper').find('.right-icon-place');
        if ($(event.target).val().trim() !== '') {
            crossIcon.show();
        } else {
            crossIcon.hide();
        }
    });
}




document.addEventListener('DOMContentLoaded', function () {
    var currentDate = new Date();
    if (document.querySelector('#cal-inp')) {
        var airDatepicker = new AirDatepicker('#cal-inp', {
            position({ $datepicker, $target, $pointer, done }) {
                let popper = Popper.createPopper($target, $datepicker, {
                    placement: 'bottom',
                    modifiers: [
                        {
                            name: 'flip',
                            options: {
                                // fallbackPlacements: ['top', 'bottom'],
                                padding: {
                                    top: 10
                                },
                                'z-index': 200
                            }
                        },
                        {
                            name: 'offset',
                            options: {
                                offset: [0, 10]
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
            }, onSelect({ date, formattedDate, datepicker }) {
                if (document.querySelector(".calender-wrapper input").classList.contains("error-active")) {
                    document.querySelector(".calender-wrapper input").classList.remove("error-active");
                    document.querySelector(".calender-wrapper span").innerHTML = '';
                }
            },
            autoClose: true,
            // buttons: ['today', 'clear'],
            locale: {
                days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                daysMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
                months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
                monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                // today: 'Today',
                // clear: 'Clear',
                dateFormat: 'dd/MM/yyyy',
                timeFormat: 'hh:mm aa',
                firstDay: 0
            },
            maxDate: currentDate,
        });
        airDatepicker.init();
    }

    var dateInput = document.getElementById('cal-inp');
    if (dateInput) {
        dateInput.addEventListener('input', function () {
            var inputValue = dateInput.value.trim();
            var inputWrapper = dateInput.closest('.input_wrapper .calender-wrap');
            var errorSpan = inputWrapper.querySelector('.error-txt');

            if (inputValue !== '') {
                inputWrapper.classList.remove('error-active');
                errorSpan.innerHTML = ''; // Set inner HTML to null
            }
        });
    }

});


function submitButtonClickEvent() {
    const sendOtpButton = document.querySelector(".submit_button");
    if (sendOtpButton)
        sendOtpButton.addEventListener("click", function (event) {
            event.preventDefault();

            var form = $(this).parent().find('.input_wrapper');
            var formvaldation = isFormValid(form);

            if (formvaldation) {
                callTokenizationGetCustomerDetails()
                    .then(function (resp) {
                        callGetCustomerDetailsApi(resp).then(function (res) {
                            console.log(res);
                            let data = JSON.stringify({ "policyno": $('.policyNumber').val().trim(), "identifier": "CP" })
                            let encryptData = aes.encrypt(secretKey, data);
                            let pathLink = $('.pathLink').val().trim();
                            window.location.href = `${pathLink}.html?` + encryptData
                        }).catch(function (error) {
                            console.log(error);
                        })
                    })
                    .catch(function (error) {
                        console.error('Error:', error);
                    });
            }
        });
}

document.addEventListener('DOMContentLoaded', function() {
    const mobileNumberInput = document.querySelector('.mobileip');
    
    mobileNumberInput.addEventListener('input', function() {
      // Remove non-numeric characters from the input value
      let inputValue = mobileNumberInput.value.replace(/\D/g, '');
      // Update the input value with only numeric characters
      mobileNumberInput.value = inputValue;
    });
  });