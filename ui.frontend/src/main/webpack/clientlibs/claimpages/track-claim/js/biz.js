import { claimContinueButtonAnalytics } from "../js/analytics";
import { setmaxlength } from "../../../navigationifl/header/js/validation";
import { isFormValid } from "../../../navigationifl/header/js/validation";
import { validationobj } from "../../../navigationifl/header/js/validation";
import { trackdarapitoken } from "../js/api"
$('.claim-banner-form__main-container .life-assured-dropdown li').click(function (element) {
    tracktype($(this)[0].getAttribute("data-claimtype"));
    // Select all <li> elements without a class attribute
    // Select all <li> elements without the "active" class within the specified context


    if ($(this)[0].getAttribute("data-claimtype") == "Group") {
        document.querySelectorAll('.claim-banner-form__main-container .claim-banner-form__content-wrap[data-lifetype]').forEach(function (element) {
            if (element.getAttribute("data-lifetype") == "Group") {
                element.classList.remove("dsp-none");
            }
        })
    } else {
        document.querySelectorAll('.claim-banner-form__main-container .claim-banner-form__content-wrap[data-lifetype]').forEach(function (element) {
            if (element.getAttribute("data-lifetype") == "Group") {
                element.classList.add("dsp-none");
            }
        })
    }
    if (document.querySelector(".track-basis .dropdown_container").classList.contains("error-active")) {
        document.querySelector(".track-basis .dropdown_container").classList.remove("error-active");
        document.querySelector(".track-basis").nextElementSibling.innerHTML = ''
    }
    if (document.querySelector(".claim-banner-form__main-container #something").classList.contains("error-active")) {
        document.querySelector(".claim-banner-form__main-container #something").classList.remove("error-active");
        document.querySelector(".claim-banner-form__main-container #something").nextElementSibling.innerHTML = '';
    }
    if (document.querySelector("#dobInput") != null && document.querySelector("#dobInput") != undefined) {
        document.querySelector("#dobInput").value = "";
    }

    var inputfield = document.querySelector(".claim-banner-form__main-container #something");
    inputfield.setAttribute("data-validation", 'notEmpty');
    inputfield.value = '';
    inputfield.blur();
    $(this)[0].parentElement.previousElementSibling.setAttribute("data-claimtype", $(this).attr("data-claimtype"));
    document.querySelector(".track-basis .dropdown_wrap p").innerHTML = "Track Basis*";
    document.querySelector(".track-basis .dropdown_wrap p").setAttribute("data-registerdatatype", "Track Basis*");
    document.querySelector(".track-basis .dropdown_wrap p").setAttribute("data-validation-datatype", "defaultext");

})
$('.tarck-basistype li').click(function () {
    document.querySelector(".claim-banner-form__main-container .track-basis-mandatory span").innerHTML = '';
    var selectedOption = $(this)[0].getAttribute("data-validation-dataType");
    var inputfield = document.querySelector(".claim-banner-form__main-container #something");
    inputfield.setAttribute("data-validation", selectedOption);
    inputfield.value = '';
    inputfield.blur();
    if (document.querySelector(".track-basis .dropdown_container").classList.contains("error-active")) {
        document.querySelector(".track-basis .dropdown_container").classList.remove("error-active");
    }
    if (document.querySelector(".claim-banner-form__main-container #something").classList.contains("error-active")) {
        document.querySelector(".claim-banner-form__main-container #something").classList.remove("error-active");


    }
    if (document.querySelector("#dobInput") != null && document.querySelector("#dobInput") != undefined) {
        document.querySelector("#dobInput").value = "";
    }
    document.querySelector(".claim-banner-form__main-container #something").nextElementSibling.innerHTML = '';
    $(this)[0].parentElement.previousElementSibling.setAttribute("data-registerDataType", $(this).attr("data-registerDataType"));
    $(this)[0].parentElement.previousElementSibling.setAttribute("data-validation-datatype", "");
    setmaxlength(selectedOption, inputfield);
    $("[data-validation]").on("input", function (event) {
        var validation = $(this).attr("data-validation");
        if ($(event.currentTarget).is(':visible')) {
            validationobj[validation](event);
        }
    });
    document.querySelector(".claim-banner-form__main-container .apierror").innerHTML = '';
});

