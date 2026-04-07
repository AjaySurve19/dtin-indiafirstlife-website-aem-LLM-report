$(document).ready(function () {
    $("[data-validation]").on("input", function (event) {
        if (document.querySelector(".claim-banner-form__main-container .apierror") != null) {
            document.querySelector(".claim-banner-form__main-container .apierror").innerHTML = '';
        }
        var validation = $(this).attr("data-validation");
        if ($(event.currentTarget).is(':visible')) {
            validationobj[validation](event);
        }
    });
});

export function setmaxlength(fieldtype, inputfield) {
    switch (fieldtype) {
        case 'policyNumber':
            inputfield.setAttribute("maxlength", "8")
            break;
        case 'notificationNumber':
            inputfield.setAttribute("maxlength", "13")
            break;
        case 'claimNumber':
            inputfield.setAttribute("maxlength", "15")
            break;
        case 'clientID':
            inputfield.setAttribute("maxlength", "8")
            break;
        case 'applicationNumber':
            inputfield.setAttribute("maxlength", "9")
            break;
        case 'bankaccountNumber':
            inputfield.setAttribute("minlength", "9")
            inputfield.setAttribute("maxlength", "18")
            break;
    }
}
var arr;
export function isFormValid(form) {
    arr = [];
    form.find("[data-validation]").each(function (index, val) {
        if ($(this).is(':visible')) {
            $(this).trigger('input');
            var valid = $(this).parents().hasClass("valid");
            arr.push(valid);
        }
    });
    var formValid;
    if (arr.includes(false)) {
        formValid = false;
    } else {
        formValid = true;
    }
    if (formValid) {
        form.addClass("validForm");
        return true;
    } else {
        try {
            form.removeClass("validForm");
            return false;
        } catch (error) {
            console.error(error);
        }
    }
}

export var validationobj = {
    fullname: nameValidation,
    firstname: firstNameValidation,
    lastname: lastNameValidation,
    notEmpty: notEmptyValidation,
    mobileNo: mobileNumberValidation,
    policyNumber: policyNoValidation,
    groupPolicyNumber: groupPolicyNoValidation,
    notificationNumber: notificationNumberValidation,
    claimNumber: claimReferenceNoValidation,
    applicationNumber: applicationNoValidation,
    clientID: clientIDValidation,
    onlyAlpha: onlyAlphaValidation,
    alphanumberic: alphanumberic,
    emailaddressValidation: emailaddressValidation,
    panNumber: panCardValidation,
    bankaccountNumber: bankaccountNumberValidation,
    numericValidation: numericValidation,
    ageValidation:ageValidation,
    coialphanumberic: coialphanumberic,
    onlynumeric: onlynumeric,
    otpValidation: otpValidation,
    dobValidation: dobValidation,
    onlynumericMobile: onlynumericValidation,
    pincodeValidation: pincodeValidation,
    emailNew: emailaddressValidationNew,
    dobValidationGoals: dobValidationGoals,
    annualIncomeValidation: annualIncomeValidation,
    retirementdobValidationGoals: retirementdobValidationGoals,
};



// name validation

function nameValidation(event) {
    //GET ALL ELEMENTS
    // debugger
    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    var fvc = _obj.fvc;
    currentValue = _obj.value.replaceAll(/[^A-Za-z\s]/g, '').replaceAll(/(\..*?)\..*/g, '$1');
    event.currentTarget.value = currentValue;
    let pattern = /^[a-zA-Z]+ [a-zA-Z]+$/;
    if (currentValue !== "" && currentValue != undefined) {
        // if (currentValue.length < 3 || currentValue.length > 50) {
        //     $(currentElement).find(".error-txt").addClass("d-block");
        //     $(currentElement).find(".error-txt").removeClass("d-none");
        //     $(currentElement).find(".error-txt").text("Please enter valid name");
        //     fvc.querySelector("input").classList.add("error-active");
        //     fvc.classList.remove("valid");
        // } else 
        if (!pattern.test(currentValue.trimEnd())) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            if ($(currentElement).find('input').data('key')?.toLowerCase() == 'name') {
                $(currentElement).find(".error-txt").text("Please enter first name & last name");
            } else {
                $(currentElement).find(".error-txt").text("Please enter valid name");
            }
            fvc.querySelector("input").classList.add("error-active");
            fvc.classList.remove("valid");
        } else {
            $(currentElement).find(".error-txt").text("");
            $(currentElement).find(".error-txt").removeClass("d-block");
            fvc.querySelector("input").classList.remove("error-active");
            fvc.classList.add("valid");
        }
    } else {
        $(currentElement).find(".error-txt").addClass("d-block");
        if ($(currentElement).find('input').data('key')?.toLowerCase() == 'name') {
            $(currentElement).find(".error-txt").text("Please enter first name & last name");
        } else {
            $(currentElement).find(".error-txt").text("Please enter name");
        }
        fvc.querySelector("input").classList.add("error-active");
        fvc.classList.remove("valid");
    }
}

// first name validation

function firstNameValidation(event) {
    //GET ALL ELEMENTS
    // debugger
    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    var fvc = _obj.fvc;
    currentValue = _obj.value.replaceAll(/[^A-Za-z\s]/g, '').replaceAll(/(\..*?)\..*/g, '$1').replaceAll(/\s+/g, ' ');
    event.currentTarget.value = currentValue;
    if (currentValue == " ") {
        event.currentTarget.value = "";
    }
    var pattern = /^[a-zA-Z\s]+$/;
    if (currentValue !== "" && currentValue != undefined) {
        if (!pattern.test(currentValue)) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("Please enter valid first name");
            fvc.querySelector("input").classList.add("error-active");
            fvc.classList.remove("valid");
        } else {
            $(currentElement).find(".error-txt").text("");
            $(currentElement).find(".error-txt").removeClass("d-block");
            fvc.querySelector("input").classList.remove("error-active");
            fvc.classList.add("valid");
        }
    } else {
        $(currentElement).find(".error-txt").addClass("d-block");
        $(currentElement).find(".error-txt").text("Please enter first name");
        fvc.querySelector("input").classList.add("error-active");
        fvc.classList.remove("valid");
    }
}

