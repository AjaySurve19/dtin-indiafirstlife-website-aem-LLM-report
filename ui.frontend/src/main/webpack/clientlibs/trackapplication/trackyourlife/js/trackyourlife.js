// calender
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
});



//tab-functionality
document.addEventListener('DOMContentLoaded', function () {
    var trackTabs = document.querySelectorAll('.tracktab');

    $('.tracktab-form .wrapper').eq(1).removeClass('dsp-none');

    trackTabs.forEach(function (tab) {
        tab.addEventListener('click', function (event) {
            // Remove background color and font color from all tabs
            $('.wrapper').addClass('dsp-none');
            $(`#${$(this).data('tab')}`).removeClass('dsp-none');

            $(".appno-input").removeClass('error-active');
            $(".appno-input").html('');
            $(".appNo-wrap span").html("");
            // $(".right-icon-place").css("display", "none");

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




