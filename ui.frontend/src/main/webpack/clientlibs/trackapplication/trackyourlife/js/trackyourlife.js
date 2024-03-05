import { isFormValid } from "../../../navigationifl/header/js/validation";
import { callGetApplicationApi, callTokenizationGetEmailMobileApi, callGetEmailMobileApi } from "./api";
import { getApplicationResp } from "./biz";


document.addEventListener('DOMContentLoaded', function () {

    crossIconFunctionalityEvents();
});

// calender
document.addEventListener('DOMContentLoaded', function () {
    var currentDate = new Date();
    var dateInputs = document.querySelectorAll('.date-ip');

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
                var calenderInput = datepicker.$datepicker.closest('.calender-wrapper').find('input')[0];
                var errorSpan = datepicker.$datepicker.closest('.calender-wrapper').find('span')[0];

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




//tab-functionality
// document.addEventListener('DOMContentLoaded', function () {
//     var trackTabs = document.querySelectorAll('.tracktab');

//     $('.tracktab-form .wrapper').eq(1).removeClass('dsp-none');

//     trackTabs.forEach(function (tab) {
//         tab.addEventListener('click', function (event) {
//             // Remove background color and font color from all tabs
//             $('.wrapper').addClass('dsp-none');
//             $(`#${$(this).data('tab')}`).removeClass('dsp-none');

//             $(".appno-input").removeClass('error-active');
//             $(".appno-input").html('');
//             $(".appNo-wrap span").html("");
//             // $(".right-icon-place").css("display", "none");

//             trackTabs.forEach(function (tab) {
//                 tab.style.backgroundColor = '#ffffff'; // Reset background color
//                 tab.style.color = '#221F20'; // Reset font color
//             });

//             // Set background color and font color for the clicked tab
//             event.target.style.backgroundColor = '#E4F5FC';
//             event.target.style.color = '#19417A';
//         });
//     });
// });

document.addEventListener('DOMContentLoaded', function () {
    var trackTabs = document.querySelectorAll('.tracktab');

    trackTabs.forEach(function (tab) {
        tab.addEventListener('click', function (event) {

            document.querySelectorAll(".wrapper .appno-input").forEach(function (inputvalue) {
                inputvalue.value = '';
            });

            document.querySelectorAll(".wrapper .date-ip").forEach(function (input) {
                input.value = '';
            });
            //remove all cross images from all tabs 
            document.querySelectorAll(".right-icon-place").forEach(function (icon) {
                icon.style.display = "none";
            });
            // Remove background color and font color from all tabs
            document.querySelectorAll('.wrapper').forEach(function (wrapper) {
                wrapper.classList.add('dsp-none');
            });
            document.getElementById(this.getAttribute('data-tab')).classList.remove('dsp-none');

            document.querySelectorAll(".appno-input , .date-ip").forEach(function (input) {
                input.classList.remove('error-active');
                input.value = '';
            });

            document.querySelectorAll(".appNo-wrap span").forEach(function (span) {
                span.innerHTML = '';
            });

            document.querySelectorAll(".date-wrap-cal span").forEach(function (spantext) {
                if (spantext.innerHTML.trim() !== '') {
                    spantext.innerHTML = '';
                }
            });
            trackTabs.forEach(function (tab) {
                tab.style.backgroundColor = '#ffffff'; // Reset background color
                tab.style.color = '#221F20'; // Reset font color
            });

            // Set background color and font color for the clicked tab
            event.target.style.backgroundColor = '#E4F5FC';
            event.target.style.color = '#19417A';
        });
    });
});




$(".log-in-btn").click(function (event) {


    var form = $(this).parent();
    var formvaldation = isFormValid(form);
    if (formvaldation) {
        console.log("logged IN")

        if ($('[data-tab="ApplicationTab"]:visible').length > 0) {

            callGetApplicationApi().then(function (res) {
                console.log(res);
                let applicationResData = res?.getPolicyDetailsResponse;
                getApplicationResp(applicationResData)

                // console.log(applicationResData);
            }).catch(function (error) {
                console.error(error);
            })

        } else if ($('[data-tab="emailTab"]:visible').length > 0) {

            callTokenizationGetEmailMobileApi().then(function (access_token) {
                console.log(access_token);

                callGetEmailMobileApi(access_token, 'email').then(function (res) {
                    console.log(res);
                    getApplicationResp(res);

                }).catch(function (error) {
                    console.error(error);
                })
            }).catch(function (error) {
                console.error(error);
            })

        } else if ($('[data-tab="mobileTab"]:visible').length > 0) {

            callTokenizationGetEmailMobileApi().then(function (access_token) {
                console.log(access_token);

                callGetEmailMobileApi(access_token, 'mobile').then(function (res) {
                    console.log(res);
                }).catch(function (error) {
                    console.error(error);
                })
            }).catch(function (error) {
                console.error(error);
            })

        }

    }

})



// cross functionality

/* Input cross icon funtionality */
function crossIconFunctionalityEvents() {
    var crossIcons = $('.appNo-wrap .right-icon-place, .search-btns-wrapper .policy-input-wrapper .right-icon-place');
    var inputFields = $('.tracktab-form .appNo-wrap input, .search-btns-wrapper .policy-input-wrapper input');

    crossIcons.on('click', function (event) {
        var inputWrapper = $(event.target).closest('.appNo-wrap, .policy-input-wrapper',);
        inputWrapper.find('input').val('');
        inputWrapper.find('input').removeClass('error-active');
        inputWrapper.find('.error-txt').text('');
        $(this).hide();
    });

    inputFields.on('input', function (event) {
        var crossIcon = $(event.target).closest('.appNo-wrap, .policy-input-wrapper').find('.right-icon-place');
        if (crossIcon.length) {
            if ($(event.target).val().trim() !== '') {
                crossIcon.show();
            } else {
                crossIcon.hide();
            }
        }
    });



}