// last name validation

function lastNameValidation(event) {
    //GET ALL ELEMENTS
    // debugger
    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    var fvc = _obj.fvc;
    currentValue = _obj.value.replaceAll(/[^A-Za-z\s]/g, '').replaceAll(/(\..*?)\..*/g, '$1').replaceAll(/\s+/g, ' ');
    event.currentTarget.value = currentValue;
    if (currentValue == " ") {
        event.currentTarget.value = "";
    }
    var pattern = /^[a-zA-Z\s]+$/;
    if (currentValue !== "" && currentValue != undefined) {
        if (!pattern.test(currentValue)) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("Please enter valid last name");
            fvc.querySelector("input").classList.add("error-active");
            fvc.classList.remove("valid");
        } else {
            $(currentElement).find(".error-txt").text("");
            $(currentElement).find(".error-txt").removeClass("d-block");
            fvc.querySelector("input").classList.remove("error-active");
            fvc.classList.add("valid");
        }
    } else {
        $(currentElement).find(".error-txt").addClass("d-block");
        $(currentElement).find(".error-txt").text("Please enter last name");
        fvc.querySelector("input").classList.add("error-active");
        fvc.classList.remove("valid");
    }
}


// application number validation

function applicationNoValidation(event) {

    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    var fvc = _obj.fvc;

    var pattern = /^[A-Z]{1}[0-9]{8,}$/;
    var letterpattern = /^[a-zA-Z]{1}/;
    if (currentValue !== "" && currentValue != undefined) {
        if (currentValue.length != 9) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("Please enter valid application number");
            fvc.querySelector("input").classList.add("error-active");
            fvc.classList.remove("valid");
        } else if (!letterpattern.test(currentValue)) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("First letter should be alphabet");
            fvc.querySelector("input").classList.add("error-active");
            fvc.classList.remove("valid");
        } else if (!pattern.test(currentValue)) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("Please enter valid application number");
            fvc.querySelector("input").classList.add("error-active");
            fvc.classList.remove("valid");
        } else {
            $(currentElement).find(".error-txt").text("");
            $(currentElement).find(".error-txt").removeClass("d-block");
            fvc.querySelector("input").classList.remove("error-active");
            fvc.classList.add("valid");
        }
    } else {
        $(currentElement).find(".error-txt").addClass("d-block");
        $(currentElement).find(".error-txt").text("Please enter valid application number");
        fvc.querySelector("input").classList.add("error-active");
        fvc.classList.remove("valid");
    }
}

// policy no validation

function policyNoValidation(event) {

    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    var fvc = _obj.fvc;

    // Remove non-numeric characters from the input value 
    var numericValue = currentValue.replaceAll(/[^0-9]/g, '').replaceAll(/(\..*?)\..*/g, '$1');
    event.currentTarget.value = numericValue;
    var pattern = /^[0-9]{8,}$/;
    if (currentValue !== "" && currentValue != undefined) {
        if (currentValue.length != 8) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("Field should contain 8 Numeric Characters");
            fvc.querySelector("input").classList.add("error-active");
            fvc.classList.remove("valid");
        } else if (!pattern.test(currentValue)) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("Field should contain 8 Numeric Characters");
            fvc.querySelector("input").classList.add("error-active");
            fvc.classList.remove("valid");
        } else {
            $(currentElement).find(".error-txt").text("");
            $(currentElement).find(".error-txt").removeClass("d-block");
            fvc.querySelector("input").classList.remove("error-active");
            fvc.classList.add("valid");
        }
    } else {
        $(currentElement).find(".error-txt").addClass("d-block");
        $(currentElement).find(".error-txt").text("Please enter valid policy number");
        fvc.querySelector("input").classList.add("error-active");
        fvc.classList.remove("valid");
    }
}

/* Policy Number Validation For group */
function groupPolicyNoValidation(event) {

    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    var fvc = _obj.fvc;

    currentValue = currentValue.replaceAll(/[^A-Za-z0-9]/g, '').replaceAll(/(\..*?)\..*/g, '$1');
    event.currentTarget.value = currentValue;
    var pattern = /^[A-Z]{1}[0-9]{7,}$/;
    var letterpattern = /^[a-zA-Z]{1}/;
    if (currentValue !== "" && currentValue != undefined) {
        if (currentValue.length != 8) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("Please enter valid policy number");
            fvc.querySelector("input").classList.add("error-active");
            fvc.classList.remove("valid");
        } else if (!letterpattern.test(currentValue)) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("First letter should be alphabet");
            fvc.querySelector("input").classList.add("error-active");
            fvc.classList.remove("valid");
        } else if (!pattern.test(currentValue)) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("Please enter valid policy number");
            fvc.querySelector("input").classList.add("error-active");
            fvc.classList.remove("valid");
        } else {
            $(currentElement).find(".error-txt").text("");
            $(currentElement).find(".error-txt").removeClass("d-block");
            fvc.querySelector("input").classList.remove("error-active");
            fvc.classList.add("valid");
        }
    } else {
        $(currentElement).find(".error-txt").addClass("d-block");
        $(currentElement).find(".error-txt").text("Please enter valid policy number");
        fvc.querySelector("input").classList.add("error-active");
        fvc.classList.remove("valid");
    }
}
//Not empty validation
function notEmptyValidation(event) {
    //GET ALL ELEMENTS
    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    currentValue = currentValue.replace(/\s/g, "");
    event.currentTarget.value = currentValue;
    var fvc = _obj.fvc;
    if (currentValue) {
        $(currentElement).find(".error-txt").text("");
        $(currentElement).find(".error-txt").removeClass("d-block");
        fvc.querySelector("input").classList.remove("error-active");
        fvc.classList.add("valid");
    } else {
        $(currentElement).find(".error-txt").addClass("d-block");
        $(currentElement).find(".error-txt").text("This field is required!");
        fvc.querySelector("input").classList.add("error-active");
        fvc.classList.remove("valid");
    }
}
// mobile number validation

