document.addEventListener('DOMContentLoaded', function () {
    calenderInitialization();
    closePopupEvent();    
});

function calenderInitialization(){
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
}

export function openThankYouPopup() {
    document.querySelector('.popup-thankyou').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closePopupEvent(){
    let closePopupIcon = document.getElementById('close-thank-you');
    closePopupIcon.addEventListener('click', function () {
        document.querySelector('.popup-thankyou').style.display = 'none';
        document.body.style.overflow = 'auto';
    });
}
