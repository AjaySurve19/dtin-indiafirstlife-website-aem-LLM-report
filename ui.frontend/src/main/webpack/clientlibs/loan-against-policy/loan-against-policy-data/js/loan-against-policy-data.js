document.addEventListener('DOMContentLoaded', function () {
    crossIconFunctionalityEvents();
});



// cross functionality

/* Input cross icon funtionality */
function crossIconFunctionalityEvents() {
    var crossIcons = document.querySelectorAll('cancel-buttn.loan-policy-data-form .input_wrapper .input-field-flex .right-icon-place');
    var inputFields = document.querySelectorAll('.loan-policy-data-form .input_wrapper .input-field-wrapper input,.placeanddate .input_wrapper .place-input-wrap .input-field-wrapper input');

    crossIcons.forEach(function(crossIcon) {
        crossIcon.addEventListener('click', function(event) {
            var inputWrapper = event.target.closest('.input_wrapper .input-field-flex');
            inputWrapper.querySelector('input').value = '';
            inputWrapper.querySelector('input').classList.remove('error-active');
            inputWrapper.parentElement.querySelector('.error-txt').textContent = '';
            this.style.display = 'none';
        });
    });

    inputFields.forEach(function(inputField) {
        inputField.addEventListener('input', function(event) {
            var crossIcon = event.target.closest('.input_wrapper .input-field-flex,.placeanddate .input_wrapper .place-input-wrap .input-field-wrapper').querySelector('.right-icon-place');
            if (crossIcon) {
                if (event.target.value.trim() !== '') {
                    crossIcon.style.display = 'block';
                } else {
                    crossIcon.style.display = 'none';
                }
            }
        });
    });
}