function mobileNumberValidation(event) {
    // GET ALL ELEMENTS
    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    var fvc = _obj.fvc;

    // Remove non-numeric characters from the input value 
    var numericValue = currentValue.replaceAll(/[^0-9]/g, '').replaceAll(/(\..*?)\..*/g, '$1');
    event.currentTarget.value = numericValue;
    var pattern = /^[0]?[6789]\d{9}$/;

    if (numericValue !== "") {
        if (numericValue.length != 10 || !pattern.test(numericValue)) {
            if (event.target.id == "mobnumber") {
                $(currentElement).parent().find(".error-txt").addClass("d-block");
                $(currentElement).parent().find(".error-txt").text("Please enter a valid 10-digit mobile number");
                fvc.classList.remove("valid");
                fvc.classList.add("error-active");
            } else {
                $(currentElement).find(".error-txt").addClass("d-block");
                $(currentElement).find(".error-txt").text("Please enter a valid 10-digit mobile number");
                fvc.classList.remove("valid");
                fvc.querySelector("input").classList.add("error-active");
            }
        } else {
            if (event.target.id == "mobnumber") {
                $(currentElement).parent().find(".error-txt").text("");
                $(currentElement).parent().find(".error-txt").removeClass("d-block");
                fvc.classList.remove("error-active");
                fvc.classList.add("valid");
            } else {
                $(currentElement).find(".error-txt").text("");
                $(currentElement).find(".error-txt").removeClass("d-block");
                fvc.querySelector("input").classList.remove("error-active");
                fvc.classList.add("valid");
            }
        }
    }
    if (numericValue == "" && currentValue == "") {
        $(currentElement).find(".error-txt").addClass("d-block");
        $(currentElement).find(".error-txt").text("Please enter mobile number");
        fvc.classList.remove("valid");
        fvc.querySelector("input").classList.add("error-active");
    }
}

// Notification Number validation

function notificationNumberValidation(event) {

    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    var fvc = _obj.fvc;
    var pattern = /^[a-zA-Z]{1}[0-9]{12,}$/;
    var letterpattern = /^[a-zA-Z]{1}/;
    if (currentValue !== "" && currentValue != undefined) {
        if (!letterpattern.test(currentValue)) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("First letter should be alphabet");
            fvc.querySelector("input").classList.add("error-active");
            fvc.classList.remove("valid");
        } else if (currentValue.length != 13) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("Please enter valid Notification number");
            fvc.querySelector("input").classList.add("error-active");
            fvc.classList.remove("valid");
        }
        else if (!pattern.test(currentValue)) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("Please enter valid Notification number");
            fvc.querySelector("input").classList.add("error-active");
            fvc.classList.remove("valid");
        } else {
            $(currentElement).find(".error-txt").text("");
            $(currentElement).find(".error-txt").removeClass("d-block");
            fvc.querySelector("input").classList.remove("error-active");
            fvc.classList.add("valid");
        }
    } else {
        $(currentElement).find(".error-txt").addClass("d-block");
        $(currentElement).find(".error-txt").text("Please enter valid Notification number");
        fvc.querySelector("input").classList.add("error-active");
        fvc.classList.remove("valid");
    }
}


// ClientID validation

function clientIDValidation(event) {

    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    var fvc = _obj.fvc;

    var pattern = /^[0-9]{8,}$/;
    if (currentValue !== "" && currentValue != undefined) {
        if (currentValue.length != 8) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("Field should contain 8 Numeric Characters");
            fvc.querySelector("input").classList.add("error-active");
            fvc.classList.remove("valid");
        } else if (!pattern.test(currentValue)) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("Please enter valid Client ID");
            fvc.querySelector("input").classList.add("error-active");
            fvc.classList.remove("valid");
        } else {
            $(currentElement).find(".error-txt").text("");
            $(currentElement).find(".error-txt").removeClass("d-block");
            fvc.querySelector("input").classList.remove("error-active");
            fvc.classList.add("valid");
        }
    } else {
        $(currentElement).find(".error-txt").addClass("d-block");
        $(currentElement).find(".error-txt").text("Please enter valid Client ID");
        fvc.querySelector("input").classList.add("error-active");
        fvc.classList.remove("valid");
    }
}
// claim Reference validation

function claimReferenceNoValidation(event) {

    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    var fvc = _obj.fvc;

    var pattern = /^[A-Z]{2}[0-9]{13,}$/;
    var letterpattern = /^[a-zA-Z]{2}/;
    if (currentValue !== "" && currentValue != undefined) {
        if (currentValue.length != 15) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("Please enter valid claim reference number");
            fvc.querySelector("input").classList.add("error-active");
            fvc.classList.remove("valid");
        } else if (!letterpattern.test(currentValue)) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("First two letter should be alphabet");
            fvc.querySelector("input").classList.add("error-active");
            fvc.classList.remove("valid");
        } else if (!pattern.test(currentValue)) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("Please enter valid claim reference number");
            fvc.querySelector("input").classList.add("error-active");
            fvc.classList.remove("valid");
        } else {
            $(currentElement).find(".error-txt").text("");
            $(currentElement).find(".error-txt").removeClass("d-block");
            fvc.querySelector("input").classList.remove("error-active");
            fvc.classList.add("valid");
        }
    } else {
        $(currentElement).find(".error-txt").addClass("d-block");
        $(currentElement).find(".error-txt").text("Please enter valid claim reference number");
        fvc.querySelector("input").classList.add("error-active");
        fvc.classList.remove("valid");
    }
}

