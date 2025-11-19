import { isFormValid } from "../../../navigationifl/header/js/validation";
import { callTokenizationGetCustomerDetails, callGetCustomerDetailsApi } from './api';
import { ctaInteraction, paypremiumproceedClick } from './../../../analytics/js/data-layer';
import { sanitizeInput } from "../../../common/common-style/js/commonFn";
document.addEventListener('DOMContentLoaded', function () {

    crossIconFunctionalityEvents();
    submitButtonClickEvent();
    proceedButtonClickEvent();
});

function crossIconFunctionalityEvents() {
    var crossIcons = $('.input_wrap .right-icon-place');
    var inputFields = $('.left_side_inputs_wrap input');

    crossIcons.on('click', function (event) {
        var inputWrapper = $(event.target).closest('.input_wrap');
        inputWrapper.find('input').val('');
        inputWrapper.find('input').removeClass('error-active');
        inputWrapper.find('.error-txt').text('');
        $(this).hide();
    });

    inputFields.on('input', function (event) {
        var crossIcon = $(event.target).closest('.input_wrapper').find('.right-icon-place');
        if ($(event.target).val().trim() !== '') {
            crossIcon.show();
        } else {
            crossIcon.hide();
        }
    });
}

document.addEventListener('DOMContentLoaded', function () {
    var inputField = document.getElementById('cal-inp');
    var datePicker = airDatePickerFn(inputField);

    // Event listener for input changes
    inputField.addEventListener('input', function (event) {
        var inputValue = inputField.value;

        // Check if the input matches the format "dd/mm/yyyy" with slashes
        if (/^\d{2}\/\d{2}\/\d{4}$/.test(inputValue)) {
            var dateParts = inputValue.split('/');
            var selectedDate = new Date(dateParts[2], dateParts[1] - 1, dateParts[0]);

            // Check if the entered date is valid
            if (!isNaN(selectedDate.getTime())) {
                // Destroy existing datepicker instance
                datePicker.destroy();

                // Reinitialize datepicker with selected date
                datePicker = airDatePickerFn(inputField);
                datePicker.selectDate(selectedDate);
                datePicker.show();
            }
        } else if (/^\d{1,2}$/.test(inputValue)) { // Check if input is one or two digits
            if (parseInt(inputValue) > 31) return; // Prevent entering invalid day
            if (inputValue.length === 2 && event.inputType !== 'deleteContentBackward') inputField.value += '/'; // Automatically add slash after day input
        } else if (/^\d{2}\/\d{1,2}$/.test(inputValue)) { // Check if input is in format dd/m or dd/mm
            var parts = inputValue.split('/');
            if (parseInt(parts[1]) > 12) return; // Prevent entering invalid month
            if (inputValue.length === 5 && event.inputType !== 'deleteContentBackward') inputField.value += '/'; // Automatically add slash after month input
        } else if (/^\d{2}\/\d{2}\/\d{1,4}$/.test(inputValue)) { // Check if input is in format dd/mm/yyyy
            if (inputValue.length === 10 && event.inputType !== 'deleteContentBackward') inputField.value += '/'; // Automatically add slash after year input
        }

        // Remove slash if user deletes it with backspace
        if (event.inputType === 'deleteContentBackward' && inputValue.length === 2) {
            inputField.value = inputValue.slice(0, -1); // Remove last character (slash)
        } else if (event.inputType === 'deleteContentBackward' && inputValue.length === 5) {
            inputField.value = inputValue.slice(0, -1); // Remove last character (slash)
        } else if (event.inputType === 'deleteContentBackward' && inputValue.length === 10) {
            inputField.value = inputValue.slice(0, -1); // Remove last character (slash)
        }


        // Update datepicker when the year is manually entered
        if (/^\d{2}\/\d{2}\/\d{4}$/.test(inputValue)) {
            var dateParts = inputValue.split('/');
            var selectedYear = parseInt(dateParts[2]);
            if (selectedYear !== new Date().getFullYear()) {
                var selectedDate = new Date(selectedYear, dateParts[1] - 1, dateParts[0]);
                datePicker.selectDate(selectedDate);
            }
        }
    });

    // Event listener for date selection
    datePicker.on('selectDate', function (date, data) {
        var formattedDate = formatDate(date);
        inputField.value = formattedDate;
        // hideError(); // Hide error message when a valid date is selected
        datePicker.hide();
    });

    inputField.addEventListener('keydown', function (event) {
        // Allow only digits and certain special keys (e.g., arrow keys, backspace, delete)
        if (!/^\d$/.test(event.key) && !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Backspace', 'Delete', 'Tab'].includes(event.key)) {
            event.preventDefault();
        } else if ((inputField.value.length === 2 || inputField.value.length === 5) && !['Backspace', 'Delete'].includes(event.key)) {
            event.preventDefault(); // Prevent typing more than 2 digits for day and month
        } else if (inputField.value.length >= 10 && !['Backspace', 'Delete'].includes(event.key)) {
            event.preventDefault(); // Prevent typing more than 4 digits for year
        }
    });


    var personalRadio = document.getElementById("personal");
    var corporateRadio = document.getElementById("corporate");

    toggleDateFields();

    if(personalRadio){
        personalRadio.addEventListener("change", toggleDateFields);
    }
    if(corporateRadio){
        corporateRadio.addEventListener("change", toggleDateFields);
    }

    function toggleDateFields() {

        const dobLabel = document.querySelector(".date-of-birth");
        const doiLabel = document.querySelector(".date-of-inception");

        if (personalRadio.checked) {
            dobLabel.style.display = "block";
            doiLabel.style.display = "none";
        } else if (corporateRadio.checked) {
            dobLabel.style.display = "none";
            doiLabel.style.display = "block";
        }
    }
    
});


