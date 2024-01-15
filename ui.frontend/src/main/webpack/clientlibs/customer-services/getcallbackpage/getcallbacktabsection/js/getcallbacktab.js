import { isFormValid } from "../../../../navigationifl/header/js/validation";

$(document).ready(function () {
    var currentDate = new Date();

    var airDatepicker = new AirDatepicker('#datecalender', {
        position({ $datepicker, $target, $pointer, done }) {
            let popper = Popper.createPopper($target, $datepicker, {
                placement: 'bottom',
                modifiers: [
                    {
                        name: 'flip',
                        options: {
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
            });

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
            timeFormat: 'hh:mm aa',
            firstDay: 0
        },
        maxDate: currentDate,
    });

    airDatepicker.init();

    $('.submit-feedback-btn').on('click', function (event) {
        var form = $(event.target).closest('.getcallback-tab-section');
        console.log(form);

        var formValidation = isFormValid(form);
        if (formValidation) {
            $('.popup-thankyou').css('display', 'block');
            $('body').css('overflow', 'hidden');
        } else {
            console.log("Form is not valid");
        }
    });

    $('#close-thank-you').on('click', function () {
        $('.popup-thankyou').css('display', 'none');
        $('body').css('overflow', 'auto');
    });
});


//book time slot
const popup = document.getElementById('askopenpopup');
const closeBtn = document.getElementById('askclosepopup');
const timeSlotBtn = document.querySelector('#boottimeslot');

timeSlotBtn.addEventListener('click', function (event) {
    event.preventDefault(); // Prevent the default form submission behavior
    var form = $(event.target).closest('.getcallback-tab-section');

    var formValidation = isFormValid(form);
    if (formValidation) {
      popup.style.display = 'block';
      document.body.style.overflow = 'hidden'
    }// Disable scrolling
});

closeBtn.addEventListener('click', function () {
    popup.style.display = 'none';
    document.body.style.overflow = 'auto'; // Enable scrolling
});

popup.addEventListener('click', function (event) {
    if (event.target === popup) {
        popup.style.display = 'none';
        document.body.style.overflow = 'auto'; // Enable scrolling
    }
});