// Only Alpha validation

function onlyAlphaValidation(event) {
    //GET ALL ELEMENTS
    // debugger
    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    var fvc = _obj.fvc;

    currentValue = currentValue.trimStart().replaceAll(/[^A-Za-z\s]/g, '').replaceAll(/(\..*?)\..*/g, '$1');
    event.currentTarget.value = currentValue;
    var pattern = /^[a-z\d\-_\s]+$/i;
    if (currentValue !== "" && currentValue != undefined) {
        if (!pattern.test(currentValue)) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("This field is required!");
            fvc.classList.remove("valid");
            fvc.querySelector("input").classList.add("error-active");
        } else {
            $(currentElement).find(".error-txt").text("");
            $(currentElement).find(".error-txt").removeClass("d-block");
            fvc.querySelector("input").classList.remove("error-active");
            fvc.classList.add("valid");
        }
    } else {
        $(currentElement).find(".error-txt").addClass("d-block");
        $(currentElement).find(".error-txt").text("This field is required!");
        fvc.querySelector("input").classList.add("error-active");
        fvc.classList.remove("valid");
    }

    // if($(currentElement).find('input').attr("data-required") == "no" || $(currentElement).find('input').attr("data-required") == undefined){
    //     if (currentValue == '') {
    //         $(currentElement).find(".error-txt").removeClass("d-block");
    //         $(currentElement).find(".error-txt").text("");
    //         fvc.classList.add("valid");
    //         event.currentTarget.classList.remove("error-active");
    //     }
    // }
}

function alphanumberic(event) {
    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    var fvc = _obj.fvc;

    var pattern = /^[0-9a-zA-Z]+$/;
    if (currentValue !== "" && currentValue != undefined) {
        if (!pattern.test(currentValue)) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("Please enter valid alphanumeric values");
            fvc.classList.remove("valid");
            fvc.querySelector("input").classList.add("error-active");
        } else {
            $(currentElement).find(".error-txt").text("");
            $(currentElement).find(".error-txt").removeClass("d-block");
            fvc.querySelector("input").classList.remove("error-active");
            fvc.classList.add("valid");
        }
    } else {
        $(currentElement).find(".error-txt").addClass("d-block");
        $(currentElement).find(".error-txt").text("Please enter valid alphanumeric values");
        fvc.querySelector("input").classList.add("error-active");
        fvc.classList.remove("valid");
    }
}

function numericValidation(event) {

    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    var fvc = _obj.fvc;

    // Remove non-numeric characters from the input value 
    var numericValue = currentValue.replaceAll(/[^0-9]/g, '').replaceAll(/(\..*?)\..*/g, '$1');
    event.currentTarget.value = numericValue;
    var pattern = /^[0-9]{8,}$/;
    if (currentValue !== "" && currentValue != undefined) {
        if (currentValue.length != 14) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("Field should contain 14 Numeric Characters");
            fvc.querySelector("input").classList.add("error-active");
            fvc.classList.remove("valid");
        } else if (!pattern.test(currentValue)) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("Field should contain 14 Numeric Characters");
            fvc.querySelector("input").classList.add("error-active");
            fvc.classList.remove("valid");
        } else {
            $(currentElement).find(".error-txt").text("");
            $(currentElement).find(".error-txt").removeClass("d-block");
            fvc.querySelector("input").classList.remove("error-active");
            fvc.classList.add("valid");
        }
    } else {
        $(currentElement).find(".error-txt").addClass("d-block");
        $(currentElement).find(".error-txt").text("Please enter valid register number");
        fvc.querySelector("input").classList.add("error-active");
        fvc.classList.remove("valid");
    }
}

function ageValidation(event) {
    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    var fvc = _obj.fvc;

    // Remove non-numeric characters
    var numericValue = currentValue.replace(/[^0-9]/g, '');
    // Limit to 2 digits
    numericValue = numericValue.substring(0, 2);
    event.currentTarget.value = numericValue;

    // Validation
    if (numericValue === "") {
        $(currentElement).find(".error-txt")
            .removeClass("d-none")
            .addClass("d-block")
            .text("Please enter your age");
        fvc.querySelector("input").classList.add("error-active");
        fvc.classList.remove("valid");
    } else if (parseInt(numericValue, 10) > 99) {
        $(currentElement).find(".error-txt")
            .removeClass("d-none")
            .addClass("d-block")
            .text("Age must be between 0 and 99");
        fvc.querySelector("input").classList.add("error-active");
        fvc.classList.remove("valid");
    } else {
        $(currentElement).find(".error-txt")
            .removeClass("d-block")
            .addClass("d-none")
            .text("");
        fvc.querySelector("input").classList.remove("error-active");
        fvc.classList.add("valid");
    }
}


function onlynumericValidation(event) {

    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    var fvc = _obj.fvc;

    // Remove non-numeric characters from the input value 
    var numericValue = currentValue.replaceAll(/[^0-9]/g, '').replaceAll(/(\..*?)\..*/g, '$1');
    event.currentTarget.value = numericValue;
    if (currentValue !== "" && currentValue != undefined) {
        if (currentValue.length < 3) {
            if (event.target.id == "mobnumber") {
                $(currentElement).parent().find(".error-txt").addClass("d-block");
                $(currentElement).parent().find(".error-txt").removeClass("d-none");
                $(currentElement).parent().find(".error-txt").text("Please enter valid mobile number");
                fvc.classList.add("error-active");
                fvc.classList.remove("valid");
            } else {
                $(currentElement).find(".error-txt").addClass("d-block");
                $(currentElement).find(".error-txt").removeClass("d-none");
                $(currentElement).find(".error-txt").text("Please enter valid mobile number");
                fvc.querySelector("input").classList.add("error-active");
                fvc.classList.remove("valid");

            }
        } else {
            if (event.target.id == "mobnumber") {
                $(currentElement).parent().find(".error-txt").text("");
                $(currentElement).parent().find(".error-txt").removeClass("d-block");
                fvc.classList.remove("error-active");
                fvc.classList.add("valid");
            } else {
                $(currentElement).find(".error-txt").text("");
                $(currentElement).find(".error-txt").removeClass("d-block");
                fvc.querySelector("input").classList.remove("error-active");
                fvc.classList.add("valid");
            }
        }
    } else {
        if (event.target.id == "mobnumber") {
            $(currentElement).parent().find(".error-txt").addClass("d-block");
            $(currentElement).parent().find(".error-txt").text("Mobile number cannot be blank");
            fvc.classList.add("error-active");
            fvc.classList.remove("valid");
        } else {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").text("Mobile number cannot be blank");
            fvc.querySelector("input").classList.add("error-active");
            fvc.classList.remove("valid");
        }
    }
}

