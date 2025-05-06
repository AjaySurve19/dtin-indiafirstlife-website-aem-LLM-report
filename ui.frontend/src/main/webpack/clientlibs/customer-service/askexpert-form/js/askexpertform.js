import { callTokenizationCreateCaseApi } from "./api";
import { isFormValid } from "../../../navigationifl/header/js/validation";
import { bookCallButtonHeader, getCallBackButtonsHeader } from "../js/analytics";
import { resetDatepicker, formatDate } from "../../../customer-service/ask-expert/js//ask-expert"

document.addEventListener('DOMContentLoaded', function () {
    // genderSelectionEvent();
    crossIconFunctionalityEvents();
    togglePopupVisibility();
    timesslotbtnevent();
    bookSlotButtonClickEvent();
    bookNowButtonClickEvent();
    CrossFormIcon();
    requestTypeSelection();
});


function genderSelectionEvent(container) {
    const genderDivs = container.querySelectorAll('.gender div');
    genderDivs.forEach(div => {
        div.addEventListener('click', function () {
            // Remove the 'selected' class from all elements within the same container
            genderDivs.forEach(div => {
                div.classList.remove('selected');
            });

            // Add the 'selected' class to the clicked element
            this.classList.add('selected');

            // Retrieve the selected gender
            const selectedGender = this.textContent.trim().toLowerCase();
            console.log('Selected gender:', selectedGender);
            // Add your logic here, like updating a form field or performing other actions
        });
    });
}

// Usage example:
// Assuming you have multiple containers with class 'gender-container' containing gender options
document.querySelectorAll('.gender-opt').forEach(container => {
    genderSelectionEvent(container);
});



// cross functionality

/* Input cross icon funtionality */
function crossIconFunctionalityEvents() {
    var crossIcons = $('.askexpert-formsection .name-wrapper .right-icon-place');
    var inputFields = $('.askexpert-formsection .name-wrapper input');



    crossIcons.on('click', function (event) {
        var inputWrapper = $(event.target).closest('.name-wrapper');
        inputWrapper.find('input').val('');
        inputWrapper.find('input').removeClass('error-active');
        inputWrapper.find('.error-txt').text('');
        $(this).hide();




    });

    inputFields.on('input', function (event) {
        var crossIcon = $(event.target).closest('.name-wrapper').find('.right-icon-place');
        if (crossIcon.length) {
            if ($(event.target).val().trim() !== '') {
                crossIcon.show();
            } else {
                crossIcon.hide();
            }
        }
    });
}

function togglePopupVisibility() {
    const closeButton = document.querySelector('.desk-close-btn');
    const closeButtonmob = document.querySelector('.mob-close');
    const popupBackground = document.querySelector('.askexpert-formbg');

    // Check if either close button exists and if popupBackground exists
    if ((closeButton || closeButtonmob) && popupBackground) {
        // Add click event listener to close buttons
        if (closeButton) {
            closeButton.addEventListener('click', function () {
                togglePopup();

            });
        }

        if (closeButtonmob) {
            closeButtonmob.addEventListener('click', function () {
                togglePopup();
            });
        }

        // Add click event listener to popupBackground to hide it when clicked outside the form
        popupBackground.addEventListener('click', function (event) {
            if (event.target === popupBackground && !event.target.classList.contains('askexpert-form')) {
                togglePopup();
            }
        });
    }

    // Function to toggle popup visibility
    function togglePopup() {
        popupBackground.style.display = popupBackground.style.display === 'none' ? 'block' : 'none';
        document.querySelector('body').style.overflow = document.querySelector('body').style.overflow === 'hidden' ? 'auto' : 'hidden';
        const firstGenderOption = document.querySelector('#myForm .gender-opt .gender div:first-child');
        const selectedGenderOption = document.querySelector('#myForm .gender-opt .selected');
        if (!selectedGenderOption || selectedGenderOption !== firstGenderOption) {
            if (selectedGenderOption) {
                selectedGenderOption.classList.remove('selected');
            }
            firstGenderOption.classList.add('selected');
        }
    }
}

