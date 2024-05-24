import { isFormValid } from "../../../navigationifl/header/js/validation";


document.addEventListener('DOMContentLoaded', function () {
    crossIconFunctionalityEvents();
    genderdivfunctionality();
    showteasers();
    changeselectedtextcolor();
    changeclrtoblue();
    submitbtnfunctionality();

    const button = document.querySelector('.view-all-btn .cmp-button');
    const teasers = document.querySelectorAll('.wise-plan-teaser .cmp-teaser');
    teasers.forEach(teaser => {
        teaser.classList.add('show');
    });

    if (teasers.length > 3) {
        teasers.forEach((teaser, index) => {
            if (index >= 3) {
                teaser.classList.remove('show');
                teaser.classList.add('remove');
            }
        });
    }
});


// cross functionality

/* Input cross icon funtionality */
function crossIconFunctionalityEvents() {
    var crossIcons = $('.investform .no-code-wrapper .right-icon-place, .investform .name-wrapper .right-icon-place,.investform .emailip-wrapper .right-icon-place');
    var inputFields = $('.investform .name-wrapper input,.investform .no-code-wrapper input, .investform .emailip-wrapper input');

    crossIcons.on('click', function (event) {
        var inputWrapper = $(event.target).closest('.name-wrapper ,.mobnumber,.emailip-wrapper');
        inputWrapper.find('input').val('');
        inputWrapper.find('input').removeClass('error-active');
        inputWrapper.find('.error-txt').text('');
        $(this).hide();
    });

    inputFields.on('input', function (event) {
        var crossIcon = $(event.target).closest('.name-wrapper, .mobnumber,.emailip-wrapper').find('.right-icon-place');
        if (crossIcon.length) {
            if ($(event.target).val().trim() !== '') {
                crossIcon.show();
            } else {
                crossIcon.hide();
            }
        }
    });



}

//gender div functionality

function genderdivfunctionality() {
    const genderDivs = document.querySelectorAll('.investform .gender-container > div');

    // Add event listener to each div
    genderDivs.forEach(div => {
        div.addEventListener('click', function () {
            // Remove 'active' class from all divs
            genderDivs.forEach(div => {
                div.classList.remove('active');
            });

            // Add 'active' class to the clicked div
            this.classList.add('active');
        });
    });
}




function showteasers() {
    const button = document.querySelector('.view-all-btn .cmp-button');
    const teasers = document.querySelectorAll('.wise-plan-teaser .cmp-teaser');


    button.addEventListener('click', function () {

        if (button.textContent.trim() === 'Show Less') {
            teasers.forEach((teaser, index) => {
                if (index < 3) {
                    teaser.classList.remove('remove');
                    teaser.classList.add('show');
                } else {
                    teaser.classList.add('remove');
                    teaser.classList.remove('show');
                }
            });
            button.textContent = 'View More';
        } else {
            teasers.forEach((teaser, index) => {
                teaser.classList.remove('remove');
                teaser.classList.add('show');
            });
            button.textContent = 'Show Less';
        }

    });

}

function changeselectedtextcolor() {
    const selectedTexts = document.querySelectorAll('.dropdown_container .dropdown_wrap .selectedText');

    selectedTexts.forEach(selectedText => {
        if (selectedText.textContent.trim() === 'Select') {
            selectedText.classList.add('clrwhite'); // Add CSS class to change text color to red
        }
        else {
            selectedText.classList.remove('clrwhite');
        }
    });

}

function changeclrtoblue() {
    const selectedTexts = document.querySelectorAll('.dropdown_container .dropdown_wrap ul li');

    selectedTexts.forEach(selectedText => {
        selectedText.addEventListener('click', function (event) {
            var pSelectedDropdownValue = event.currentTarget.parentElement.previousElementSibling;
            pSelectedDropdownValue.classList.add('blueclr');
            pSelectedDropdownValue.classList.remove('clrwhite');
        });
    });
}

function submitbtnfunctionality() {
    var submitBtn = document.querySelector('.submit-btn');

    if (submitBtn) {
        submitBtn.addEventListener('click', function (event) {
            // Inside the event listener function, 'this' refers to the submit button element
            var form = $(this).closest('.investform').find('.input_wrapper');
            var formValidation = isFormValid(form);
            if (formValidation) {
                console.log("hello");
            }
        });
    }

}