function coialphanumberic(event) {
    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    var fvc = _obj.fvc;

    var numericValue = currentValue.replace(/[^a-zA-Z0-9]/g, '');
    event.currentTarget.value = numericValue;
    var pattern = /^[0-9a-zA-Z]+$/;
    if (currentValue !== "" && currentValue != undefined) {
        if (currentValue.length != 11) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("Field should contain 11 Alpha Numeric Characters");
            fvc.querySelector(".coi-input").classList.add("error-active");
            fvc.classList.remove("valid");
        } else if (!pattern.test(currentValue)) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("Field should contain 11 Alpha Numeric Characters");
            fvc.querySelector(".coi-input").classList.add("error-active");
            fvc.classList.remove("valid");
        } else {
            $(currentElement).find(".error-txt").text("");
            $(currentElement).find(".error-txt").removeClass("d-block");
            fvc.querySelector(".coi-input").classList.remove("error-active");
            fvc.classList.add("valid");
        }
    } else {
        $(currentElement).find(".error-txt").addClass("d-block");
        $(currentElement).find(".error-txt").text("Please enter valid COI number");
        fvc.querySelector(".coi-input").classList.add("error-active");
        fvc.classList.remove("valid");
    }
}

function onlynumeric(event) {
    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    var fvc = _obj.fvc;

    // Remove non-numeric characters from the input value 
    var numericValue = currentValue.replaceAll(/[^0-9,]/g, '');
    event.currentTarget.value = numericValue;

    // Define the pattern to match only numeric characters
    var pattern = /^[0-9,]+$/;

    if (numericValue !== "" && numericValue !== undefined) {
        // Check if the input value matches the numeric pattern
        if (!pattern.test(numericValue)) {
            // Display error message and mark input as invalid
            $(currentElement).find(".error-txt").addClass("d-block").text("Please enter a valid amount");
            fvc.querySelector("input").classList.add("error-active");
            fvc.classList.remove("valid");
        } else {
            // Hide error message and mark input as valid
            $(currentElement).find(".error-txt").removeClass("d-block").text("");
            fvc.querySelector("input").classList.remove("error-active");
            fvc.classList.add("valid");
        }
    } else {
        // Display error message if input is empty and mark input as invalid
        $(currentElement).find(".error-txt").addClass("d-block").text("Please enter an amount");
        fvc.querySelector("input").classList.add("error-active");
        fvc.classList.remove("valid");
    }
}

//email address
function emailaddressValidation(event) {
    //GET ALL ELEMENTS
    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    var fvc = _obj.fvc;
    //
    if (currentValue !== "") {

        var pattern = /^[\w-\.]+@([A-Za-z-]+\.)+[A-Za-z-]{2,4}$/g;

        if (!pattern.test(currentValue)) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").text("Please enter valid e-mail id");
            fvc.classList.remove("valid");
            event.currentTarget.classList.add("error-active");
        } else {
            $(currentElement).find(".error-txt").text("");
            $(currentElement).find(".error-txt").removeClass("d-block");
            fvc.classList.add("valid");
            event.currentTarget.classList.remove("error-active");
        }
    } else {
        $(currentElement).find(".error-txt").addClass("d-block");
        $(currentElement).find(".error-txt").text("Please enter e-mail id");
        event.currentTarget.classList.add("error-active");
        fvc.classList.remove("valid");
    }
}

function emailaddressValidationNew(event) {
    //GET ALL ELEMENTS
    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    var fvc = _obj.fvc;
    //
    if (currentValue !== "") {

        var pattern = /^[\w-\.]+@[A-Za-z0-9-]+\.[A-Za-z]{2,}$/g;

        if (!pattern.test(currentValue)) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").text("Please enter valid e-mail id");
            fvc.classList.remove("valid");
            event.currentTarget.classList.add("error-active");
        } else {
            $(currentElement).find(".error-txt").text("");
            $(currentElement).find(".error-txt").removeClass("d-block");
            fvc.classList.add("valid");
            event.currentTarget.classList.remove("error-active");
        }
    } else {
        $(currentElement).find(".error-txt").addClass("d-block");
        $(currentElement).find(".error-txt").text("Please enter e-mail id");
        event.currentTarget.classList.add("error-active");
        fvc.classList.remove("valid");
    }
}

function returnValidationElements(a) {
    var b = a.currentTarget.closest(".form-group,.input_wrapper") || a.currentTarget.parentElement
        , c = a.currentTarget.value;
    a = a.currentTarget.closest(".input_wrapper") || b;
    return {
        ele: b,
        value: c,
        fvc: a
    }
}

/* OTP Validation */

export function isOtpFormValid(form) {
    var otpFormValid;
    let otpInputWrapper = form.find("[data-validation]");
    /* validate is each input is not blank */
    otpValidation(otpInputWrapper);

    if (otpInputWrapper.is(':visible')) {
        otpFormValid = otpInputWrapper.hasClass("valid");
    }

    if (otpFormValid) {
        form.addClass("validForm");
        return true;
    } else {
        try {
            form.removeClass("validForm");
            return false;
        } catch (error) {
            console.error(error);
        }
    }
}