function airDatePickerFn(element) {
    var airDatepicker = new AirDatepicker(element, {
        container: '#scroll-container',
        position({ $datepicker, $target, $pointer, done }) {
            let popper = Popper.createPopper($target, $datepicker, {
                placement: 'bottom',
                modifiers: [
                    {
                        name: 'flip',
                        options: {
                            padding: {
                                top: 64
                            }
                        }
                    },
                    {
                        name: 'offset',
                        options: {
                            offset: [0, 20]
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
        maxDate: new Date(),
        locale: {
            days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
            daysMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
            months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
            monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            dateFormat: 'dd/MM/yyyy',
        },
    });
    airDatepicker.init();
    return airDatepicker;
}

function formatDate(date) {
    var day = date.getDate();
    var month = date.getMonth() + 1;
    var year = date.getFullYear();

    // Ensure two digits for day and month
    day = day < 10 ? '0' + day : day;
    month = month < 10 ? '0' + month : month;

    return day + '/' + month + '/' + year;
}


function submitButtonClickEvent() {
    const sendOtpButton = document.querySelector(".submit_button");
    if (sendOtpButton)
        sendOtpButton.addEventListener("click", function (event) {
            event.preventDefault();

            var form = $(this).parent().find('.input_wrapper');
            var formvaldation = isFormValid(form);
            if (formvaldation) {
                if (document.querySelector('.iflloader-section') != "") {
                    document.querySelector('.iflloader-section').style.display = "block";
                }
                callTokenizationGetCustomerDetails()
                    .then(function (resp) {
                        callGetCustomerDetailsApi(resp).then(function (res) {
                            if (document.querySelector('.iflloader-section') != "") {
                                document.querySelector('.iflloader-section').style.display = "none";
                            }
                            if (res.hasOwnProperty("clientDetailsResponse")) {
                                if (res.clientDetailsResponse.length > 0) {
                                    console.log(res);
                                    if(res.clientDetailsResponse.length > 1){
                                        $('.multiple-policy-container').css('display', 'flex');
                                        $('.left_side_wrapper').css('display', 'none');
                                        $('.headings_warpper').css('display', 'none');
                                        createMultiplePolicy(res);
                                        initPolicySelection();
                                    }else{
                                        paypremiumproceedClick($('.policyNumber').val().trim(),$('.quick_pay_wapper .datecal').val().trim(),'quick pay',$('.mobileip').val().trim(),$('.emailip').val().trim(),'');
                                        document.querySelector(".quick_pay_wapper .apierror").innerHTML = '';
                                        let data = JSON.stringify({ 
                                            "policyno": res.getPolicySummaryResponse[0].policyNumber,
                                            "identifier": "WEBSITE" 
                                        })
                                        let encryptData = aes.encrypt(secretKey, data);
                                        let pathLink = $('.pathLink').val().trim();
                                        window.location.href = `${pathLink}.html?` + sanitizeInput(encryptData)
                                    }
                                    
                                } else {
                                    document.querySelector(".quick_pay_wapper .apierror").innerHTML = res.message;
                                }
                            } else { 
                                document.querySelector(".quick_pay_wapper .apierror").innerHTML = res.message;
                            }
                        }).catch(function (error) {
                            console.log(error);
                        })
                    })
                    .catch(function (error) {
                        console.error('Error:', error);
                    });
            }
        });
}

function proceedButtonClickEvent(){
    const proceedBtn = document.querySelector(".proceed-button");
    if(proceedBtn){
        proceedBtn.addEventListener("click", function (event){
            event.preventDefault();
            let selectedPolicy = $('.policy-container input[name="policyNo"]:checked').val()?.trim();
            paypremiumproceedClick(
                selectedPolicy,
                $('.quick_pay_wapper .datecal').val().trim(),'quick pay',
                $('.mobileip').val().trim(),$('.emailip').val().trim(),''
            );
            let data = JSON.stringify({
                "policyno": selectedPolicy,
                "identifier": "WEBSITE"
            });
            let encryptData = aes.encrypt(secretKey, data);
            let pathLink = $('.pathLink').val().trim();
            window.location.href = `${pathLink}.html?` + sanitizeInput(encryptData);
        });
    }
}

document.addEventListener('DOMContentLoaded', function () {
    const mobileNumberInput = document.querySelector('.mobileip');

    mobileNumberInput.addEventListener('input', function () {
        // Remove non-numeric characters from the input value
        let inputValue = mobileNumberInput.value.replace(/\D/g, '');
        // Update the input value with only numeric characters
        mobileNumberInput.value = inputValue;
    });
});

// quick pay banner cta click analytics start

document.addEventListener('DOMContentLoaded', function () {
    const tabButtons = document.querySelectorAll(".left_side_inputs_wrap .tab-button");
    const tabPanes = document.querySelectorAll(".tab-pane");

    if(tabButtons){
        tabButtons.forEach(button => {
            button.addEventListener("click", function () {
                tabButtons.forEach(btn => btn.classList.remove("activetab"));
                this.classList.add("activetab");
                tabPanes.forEach(pane => pane.classList.remove("activetab"));
                const target = this.getAttribute("data-target");
                document.querySelector("." + target).classList.add("activetab");
                document.querySelectorAll('.left_side_inputs_wrap input').forEach(inp => {
                    inp.value = "";
                    inp.classList.remove("error-active");
                });
                document.querySelectorAll('.error-txt').forEach(err => {
                    err.textContent = "";
                    err.classList.remove("d-block");
                });
                document.querySelectorAll('.input_wrap .right-icon-place').forEach(icon => {
                    icon.style.display = "none"; 
                });
                document.getElementById("personal").checked = true;
                document.getElementById("corporate").checked = false;
                const dobLabel = document.querySelector(".date-of-birth");
                const doiLabel = document.querySelector(".date-of-inception");
                dobLabel.style.display = "block";
                doiLabel.style.display = "none";
            });
        });
    }
});

function createMultiplePolicy(res){
    $(".policy-container").empty();
    const policyDetails = res.getPolicySummaryResponse;
    policyDetails.forEach((item, index) => {
        let label = $('<label>', {
            class: 'policy-number' + (index === 0 ? ' selected' : '')
        });

        let span = $('<span>').text(item.policyNumber);

        let input = $('<input>', {
            type: 'radio',
            name: 'policyNo',
            value: item.policyNumber,
            checked: index === 0 
        });
        label.append(span, input);
        $(".policy-container").append(label);
    });
}

function initPolicySelection() {
  const policyNum = document.querySelectorAll(".policy-number");
  policyNum.forEach(option => {
    option.addEventListener("click", () => {
      policyNum.forEach(o => o.classList.remove("selected"));
      option.classList.add("selected");
      option.querySelector("input").checked = true;
    });
  });
}


try{
    var quickpayCTA = document.querySelectorAll('.quick_pay_wapper .left_side_container .left_side_wrapper .click_section a');
    if(quickpayCTA){
        quickpayCTA.forEach(function(element){
            element.addEventListener('click', function(e){
                var ctaText = e.currentTarget.textContent.trim();
                var ctaTitle = e.currentTarget.closest(".left_side_container").querySelector(".headings_warpper h2").innerText.trim();
                ctaInteraction(ctaText,ctaTitle,'quick pay','','');
            });
        });
    }
} catch(error){
    console.log('Element not found', error);
}

// quick pay banner cta click analytics end