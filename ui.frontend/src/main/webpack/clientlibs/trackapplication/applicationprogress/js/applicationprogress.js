import { isFormValid } from "../../../navigationifl/header/js/validation";
document.addEventListener("DOMContentLoaded", function () {

    crossIconFunctionalityEvents();
});


// calender
document.addEventListener('DOMContentLoaded', function () {
    var currentDate = new Date();
    var dateInputs = document.querySelectorAll('.tab-calinput');

    dateInputs.forEach(function (dateInput) {
        var airDatepicker = new AirDatepicker(dateInput, {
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
            },
            onSelect({ date, formattedDate, datepicker }) {
                var calenderInput = datepicker.$datepicker.closest('.applical-wraper').find('input')[0];
                var errorSpan = datepicker.$datepicker.closest('.applical-wraper').find('span')[0];

                if (calenderInput.classList.contains("error-active")) {
                    calenderInput.classList.remove("error-active");
                    errorSpan.innerHTML = '';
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
    });
});

// airdatepicker z index 17 
document.addEventListener('DOMContentLoaded', function () {
    var datePickerContainer = document.querySelector('.air-datepicker-global-container');
    if (datePickerContainer) {
        datePickerContainer.style.zIndex = '17';
    }
});


//tab-functionality


document.addEventListener('DOMContentLoaded', function () {
    var trackTabs = document.querySelectorAll('.appli-tab');

    trackTabs.forEach(function (tab) {
        tab.addEventListener('click', function (event) {
            //hide all tabs data
            document.querySelectorAll('.form-wrapper').forEach(function (wrapper) {
                wrapper.classList.add('dsp-none');
            });
            document.getElementById(this.getAttribute('data-tab')).classList.remove('dsp-none');

            // Reset background color
            // Reset font color
            trackTabs.forEach(function (tab) {
                tab.style.backgroundColor = '#ffffff';
                tab.style.color = '#221F20';
            });
            event.target.style.backgroundColor = '#E4F5FC';
            event.target.style.color = '#00427E';

            //remove input value from all the inputs
            document.querySelectorAll(".input-label-wrap applical-wraper , .tab-input .tab-calinput").forEach(function (ipvalue) {
                ipvalue.value = '';
            });

            //remove error class  from all the inputs
            document.querySelectorAll(".tab-input , .tab-calinput").forEach(function (input) {
                input.classList.remove('error-active');
                input.value = '';
            });

            //remove span error mesg
            document.querySelectorAll(".input-label-wrap applical-wraper, span").forEach(function (span) {
                span.innerHTML = '';
            });
            // remove cross  icon 
            document.querySelectorAll(".right-icon-place").forEach(function (icon) {

                icon.style.display = "none";
            });

        });
    });
});




$(".login-btn").click(function (event) {
    var form = $(this).parent();
    var formValidation = isFormValid(form);

    if (formValidation) {
        console.log("logged IN")

    }
});


/* Input cross icon funtionality */
function crossIconFunctionalityEvents() {
    var crossIcons = $('.input-label-wrap .right-icon-place');
    var inputFields = $('.tab-form-section .input-label-wrap input');

    crossIcons.on('click', function (event) {
        var inputWrapper = $(event.target).closest('.input-label-wrap',);
        inputWrapper.find('input').val('');
        inputWrapper.find('input').removeClass('error-active');
        inputWrapper.find('.error-txt').text('');
        $(this).hide();
    });

    inputFields.on('input', function (event) {
        var crossIcon = $(event.target).closest('.input-label-wrap').find('.right-icon-place');
        if (crossIcon.length) {
            if ($(event.target).val().trim() !== '') {
                crossIcon.show();
            } else {
                crossIcon.hide();
            }
        }
    });



}

// cross icon functionality to close popup 

document.addEventListener('DOMContentLoaded', function () {
    var crossImages = document.querySelectorAll('.cross-img');

    crossImages.forEach(function (crossImg) {
        crossImg.addEventListener('click', function () {
            var applicationSection = document.querySelector('.application-none');
            applicationSection.style.display = 'none';
        });
    });
});



//application tracker btn functionality
document.addEventListener('DOMContentLoaded', function () {
    var applicationTracker = document.querySelector('.menu_sec .logo-href');
    var applicationSection = document.querySelector('.application-none');

    applicationTracker.addEventListener('click', function () {

        applicationSection.style.display = 'block';

    });
});

// on click of body pupup will close

document.addEventListener('DOMContentLoaded', function () {
    var applicationSection = document.querySelector('.application-main-section');
    var app = document.querySelector('.application-none');

    applicationSection.addEventListener('click', function (e) {
        // Check if the clicked element or any of its ancestors contain the 'application-progress' class
        if (e.target.closest('.application-progress')) {
            // If the 'application-progress' class is found, do nothing
            return;
        }

        // Hide the application section if it does not contain the 'application-progress' class
        app.style.display = 'none';
    });
});