function otpValidation(otpInputWrapper) {
    let otpFlag = true;
    const otpInputs = $(otpInputWrapper).children('input');
    if (otpInputs.length > 0) {
        otpInputs.each(function (index, input) {
            if ($(input).val().trim() === '') {
                otpFlag = false;
                $(otpInputWrapper).removeClass('valid');
                $(input).addClass('error-active');
            } else {
                $(otpInputWrapper).addClass('valid');
                $(input).removeClass('error-active');
            }
        });

        if (!otpFlag) {
            otpInputWrapper.siblings('.error-txt').text("Please Enter OTP");
        } else {
            otpInputWrapper.siblings('.error-txt').text("");
        }
    }
}

/* Pan card validation */
function panCardValidation(event) {
    //GET ALL ELEMENTS
    // debugger;
    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    var fvc = _obj.fvc;

    currentValue = currentValue.trimStart().replaceAll(/[^A-Za-z\s0-9]/g, '').replaceAll(/(\..*?)\..*/g, '$1');
    event.currentTarget.value = currentValue;
    var pattern = /[a-zA-z]{5}\d{4}[a-zA-Z]{1}/;
    if (currentValue != "" && currentValue != undefined) {
        if (!pattern.test(currentValue)) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("Please Enter Valid PAN number");
            fvc.classList.remove("valid");
            event.currentTarget.classList.add("error-active");
        } else {
            $(currentElement).find(".error-txt").removeClass("d-block");
            $(currentElement).find(".error-txt").text("");
            fvc.classList.add("valid");
            event.currentTarget.classList.remove("error-active");
        }
    } else {
        $(currentElement).find(".error-txt").addClass("d-block");
        $(currentElement).find(".error-txt").removeClass("d-none");
        $(currentElement).find(".error-txt").text("Please Enter Valid PAN number");
        fvc.classList.remove("valid");
        event.currentTarget.classList.add("error-active");
    }

    // if($(currentElement).find('input').attr("data-required") == "no" || $(currentElement).find('input').attr("data-required") == undefined){
    //     if (currentValue == '') {
    //         $(currentElement).find(".error-txt").removeClass("d-block");
    //         $(currentElement).find(".error-txt").text("");
    //         fvc.classList.add("valid");
    //         event.currentTarget.classList.remove("error-active");
    //     }
    // }
}

function bankaccountNumberValidation(event) {
    //GET ALL ELEMENTS
    // debugger
    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    var fvc = _obj.fvc;
    var numericValue = currentValue.replaceAll(/[^0-9]/g, '').replaceAll(/(\..*?)\..*/g, '$1');
    event.currentTarget.value = numericValue;

    var pattern = /^\d{9,18}$/;
    if (currentValue !== "" && currentValue != undefined) {
        if (!pattern.test(currentValue)) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("Please enter valid Bank Account Number");
            fvc.classList.remove("valid");
        } else {
            $(currentElement).find(".error-txt").text("");
            $(currentElement).find(".error-txt").removeClass("d-block");
            fvc.classList.add("valid");
        }
    } else {
        $(currentElement).find(".error-txt").addClass("d-block");
        $(currentElement).find(".error-txt").text("Please enter valid Bank Account Number");
        fvc.classList.remove("valid");
    }
}

function dobValidation(event) {
    //GET ALL ELEMENTS
    // debugger;
    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    var fvc = _obj.fvc;

    currentValue = currentValue.trim(); // Trim leading and trailing spaces
    event.currentTarget.value = currentValue;

    // Regular expression pattern for date of birth in the format "dd/mm/yyyy" with only '/' and numbers
    var pattern = /^\d{1,2}\/\d{1,2}\/\d{4}$/;

    if (currentValue != "" && currentValue != undefined) {
        if (!pattern.test(currentValue)) {
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").css("display", "block");
            $(currentElement).find(".error-txt").removeClass("d-none");

            if ($(currentElement).find('input').attr('id') == 'fromDate' || $(currentElement).find('input').attr('id') == 'toDate') {
                $(currentElement).find(".error-txt").text("Please enter date");
            } else {
                $(currentElement).find(".error-txt").text("Please Enter Valid Date of Birth (dd/mm/yyyy)");
            }

            fvc.classList.remove("valid");
            event.currentTarget.classList.add("error-active");
        } else {
            // Parse the input date string into a Date object for further validation
            var parts = currentValue.split('/');
            var day = parseInt(parts[0], 10);
            var month = parseInt(parts[1], 10);
            var year = parseInt(parts[2], 10);
            var dobDate = new Date(year, month - 1, day);

            // Check if the parsed date is a valid date and not in the future
            if (isNaN(dobDate.getTime()) || dobDate > new Date()) {
                // Invalid date or future date
                $(currentElement).find(".error-txt").addClass("d-block");
                $(currentElement).find(".error-txt").css("display", "block");
                $(currentElement).find(".error-txt").removeClass("d-none");
                if ($(currentElement).find('input').attr('id') == 'fromDate' || $(currentElement).find('input').attr('id') == 'toDate') {
                    $(currentElement).find(".error-txt").text("Please Enter Valid Date");
                } else {
                    $(currentElement).find(".error-txt").text("Please Enter Valid Date of Birth");
                }
                fvc.classList.remove("valid");
                event.currentTarget.classList.add("error-active");
            } else {
                // Valid date
                $(currentElement).find(".error-txt").removeClass("d-block");
                $(currentElement).find(".error-txt").text("");
                fvc.classList.add("valid");
                event.currentTarget.classList.remove("error-active");
            }
        }

        if ($(currentElement).find('input').data('key') == 'childValidation') {
            if (isOlderThan18(currentValue)) {
                $(currentElement).find(".error-txt").removeClass("d-block");
                $(currentElement).find(".error-txt").css("display", "none");
                $(currentElement).find(".error-txt").addClass("d-none");
                $(currentElement).find(".error-txt").text("");
                event.currentTarget.classList.remove("error-active");
            } else {
                $(currentElement).find(".error-txt").addClass("d-block");
                $(currentElement).find(".error-txt").css("display", "block");
                $(currentElement).find(".error-txt").removeClass("d-none");
                $(currentElement).find(".error-txt").text("DOB Should be 18 Above");
                event.currentTarget.classList.add("error-active");
            }
        }

    } else {
        $(currentElement).find(".error-txt").addClass("d-block");
        $(currentElement).find(".error-txt").css("display", "block");
        $(currentElement).find(".error-txt").removeClass("d-none");

        if ($(currentElement).find('input').attr('id') == 'fromDate' || $(currentElement).find('input').attr('id') == 'toDate') {
            $(currentElement).find(".error-txt").text("Please enter date");
        } else {
            $(currentElement).find(".error-txt").text("Please enter date of birth");
        }

        fvc.classList.remove("valid");
        event.currentTarget.classList.add("error-active");
    }
}