function timesslotbtnevent() {

    const timeslotBtn = document.querySelector('.timeslot-btn');
    const askExpertPopup = document.querySelector('.askexpert-open');
    const askExpertFormbg = document.querySelector('.askexpert-formbg');

    if (timeslotBtn) {
        timeslotBtn.addEventListener('click', function (e) {
            if ($('#caldate-timeSlot').length > 0) {
                $('#caldate-timeSlot').val(formatDate(new Date()));
            }
            e.preventDefault()
            // Check if askExpertPopup is initially hidden
            var form = $(event.target).closest('.askexpert-formsection');
            var formValidation = isFormValid(form);
            if (formValidation) {

                if (getComputedStyle(askExpertPopup).display === 'none') {
                    askExpertPopup.style.display = 'block'; // Show askExpertPopup
                    askExpertFormbg.style.display = 'none'; // Hide askExpertFormbg
                    askExpertPopup.setAttribute("data-header-cta", "yes")
                } else {
                    askExpertPopup.style.display = 'none'; // Hide askExpertPopup
                    askExpertFormbg.style.display = 'flex'; // Show askExpertFormbg
                }

            }

        });
    }
}

function bookSlotButtonClickEvent() {
    const bookSlotBtn = document.querySelector('.bookslot-btn');

    if (bookSlotBtn) {
        bookSlotBtn.addEventListener('click', function (e) {
            e.preventDefault();

            var form = $(event.target).closest('.askexpert-formsection');
            var formValidation = isFormValid(form);
            if (formValidation) {
                if (document.querySelector('.iflloader-section') != '' && document.querySelector('.iflloader-section') != null) {
                    document.querySelector('.iflloader-section').style.display = "block";

                }

                var namevalue = document.querySelector("#nameinput").value;
                var nameParts = namevalue.split(' ');
                var firstName = nameParts[0];
                var lastName = nameParts.slice(1).join(' '); // Join the remaining parts as last name
                var mobilevalue = document.querySelector("#mobileinput").value;
                var gendervalue = document.querySelector('.gender-opt .gender .selected p').textContent;
                bookCallButtonHeader(e.currentTarget.innerText.trim(), mobilevalue, gendervalue);
                console.log(namevalue, mobilevalue, gendervalue)

                let clientData = {

                    'firstname': firstName,
                    'lastname': lastName,
                    'mobileno': mobilevalue,
                    'gender': gendervalue,
                    'comment': 'Urgent Urgent Urgent'

                }

                let identifer = 'bookCall';

                callTokenizationCreateCaseApi(clientData, identifer);
            }

        });
    }
}

function bookNowButtonClickEvent() {
    const booknowbtn = document.querySelector('#book-now-btn')
    if (booknowbtn) {
        booknowbtn.addEventListener('click', function (e) {
            const askExpertPopup = document.querySelector('.askexpert-open');
            if (askExpertPopup.hasAttribute("data-header-cta")) {
                e.preventDefault();

                var namevalue = document.querySelector("#nameinput").value;
                var nameParts = namevalue.split(' ');
                var firstName = nameParts[0];
                var lastName = nameParts.slice(1).join(' '); // Join the remaining parts as last name


                var mobilevalue = document.querySelector("#mobileinput").value;
                var gendervalue = document.querySelector('.gender-opt .gender .selected p').textContent;
                var askdatevalue = document.querySelector("#caldate-timeSlot").value;
                var timeSlotTime = document.querySelector('.select.bookTime').placeholder;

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
            }
        });

    }

}


function CrossFormIcon() {
    const selectedGenderOption = document.querySelector('.askexpert-form .askexpert-formsection .gender-opt .selected');
    const firstGenderOption = document.querySelector('.askexpert-form .askexpert-formsection .gender-opt .gender div:first-child');

    if (!selectedGenderOption || selectedGenderOption !== firstGenderOption) {
        if (selectedGenderOption) {
            selectedGenderOption.classList.remove('selected');
        }
        firstGenderOption.classList.add('selected');
    }
}

document.addEventListener('DOMContentLoaded', function () {
    const deskCloseBtn = document.querySelector('.desk-close-btn');
    if (deskCloseBtn) {
        deskCloseBtn.addEventListener('click', CrossFormIcon);
    }
});




