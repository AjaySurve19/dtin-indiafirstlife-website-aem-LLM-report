import { inputfieldInteraction } from '../../../analytics/js/data-layer';
document.addEventListener('DOMContentLoaded', function () {
    var firstExecution = true;
    var currentDate = new Date();
    if (document.querySelector('#dobInput')) {
        var airDatepicker = new AirDatepicker('#dobInput', {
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
                // datepicker.preventDefault();
                if (datepicker.$el.closest(".input_wrapper") && firstExecution) {
                    var fieldName = datepicker.$el.closest(".input_wrapper").querySelector(".input_label").innerText.trim();
                    var componentName = "claim banner form";
                    var productId = '';
                    inputfieldInteraction(fieldName, componentName, productId);
                    firstExecution = false;
                }
                else {
                    firstExecution = true;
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


$('.disclaimer .discard-img-wrapper .doc-image').click(function (e) {
    $(e.currentTarget).parent().parent().css("display", "none");
});

$(document).ready(function () {
    // Function to handle click events on life-assured-dropdown li elements
    function handleDropdownItemClick(element) {
        const $li = element;

        // Check if the clicked li has the disabled class
        if ($li.hasClass('disabled')) {
            // Remove the 'active' class
            $li.removeClass('active');

            // Remove the click event handler
            $li.off('click');
        } else {
            // Handle click logic for non-disabled items here
            console.log('Clicked on non-disabled item:', $li.text().trim());
        }
    }

    $('.claim-banner-form__main-container .life-assured li.disabled').each(function () {
        handleDropdownItemClick($(this))
    })

    // Select all elements with the disabled class that you want to disable click events on
    const disabledElements = document.querySelectorAll('.claim-banner-form__main-container .life-assured li.disabled');

    // Loop through each disabled element
    disabledElements.forEach(element => {
        // Disable click event on the element
        element.onclick = function (event) {
            event.preventDefault(); // Prevent default click behavior
            event.stopPropagation(); // Stop event propagation
            return false; // Prevent further execution
        };
    });

});