function dobValidationGoals(event) {
    // Get all elements
    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    var fvc = _obj.fvc;

    currentValue = currentValue.trim(); // Trim leading and trailing spaces
    event.currentTarget.value = currentValue;

    // Regular expression pattern for date of birth in the format "dd/mm/yyyy" with only '/' and numbers
    var pattern = /^\d{1,2}\/\d{1,2}\/\d{4}$/;

    if (currentValue != "" && currentValue != undefined) {
        if (!pattern.test(currentValue)) {
            // If the date format is invalid
            $(currentElement).find(".error-txt").addClass("d-block").css("display", "block").removeClass("d-none");
            if ($(currentElement).find('input').attr('id') == 'fromDate' || $(currentElement).find('input').attr('id') == 'toDate') {
                $(currentElement).find(".error-txt").text("Please enter date");
            } else {
                $(currentElement).find(".error-txt").text("Please Enter Valid Date of Birth (dd/mm/yyyy)");
            }

            fvc.classList.remove("valid");
            event.currentTarget.classList.add("error-active");
        } else {
            // Parse the input date string into a Date object for further validation
            var parts = currentValue.split('/');
            var day = parseInt(parts[0], 10);
            var month = parseInt(parts[1], 10);
            var year = parseInt(parts[2], 10);
            var dobDate = new Date(year, month - 1, day);

            // Check if the parsed date is a valid date and not in the future
            if (isNaN(dobDate.getTime()) || dobDate > new Date()) {
                // Invalid date or future date
                $(currentElement).find(".error-txt").addClass("d-block").css("display", "block").removeClass("d-none");
                if ($(currentElement).find('input').attr('id') == 'fromDate' || $(currentElement).find('input').attr('id') == 'toDate') {
                    $(currentElement).find(".error-txt").text("Please Enter Valid Date");
                } else {
                    $(currentElement).find(".error-txt").text("Please Enter Valid Date of Birth");
                }
                fvc.classList.remove("valid");
                event.currentTarget.classList.add("error-active");
            } else {
                // Valid date, check the age limit (18 to 65)
                var currentDate = new Date();
                var age = currentDate.getFullYear() - dobDate.getFullYear();
                var monthDifference = currentDate.getMonth() - dobDate.getMonth();
                if (monthDifference < 0 || (monthDifference === 0 && currentDate.getDate() < dobDate.getDate())) {
                    age--; // Adjust age if birthday hasn't occurred yet this year
                }

                // Check if age is within the valid range (18 to 65)
                if (age < 18 || age > 65) {
                    $(currentElement).find(".error-txt").addClass("d-block").css("display", "block").removeClass("d-none");
                    $(currentElement).find(".error-txt").text("Age should be between 18 and 65 years.");
                    fvc.classList.remove("valid");
                    event.currentTarget.classList.add("error-active");
                } else {
                    // Valid age within the range
                    $(currentElement).find(".error-txt").removeClass("d-block").text("");
                    fvc.classList.add("valid");
                    event.currentTarget.classList.remove("error-active");
                }
            }
        }
    } else {
        $(currentElement).find(".error-txt").addClass("d-block").css("display", "block").removeClass("d-none");
        if ($(currentElement).find('input').attr('id') == 'fromDate' || $(currentElement).find('input').attr('id') == 'toDate') {
            $(currentElement).find(".error-txt").text("Please enter date");
        } else {
            $(currentElement).find(".error-txt").text("Please enter date of birth");
        }
        fvc.classList.remove("valid");
        event.currentTarget.classList.add("error-active");
    }
}

function pincodeValidation(event) {
    // GET ALL ELEMENTS
    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    var fvc = _obj.fvc;

    currentValue = currentValue.replaceAll(/[^0-9]/g, '').replaceAll(/(\..*?)\..*/g, '$1').trim(); // Trim leading and trailing spaces
    event.currentTarget.value = currentValue;

    // Regular expression pattern for a 6-digit pincode (postal code)
    var pattern = /^\d{6}$/;

    if (currentValue != "" && currentValue != undefined) {
        if (!pattern.test(currentValue)) {
            // Invalid pincode format (should be exactly 6 digits)
            $(currentElement).find(".error-txt").addClass("d-block");
            $(currentElement).find(".error-txt").css("display", "block");
            $(currentElement).find(".error-txt").removeClass("d-none");
            $(currentElement).find(".error-txt").text("Please enter a valid 6-digit Pincode");
            fvc.classList.remove("valid");
            event.currentTarget.classList.add("error-active");
        } else {
            // Pincode is valid (6 digits)
            $(currentElement).find(".error-txt").removeClass("d-block");
            $(currentElement).find(".error-txt").text("");
            fvc.classList.add("valid");
            event.currentTarget.classList.remove("error-active");
        }
    } else {
        // Empty input
        $(currentElement).find(".error-txt").addClass("d-block");
        $(currentElement).find(".error-txt").css("display", "block");
        $(currentElement).find(".error-txt").removeClass("d-none");
        $(currentElement).find(".error-txt").text("Please enter Pincode");
        fvc.classList.remove("valid");
        event.currentTarget.classList.add("error-active");
    }
}