function resetGenderHeader() {
    const firstGenderOption = document.querySelector('.askexpert-form .askexpert-formbg .askexpert-form .askexpert-formsection .gender-opt .gender div:first-child');
    const selectedGenderOption = document.querySelector('.askexpert-form .askexpert-formbg .askexpert-form .askexpert-formsection .gender-opt .selected');

    // Reset gender selection
    if (!selectedGenderOption || selectedGenderOption !== firstGenderOption) {
        if (selectedGenderOption) {
            selectedGenderOption.classList.remove('selected');
        }
        firstGenderOption.classList.add('selected');
    }
    resetDatepicker();
    if ($('#caldate-timeSlot').length > 0) {
        $('#caldate-timeSlot').val(formatDate(new Date()));
    }
}
// Function to update time slots based on date input
function updateTimeSlots(inputValue) {
    if (inputValue != "") {
        let dateParts = inputValue.split('/');
        let formattedDate = new Date(dateParts[2], dateParts[1] - 1, dateParts[0]);
        var currenttimestamp = new Date();
        currenttimestamp.setHours(0, 0, 0, 0);
        $('.book-slot input').each(function () {
            let bookTime = $(this).attr('placeholder');
            if (formattedDate <= currenttimestamp) {
                if (addClassToTimeSlots(bookTime, formattedDate.toDateString())) {
                    // console.log(`${bookTime} has expired.`);
                    $(this).addClass('expired-time');
                    $(this).removeClass('select');
                    $(this).prop('disabled', true);
                    if (formattedDate < currenttimestamp) {
                        $('.datecal-wrapper .error-txt').html('select proper date');
                        if ($('.askexpert-open .datecal-wrapper .error-txt').text() != '') {
                            $('.askexpert-open .datecal-wrapper input').addClass("error-active")
                        }
                    }
                } else {
                    // console.log(`${bookTime} is within the current hour.`);
                    $(this).removeClass('expired-time');
                    $(this).prop('disabled', false);
                    // jQuery code to set inner HTML of error-txt class


                }
            } else {
                $('.book-slot input').removeClass('expired-time');
                $('.book-slot input').prop('disabled', false);
                $('.datecal-wrapper .error-txt').html('');
                $('.askexpert-open .datecal-wrapper input').removeClass("error-active");
            }
        })
        let selectone = false;
        $('.book-slot input').each(function () {
            if (selectone == false) {
                if (!$(this).hasClass('expired-time')) {
                    $(this).addClass('select');
                    selectone = true;
                }
            }
        })
    }
    else {
        $('.book-slot input').addClass('expired-time');
        $('.book-slot input').prop('disabled', true);
        if ($('.datecal-wrapper .error-txt').text() != '') {
            $('.datecal-wrapper input').addClass("error-active")
        }
        $('#book-now-btn').removeAttr('disabled');
        $('#book-now-btn').css('opacity', '');
    }
}
// Attach event listener to closeThankYouBtn elements   
const closeThankYouBtns = document.querySelectorAll('.askexpert-form .askexpert-formbg .askexpert-form .desk-close-btn');
closeThankYouBtns.forEach(button => {
    button.addEventListener('click', resetGenderHeader);
});

// Attach event listener to thankyoupopclosedesk elements
const thankyoupopclosedesk = document.querySelectorAll('.popup-thankyou .popup-thankyou-section .cross-img-popup');
thankyoupopclosedesk.forEach(button => {
    button.addEventListener('click', resetGenderHeader);
});

function requestTypeSelection(){
    let reqSelector=document.querySelectorAll(".askexpert-form .gender-opt [data-request-key]");
    $(`.askexpert-formsection [data-req-key]`).css("display","none");
    $(`.askexpert-formsection [data-req-key =${document.querySelector(".askexpert-form .gender-opt [data-request-key].selected").dataset.requestKey}]`).css("display","");
    reqSelector.forEach(function (elem) {
        elem.addEventListener("click",function(event){
            $(`.askexpert-formsection [data-req-key]`).css("display","none");
            $(`.askexpert-formsection [data-req-key =${event.currentTarget.dataset.requestKey}]`).css("display","");
        });
    });
}