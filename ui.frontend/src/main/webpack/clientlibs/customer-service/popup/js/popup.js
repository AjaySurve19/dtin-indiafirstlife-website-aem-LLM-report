// popup
// const popup = document.getElementById('askopenpopup');
// const closeBtn = document.getElementById('askclosepopup');
// const timeSlotBtn = document.querySelector('#bookslotbtn');
// if (timeSlotBtn != null) {
//     timeSlotBtn.addEventListener('click', function (event) {
//         event.preventDefault(); // Prevent the default form submission behavior
//         popup.style.display = 'block';
//         document.body.style.overflow = 'hidden'; // Disable scrolling
//     });
// }

// closeBtn.addEventListener('click', function () {
//     popup.style.display = 'none';
//     document.body.style.overflow = 'auto'; // Enable scrolling
// });

// popup.addEventListener('click', function (event) {
//     if (event.target === popup) {
//         popup.style.display = 'none';
//         document.body.style.overflow = 'auto'; // Enable scrolling
//     }
// });


// slot-booking click 
document.addEventListener('DOMContentLoaded', function () {
    calenderInitaializeBookTimePopup();
    bookTimeSlotsEvent();
    closeBookTimePopupEvent();
    /* bookCallButtonEvent(); */
});

/* Calender Start */
function calenderInitaializeBookTimePopup() {
    var currentDate = new Date();
    if (document.querySelector('#caldate')) {
        var airDatepickers = new AirDatepicker('#caldate', {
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
            minDate: currentDate,
            onSelect: function (formattedDate, date, inst) {
                if (formattedDate != '') {
                    document.querySelector(".datecal-wrapper input").classList.remove("error-active");
                    document.querySelector(".datecal-wrapper span").innerHTML = '';
                }
            }
        });
        airDatepickers.init();
    }
}
/* Calender End */

/* Book Time Slots Start */
function bookTimeSlotsEvent() {
    const bookTimeSlots = document.querySelectorAll('.book-slot .bookTime');
    bookTimeSlots.forEach(function (div) {
        div.addEventListener('click', function () {
            /* Remove the 'selected' class from all elements */
            bookTimeSlots.forEach(function (div) {
                div.classList.remove('select');
            });

            /* Add select to clicked slot */
            this.classList.add('select');
            document.querySelector(".ask-popup .bookslot-error").innerText = "";
            /* Enable Book Call Button */
            /* var bookCallButton = document.querySelector('.askexpert-open #book-now-btn');
            if(bookCallButton.disabled){
                bookCallButton.disabled = false;
            } */
        });
    });
}
/* Book Time Slots End */

/* book a call btn popup Start */
/* function bookCallButtonEvent() {
    const getcallBtn = document.getElementById('book-now-btn');
    const closeThankYouBtn = document.getElementById('close-thank-you');
    const thankYouPopup = document.querySelector('.popup-thankyou');
    var closeBookcall = document.getElementById('askopenpopup');


    getcallBtn.addEventListener('click', function (event) {
        event.preventDefault();

        thankYouPopup.style.display = 'block';
        closeBookcall.style.display = 'none';
        document.body.style.overflow = 'hidden';
    });

    closeThankYouBtn.addEventListener('click', function () {
        thankYouPopup.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
} */
/* book a call btn popup End */

/* Book Time Popup Close Button Click Start */
function closeBookTimePopupEvent() {
    const closeBookTimeSlotPopupBtn = document.getElementById('askclosepopup');
    const bookTimeSlotPopup = document.getElementById('askopenpopup');
    
    if (closeBookTimeSlotPopupBtn) {
        closeBookTimeSlotPopupBtn.addEventListener('click', function () {
            bookTimeSlotPopup.style.display = 'none';
            document.body.style.overflow = 'auto'; // Enable scrolling
            /* clear inputs Book a time Popup */
           // clearBookTimePopupValues();
            $('#air-datepicker-global-container').removeClass('z-index-max');

        });
    }

    /* Book Time Popup outside Click close popup Start */
    // if (bookTimeSlotPopup) {
    //     bookTimeSlotPopup.addEventListener('click', function (event) {
    //         if (event.target === bookTimeSlotPopup) {
    //             bookTimeSlotPopup.style.display = 'none';
    //             document.body.style.overflow = 'auto'; // Enable scrolling

    //         }
    //     });
    // }
}

/* Close Book Time Popup */
export function closeBookTimePopup() {
    var closeBookcall = document.getElementById('askopenpopup');
    closeBookcall.style.display = 'none';
    document.body.style.overflow = 'hidden';
    /* clear inputs Book a time Popup */
    clearBookTimePopupValues();
}
/* clear popup values function */
export function clearBookTimePopupValues() {
    var bookTimePopupInputs = document.querySelectorAll('.askexpert-open input');
    if (bookTimePopupInputs.length > 0) {
        bookTimePopupInputs.forEach(function (eachInput) {
            if (eachInput.type != 'submit') {
                eachInput.value = '';
                if (eachInput.classList.contains("error-active")) {
                    eachInput.classList.remove('error-active');
                }
                if (eachInput.classList.contains("select")) {
                    eachInput.classList.remove('select');
                }
            }
            if (eachInput.classList.contains('datecal')) {
                if (eachInput.closest('.datecal-wrapper').querySelector('.error-txt') && (eachInput.closest('.datecal-wrapper').querySelector('.error-txt')).innerText != '') {
                    (eachInput.closest('.datecal-wrapper').querySelector('.error-txt')).innerText = '';
                }
            }
        });
    }
    if (document.querySelector(".ask-popup .bookslot-error")) {
        document.querySelector(".ask-popup .bookslot-error").innerText = "";
    }
}

/* timeslot selection validation */
export function selectTimeSlotValidation() {
    let count = 0;
    document.querySelectorAll('.book-slot .bookTime').forEach(function (div) {
        if (div.classList.contains("select")) {
            count++;            
        }        
    });
    if (count == 0) {
        document.querySelector(".ask-popup .bookslot-error").innerText = "Please select the time slot";
        return false;
    }

    return true;
}