function isOlderThan18(inputDate) {
    // Parse the input date in "dd/mm/yyyy" format
    var parts = inputDate.split('/');
    var day = parseInt(parts[0], 10);
    var month = parseInt(parts[1], 10);
    var year = parseInt(parts[2], 10);
    var inputDateObj = new Date(year, month - 1, day);

    // Calculate the date 18 years ago
    var eighteenYearsAgo = new Date();
    eighteenYearsAgo.setFullYear(eighteenYearsAgo.getFullYear() - 18);

    // Compare the input date with 18 years ago
    return inputDateObj <= eighteenYearsAgo;
}


function annualIncomeValidation(event) {
    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value.replaceAll(/[^0-9]/g, '').trim();
    var fvc = _obj.fvc;

    // Keep the user-visible value formatted
    // event.currentTarget.value = formatToIndianNumber(currentValue);

    if (currentValue) {
        if (!/^\d+$/.test(currentValue) || Number(currentValue) < 100000) {
            $(currentElement).find(".error-txt")
              .addClass("d-block").removeClass("d-none")
              .css("display", "block")
              .text("Enter minimum six figures");
            fvc.classList.remove("valid");
            event.currentTarget.classList.add("error-active");
        } else {
            $(currentElement).find(".error-txt")
              .removeClass("d-block").text("");
            fvc.classList.add("valid");
            event.currentTarget.classList.remove("error-active");
        }
    } else {
        $(currentElement).find(".error-txt")
          .addClass("d-block").removeClass("d-none")
          .css("display", "block")
          .text("Please enter Annual Income");
        fvc.classList.remove("valid");
        event.currentTarget.classList.add("error-active");
    }
}

function retirementdobValidationGoals(event) {
    // Get all elements
    var _obj = returnValidationElements(event);
    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    var fvc = _obj.fvc;

    currentValue = currentValue.trim(); // Trim leading and trailing spaces
    event.currentTarget.value = currentValue;

    // Regular expression pattern for date of birth in the format "dd/mm/yyyy" with only '/' and numbers
    var pattern = /^\d{1,2}\/\d{1,2}\/\d{4}$/;

    if (currentValue != "" && currentValue != undefined) {
        if (!pattern.test(currentValue)) {
            // If the date format is invalid
            $(currentElement).find(".error-txt").addClass("d-block").css("display", "block").removeClass("d-none");
            if ($(currentElement).find('input').attr('id') == 'fromDate' || $(currentElement).find('input').attr('id') == 'toDate') {
                $(currentElement).find(".error-txt").text("Please enter date");
            } else {
                $(currentElement).find(".error-txt").text("Please Enter Valid Date of Birth (dd/mm/yyyy)");
            }

            fvc.classList.remove("valid");
            event.currentTarget.classList.add("error-active");
        } else {
            // Parse the input date string into a Date object for further validation
            var parts = currentValue.split('/');
            var day = parseInt(parts[0], 10);
            var month = parseInt(parts[1], 10);
            var year = parseInt(parts[2], 10);
            var dobDate = new Date(year, month - 1, day);

            // Check if the parsed date is a valid date and not in the future
            if (isNaN(dobDate.getTime()) || dobDate > new Date()) {
                // Invalid date or future date
                $(currentElement).find(".error-txt").addClass("d-block").css("display", "block").removeClass("d-none");
                if ($(currentElement).find('input').attr('id') == 'fromDate' || $(currentElement).find('input').attr('id') == 'toDate') {
                    $(currentElement).find(".error-txt").text("Please Enter Valid Date");
                } else {
                    $(currentElement).find(".error-txt").text("Please Enter Valid Date of Birth");
                }
                fvc.classList.remove("valid");
                event.currentTarget.classList.add("error-active");
            } else {
                // Valid date, check the age limit (45 to 80)
                var currentDate = new Date();
                var age = currentDate.getFullYear() - dobDate.getFullYear();
                var monthDifference = currentDate.getMonth() - dobDate.getMonth();
                if (monthDifference < 0 || (monthDifference === 0 && currentDate.getDate() < dobDate.getDate())) {
                    age--; // Adjust age if birthday hasn't occurred yet this year
                }

                // Check if age is within the valid range (45 to 80)
                if (age < 45 || age > 80) {
                    $(currentElement).find(".error-txt").addClass("d-block").css("display", "block").removeClass("d-none");
                    $(currentElement).find(".error-txt").text("Eligible age group for this goal is between 45-80 years");
                    fvc.classList.remove("valid");
                    event.currentTarget.classList.add("error-active");
                } else {
                    // Valid age within the range
                    $(currentElement).find(".error-txt").removeClass("d-block").text("");
                    fvc.classList.add("valid");
                    event.currentTarget.classList.remove("error-active");
                }
            }
        }
    } else {
        $(currentElement).find(".error-txt").addClass("d-block").css("display", "block").removeClass("d-none");
        if ($(currentElement).find('input').attr('id') == 'fromDate' || $(currentElement).find('input').attr('id') == 'toDate') {
            $(currentElement).find(".error-txt").text("Please enter date");
        } else {
            $(currentElement).find(".error-txt").text("Please enter date of birth");
        }
        fvc.classList.remove("valid");
        event.currentTarget.classList.add("error-active");
    }
}