$("#trackButton").click(function (event) {
    var form = $(this).parent().parent().parent();
    var formvaldation = isFormValid(form);
    if (formvaldation) {
        if (document.querySelector(".track-basis .dropdown_wrap p").getAttribute("data-validation-datatype") == "defaultext") {
            document.querySelector(".claim-banner-form__main-container .track-basis-mandatory span").innerHTML = 'Please select registration type';
            document.querySelector(".track-basis .dropdown_container").classList.add("error-active");
        }
        else {
            var registerDataValue = document.querySelector(".claim-banner-form__main-container #something").value;
            var reqObj = {
                "claimType": document.querySelector(".life-assured .dropdown_wrap p").getAttribute("data-claimtype"),
                "masterPolicyNumber": document.getElementById("masterpolicynumber").value,
                "registerDataType": document.querySelector(".track-basis .dropdown_wrap p").getAttribute("data-registerdatatype"),
                "registerDataValue": document.querySelector(".claim-banner-form__main-container #something").value,
                "dob": document.querySelector("#dobInput").value.replaceAll("/", "-")
            }
            document.querySelector(".track-basis .dropdown_container").classList.remove("error-active");
            document.querySelector(".claim-banner-form__main-container #something").classList.remove("error-active");
            sessionStorage.setItem("trackclaim", JSON.stringify(reqObj))
            trackdarapitoken();
            claimContinueButtonAnalytics();
        }
    } else {
        if (document.querySelector(".track-basis .dropdown_wrap p").getAttribute("data-validation-datatype") == "defaultext") {
            document.querySelector(".claim-banner-form__main-container .track-basis-mandatory span").innerHTML = 'Please select registration type';
            document.querySelector(".track-basis .dropdown_container").classList.add("error-active");
        } else {
            document.querySelector(".track-basis .dropdown_container").classList.remove("error-active");
        }
        if (document.querySelector(".claim-banner-form__main-container #something").value == '') {
            document.querySelector(".claim-banner-form__main-container #something").innerHTML = 'Please provide registration value';
            document.querySelector(".claim-banner-form__main-container #something").classList.add("error-active");
        } else {
            document.querySelector(".track-basis .dropdown_container").classList.remove("error-active");
        }
    }
    document.querySelector(".claim-banner-form__main-container .apierror").innerHTML = '';
})

$(".track_claimback").click(function (event) {
    var currenturl = window.location.href
    currenturl = currenturl.split("/");
    if (window.location.href.includes("wcmmode=disabled")) {
        window.location.href = window.location.href.replace("/" + currenturl[currenturl.length - 1], ".html");
    } else { 
        window.location.href = window.location.href.replace("/" + currenturl[currenturl.length - 1], "");
    }
    sessionStorage.removeItem("trackclaim");
    sessionStorage.removeItem("trackdetails");
})

function tracktype(type) {
    let currenttype = type
    var trackitems = document.querySelectorAll(".track-basis .dropdown_container ul li");
    trackitems.forEach(function (element) {
        element.style.display = 'block';
    })
    trackitems.forEach(function (element) {
        if (element.getAttribute("data-track-type") != currenttype.toLowerCase() && element.getAttribute("data-track-type") != "individual-group") {
            if (element.style.display == 'block' || element.style.display == '') {
                element.style.display = 'none';
            }
        }
    })
    trackitems.forEach(function (element) {
        if (("pmjjby" == currenttype.toLowerCase() || "group" == currenttype.toLowerCase()) && element.getAttribute("data-track-type") == "group-pmjjby") {
            if (element.style.display == 'none' || element.style.display == '') {
                element.style.display = 'block';
            }
        }
    })
}


$(document).ready(function () {
    if (document.querySelector('.claim-banner-form__main-container .life-assured p') != null) {
        let currenttype = document.querySelector('.claim-banner-form__main-container .life-assured p').getAttribute("data-claimtype");
        tracktype(currenttype);
    }
})