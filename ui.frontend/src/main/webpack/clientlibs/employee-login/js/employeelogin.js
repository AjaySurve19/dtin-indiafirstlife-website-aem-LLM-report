import { isFormValid } from "../../navigationifl/header/js/validation";
import { loginapi,loginToken } from "./api";

document.addEventListener('DOMContentLoaded', function () {
    crossIconFunctionalityEvents();
    employeeLoginFormValidation();

});



//CROSS ICON FUNCTIONALITY
function crossIconFunctionalityEvents() {
    var crossIcons = $('.loginformcomponent__rightsection .loginformcomponent__inputrightsection .right-icon-place');
    var inputFields = $('.loginformcomponent__rightsection .loginformcomponent__inputrightsection input');

    crossIcons.on('click', function (event) {
        var inputWrapper = $(event.target).closest('.loginformcomponent__rightsection .loginformcomponent__inputrightsection',);
        inputWrapper.find('input').val('');
        inputWrapper.find('input').removeClass('error-active');
        inputWrapper.find('.error-txt').text('');
        $(this).hide();
    });

    inputFields.on('input', function (event) {
        var crossIcon = $(event.target).closest('.loginformcomponent__rightsection .loginformcomponent__inputrightsection').find('.right-icon-place');
        if (crossIcon.length) {
            if ($(event.target).val().trim() !== '') {
                crossIcon.show();
            } else {
                crossIcon.hide();
            }
        }
    });

}

//FORM VALIDATION
function employeeLoginFormValidation() {
    var employeeLoginBtn = document.querySelector(".loginformcomponent #get-otp-btn");
    employeeLoginBtn.addEventListener('click', function (event) {
        document.querySelector(".loginformcomponent .loginformcomponent__rightsection .employeelogin-form-api-error").textContent = ' ';
        event.preventDefault(); // Prevent the default form submission behavior
        var form = $(event.target).closest('.loginformcomponent .loginformcomponent__rightsection');
        var formValidation = isFormValid(form);
        if (formValidation) {
            if (document.querySelector('.iflloader-section') != "") {
                document.querySelector('.iflloader-section').style.display = "block";

            }
            console.log(`VALID FORM!!!`);
            loginToken().then(function (access_token) {
                loginapi(access_token);
            });
        }
        else console.log(`INVALIDDDDDD!`)
    })

}