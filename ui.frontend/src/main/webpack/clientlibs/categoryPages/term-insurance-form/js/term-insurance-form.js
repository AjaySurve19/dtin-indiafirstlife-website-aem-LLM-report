import { isFormValid } from "../../../navigationifl/header/js/validation";
// import { callTokenization, callGetLeadCreationApi } from "./api";
import { callTokenization, callGetLeadCreationApi, callTokenLead, callGoalsHome } from "./api";
import { anayticsForStepOne , anayticsForStepTwo} from "./analytics";
import { ctaInteraction } from "../../../analytics/js/data-layer";

document.addEventListener('DOMContentLoaded', function () {

    const syncScrollbarSpacing = () => {
        const containers = document.querySelectorAll('.category-main-container');
        containers.forEach((container) => {
            const form = container.querySelector('.term-insurance-form');
            if (!form) return;

            const styles = window.getComputedStyle(form);
            const canScroll = styles.overflowY !== 'hidden' && styles.overflowY !== 'unset';
            const hasVisibleScrollbar = canScroll && form.scrollHeight > form.clientHeight + 1;

            container.classList.toggle('has-visible-scrollbar', hasVisibleScrollbar);
            form.classList.toggle('has-visible-scrollbar', hasVisibleScrollbar);
        });
    };

    const scheduleScrollbarSync = () => {
        window.requestAnimationFrame(syncScrollbarSpacing);
        window.setTimeout(syncScrollbarSpacing, 0);
        window.setTimeout(syncScrollbarSpacing, 120);
    };

    const initScrollbarObservers = () => {
        const forms = document.querySelectorAll('.term-insurance-form');

        forms.forEach((form) => {
            const observer = new MutationObserver(() => {
                scheduleScrollbarSync();
            });

            observer.observe(form, {
                childList: true,
                subtree: true,
                attributes: true,
                attributeFilter: ['class', 'style']
            });

            ['click', 'input', 'change', 'keyup', 'transitionend'].forEach((eventName) => {
                form.addEventListener(eventName, scheduleScrollbarSync);
            });
        });
    };

    dobCalenderInitialization();
    crossIconFunctionalityEvents();
    let cookieObj = {};
    if (localStorage.hasOwnProperty('staffPopupDetails')) {
        localStorage.removeItem('staffPopupDetails');
    }

    const allWrappers = document.querySelectorAll(".term-insurance-form .input-wrapper");

    const proceedBtn = document.getElementById("proceed-btn");
    const quoteBtn = document.getElementById("personalized-quote");
    const backBtn = document.getElementById("back-button");

    initScrollbarObservers();
    scheduleScrollbarSync();
    window.addEventListener('resize', scheduleScrollbarSync);
     // Show only first 3 input-wrapper elements
    // allWrappers.forEach((wrapper, index) => {
    //     wrapper.classList.toggle("visible", index < 3);
    // });

    proceedBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        e.preventDefault(); // Prevent form submission
        var form = $('.term-insurance-form:visible');
        var formvalidation = isFormValid(form);
        
        if (form.find('input').hasClass('error-active')) {
            formvalidation = false
        }

        dropdownValidation();

        $('.dropdown_container.term-campaign-dropdown:visible').each(function () {
            console.log(this.classList.contains('error-active'))
            if (this.classList.contains('error-active')) {
                formvalidation = false;
            }
        });

        if (formvalidation) {

            var input = form[0].querySelectorAll('input');

            input.forEach(function (inputEle) {
                if (inputEle && inputEle.type == 'text') {
                    var inputName = inputEle.name;
                    var inputValue = inputEle.value;

                    // Check if the input has a value
                    if (inputValue.trim() !== "") {
                        // Store the input value in the object with its key name
                        cookieObj[inputName] = inputValue;
                    }
                }
            });

            var dropdowns = form[0].querySelectorAll('.dropdown_container');

            dropdowns.forEach(function (dropdown) {
                // Get the class used to determine the key
                var classList = Array.from(dropdown.classList).filter(cls => cls !== 'dropdown_container' && cls !== 'term-campaign-dropdown');

                if (classList.length > 0) {
                    // Convert kebab-case class to camelCase key
                    var key = classList[0].replace(/-([a-z])/g, (_, char) => char.toUpperCase());

                    // Find the <li> or <a> element with class 'active'
                    var activeItem = dropdown.querySelector('li.active a');
                    if (activeItem && activeItem.dataset.value) {
                        cookieObj[key] = activeItem.dataset.value;
                    }
                }
            });


            // Toggle visibility: show remaining, hide first 3
            // allWrappers.forEach((wrapper, index) => {
            //     wrapper.classList.toggle("visible", index >= 3);
            // });

            // // Optionally hide the first 3
            // allWrappers.forEach((wrapper, index) => {
            //     if (index < 3) wrapper.classList.remove("visible");
            // });

            //analytics for step one
            anayticsForStepOne();
            
            document.querySelector('.second-screen-form').classList.remove('dsp-none');
            document.querySelector('.first-screen-form').classList.add('dsp-none');

            document.querySelector('.term-form-title.second-screen-title').classList.remove('dsp-none');
            document.querySelector('.term-form-title.first-screen-title').classList.add('dsp-none');
            proceedBtn.style.display = "none";
            quoteBtn.style.display = "block";
            if(backBtn){
                backBtn.style.display = "block";
            }
            document.querySelector('.checkbox-wrapper').style.display = "block";

            scheduleScrollbarSync();

            // scheduleScrollbarSync();

        }

    });

    quoteBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        e.preventDefault(); // Prevent form submission
        if (document.querySelector(".iflloader-section") != "" && document.querySelector(".iflloader-section") != null) {
            document.querySelector(".iflloader-section").style.display ="block";
        }
        var form = $('.term-insurance-form:visible');
        var formvalidation = isFormValid(form);
        var agreeCheckbox = document.querySelector(".error-checkbox");
        var checkbox = document.querySelector("#authoriseId");
        if (!checkbox.checked) {
                // agreeCheckbox.style.display = "block";
                agreeCheckbox.classList.add('dsp-block');
                agreeCheckbox.classList.remove('dsp-none');
        } else {
                // agreeCheckbox.style.display = "none";
                agreeCheckbox.classList.add('dsp-none');
                agreeCheckbox.classList.remove('dsp-block');
        }

        if (!checkbox.checked) {
            formvalidation = false;
        }
        
        if (form.find('input').hasClass('error-active')) {
            formvalidation = false
        }

        dropdownValidation();

        $('.dropdown_container.term-campaign-dropdown:visible').each(function () {
            console.log(this.classList.contains('error-active'))
            if (this.classList.contains('error-active')) {
                formvalidation = false;
            }
        });

        if (formvalidation) {

            var input = form[0].querySelectorAll('input');

            input.forEach(function (inputEle) {
                if (inputEle && inputEle.type == 'text') {
                    var inputName = inputEle.name;
                    var inputValue = inputEle.value;

                    // Check if the input has a value
                    if (inputValue.trim() !== "") {
                        // Store the input value in the object with its key name
                        cookieObj[inputName] = inputValue;
                    }
                }
            });

            var dropdowns = form[0].querySelectorAll('.dropdown_container');

            dropdowns.forEach(function (dropdown) {
                // Get the class used to determine the key
                var classList = Array.from(dropdown.classList).filter(cls => cls !== 'dropdown_container' && cls !== 'term-campaign-dropdown');

                if (classList.length > 0) {
                    // Convert kebab-case class to camelCase key
                    var key = classList[0].replace(/-([a-z])/g, (_, char) => char.toUpperCase());

                    // Find the <li> or <a> element with class 'active'
                    var activeItem = dropdown.querySelector('li.active a');
                    if (activeItem && activeItem.dataset.value) {
                        cookieObj[key] = activeItem.dataset.value;
                    }
                }
            });



            let objString = JSON.stringify(cookieObj);
            if (localStorage.hasOwnProperty('cookieObj')) {
                localStorage.removeItem('cookieObj')
            }
            localStorage.setItem('cookieObj', objString);
            cookieObj = {};
            document.cookie = "*.indiafirst.com=" + encodeURIComponent(objString) + "; domain=*." +
            location.hostname.split('.').reverse()[1] + "." +
            location.hostname.split('.').reverse()[0] + "; path=/"

            callTokenization().then(function (access_token) {
                callGetLeadCreationApi(access_token).then(function (res) {
                    console.log(res);
                    // var res = JSON.parse(aes.decrypt(secretKey,res.response));  // will write after api success

                    var elememt = "";
                    if (e.currentTarget != null) {
                        elememt = e.currentTarget;
                    } else {
                        elememt = e.target;
                    }

                    if (elememt.hasAttribute("data-sucess-redirect")  && elememt.getAttribute("data-sucess-redirect") != "null" && elememt.getAttribute("data-sucess-redirect") != "") {
                        let redirectionLink = elememt.getAttribute("data-sucess-redirect");
                        const iflemployeeDrop = document.querySelector('.iflemployee');
                        if (iflemployeeDrop) {
                            const selectedLink = iflemployeeDrop.querySelector('li.active a');
                            if (selectedLink) {
                                redirectionLink = selectedLink.getAttribute('data-sucess-redirect');
                            }
                        }
                        callTokenLead().then(function (access_token) {
                            callGoalsHome(access_token, res).then(function (res) {
                                console.log(res);

                                let detailsObj = aes.decrypt(secretKey, res.response);
                                detailsObj = JSON.parse(detailsObj);

                                let basicDetailsObj = {};

                                let productKey = document.querySelector('input[name=productkey]').value;
                                let productId = document.querySelector('input[name=productId]').value;
                                let productName = document.querySelector('input[name=productName]').value;
                                let planCode = document.querySelector('input[name=planCode]').value;

                                basicDetailsObj = generateBasicPayload(detailsObj, productKey, productId, productName, planCode)

                                console.log(basicDetailsObj);
                                anayticsForStepTwo(detailsObj);

                                let encryptBasicDetailsObj = aes.encrypt(secretKey, JSON.stringify(basicDetailsObj));

                                location.href = redirectionLink + (redirectionLink.includes("?") ? "&" : "?") + "details=" + encryptBasicDetailsObj;
                            }).catch(function (error) {
                                console.error(error);
                            })
                        }).catch(function (error) {
                            console.error(error);
                        })
                    }
                    form[0].reset();
                }).catch(function (error) {
                    console.log(error);
                })

            }).catch(function (error) {
                console.error(error);
            })
        }
    });

    if (backBtn) {
        backBtn.addEventListener("click", function (e) {
            e.preventDefault();
            var ctaText = e.currentTarget.innerText.trim();
            var ctaTitle = $('.term-form-title.second-screen-title').text().trim();
            var componentName = "knowledge center";
            ctaInteraction(ctaText,ctaTitle,componentName,'','');

            document.querySelector('.second-screen-form').classList.add('dsp-none');
            document.querySelector('.first-screen-form').classList.remove('dsp-none');

            document.querySelector('.term-form-title.second-screen-title').classList.add('dsp-none');
            document.querySelector('.term-form-title.first-screen-title').classList.remove('dsp-none');

            proceedBtn.style.display = "block";
            quoteBtn.style.display = "none";
            backBtn.style.display = "none";

            document.querySelector('.checkbox-wrapper').style.display = "none";
        });
    }

    const amountin = document.querySelector('#incomeip[data-validation="annualIncomeValidation"]');

    if (amountin) {
        amountin.addEventListener('input', function (event) {
            formatAndValidateAmountInput(event.currentTarget);
        });
    }

    Array.from($('.dropdown_container.term-campaign-dropdown li')).forEach(function (eleLi) {
        $(eleLi).on('click', function (event) {
            let curTarget = event.target.closest('li');
            if ($(curTarget).attr('data-value').toLowerCase() == 'select') {
                $(curTarget).parents('.dropdown_container.term-campaign-dropdown').next().addClass('dsp-block');
                $(curTarget).parents('.dropdown_container.term-campaign-dropdown').next().text('This field is required');
                $(curTarget).parents('.dropdown_container.term-campaign-dropdown').addClass('error-active');
            } else {
                $(curTarget).parents('.dropdown_container.term-campaign-dropdown').next().addClass('dsp-none');
                $(curTarget).parents('.dropdown_container.term-campaign-dropdown').next().text('');
                $(curTarget).parents('.dropdown_container.term-campaign-dropdown').removeClass('error-active');
            }
        })
    })

    const popupContainer = document.querySelector('.staffpopup-container');
    const crossIcon = document.querySelector('.cross_Img');
    const submitBtn = document.querySelector('.primary-btn');

    document.querySelectorAll('.radio-input').forEach(radio => {
        radio.addEventListener('click', function () {
            // Remove 'active' from all radio buttons
            document.querySelectorAll('.radio').forEach(r => r.classList.remove('active'));

            // Add 'active' class to parent radio div
            this.closest('.radio').classList.add('active');

            // Check selected value
            const isYesSelected = this.value === 'Y';

            if (popupContainer) {
                if (isYesSelected) {
                    popupContainer.style.display = 'flex';
                } else {
                    popupContainer.style.display = 'none';
                    if (localStorage.hasOwnProperty('staffPopupDetails')) {
                        localStorage.removeItem('staffPopupDetails');
                    }

                }
            }
        });
    });

    crossIcon.addEventListener('click', function () {
        const form = document.querySelector('.form-container');
        form.reset();
        popupContainer.style.display = 'none';
        const noRadio = document.querySelector('.radio-input[value="N"]');
        if (noRadio) {
            document.querySelectorAll('.radio-input').forEach(radio => {
                radio.checked = false;
            });

            document.querySelectorAll('.radio').forEach(radioDiv => {
                radioDiv.classList.remove('active');
            });

            noRadio.checked = true;
            noRadio.closest('.radio').classList.add('active');
        }
    });

    submitBtn.addEventListener('click', function (e) {
        e.preventDefault(); // prevent form submission

        var form = $('.form-container:visible');
        var formvalidation = isFormValid(form);

        if (form.find('input').hasClass('error-active')) {
            formvalidation = false
        }

        dropdownValidation();

        if (formvalidation) {
            const form = document.querySelector('.form-container');
            const employer = form.querySelector('.selectedText')?.textContent.trim();
            const employeeCode = form.querySelector('.employee-popup-input')?.value.trim();

            localStorage.setItem('staffPopupDetails', JSON.stringify({
                employer: employer,
                employeeCode: employeeCode
            }));
            form.reset();
            popupContainer.style.display = 'none'; 
        }
    });


});

/* DOB calender Initialization */
function dobCalenderInitialization() {
    const currentDate = new Date();
    const inputField = document.querySelectorAll("#dateinput");
    if (inputField.length > 0) {
        inputField.forEach(function (inputField) {
            if (!inputField.datePicker) {
                inputField.datePicker = datePicker;
                var datePicker = airDatePickerFn(inputField);
                inputField.datePicker = datePicker;

                // Event listener for input changes
                inputField.addEventListener('input', function (event) {
                    var inputValue = inputField.value;
                    var inputValue = inputField.value;

                    // Remove any characters that are not digits or slash (/)
                    var sanitizedValue = inputValue.replace(/[^\d\/]/g, '');
                    // Update the input field value with the sanitized value
                    inputField.value = sanitizedValue;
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
                            if (inputField.dataset.key == 'childValidation') {
                                if (isOlderThan18(inputValue)) {
                                    datePicker.selectDate(selectedDate);
                                    $(this).removeClass('error-active');
                                    $(this).next('.error-txt').hide().text('');
                                } else {
                                    $(this).addClass('error-active');
                                    $(this).next('.error-txt').show().text('DOB Should be 18 Above');
                                }
                            } else {
                                datePicker.selectDate(selectedDate);
                            }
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
                        if (inputValue.length > 10) {
                            inputField.value = inputValue.value.slice(0, 10);
                        }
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

                    if (inputValue == '') {
                        $(inputField).removeClass('error-active');
                        $(inputField).next('.error-txt').removeClass('d-block');
                    }
                });

                // Event listener for date selection
                datePicker.on('selectDate', function (date) {
                    var formattedDate = formatDate(date); // Custom function to format date as "dd/mm/yyyy"
                    inputField.value = formattedDate;
                    datePicker.hide();
                });

                inputField.addEventListener('keydown', function (event) {
                    if ((inputField.value.length === 2 || inputField.value.length === 5) && !['Backspace', 'Delete'].includes(event.key)) {
                        event.preventDefault(); // Prevent typing more than 2 digits for day and month
                    } else if (inputField.value.length >= 10 && !['Backspace', 'Delete'].includes(event.key)) {
                        if (inputField.value.length > 10) {

                            inputField.value = inputField.value.slice(0, 10);
                        }
                        event.preventDefault(); // Prevent typing more than 4 digits for year
                    }
                });
            }
        });
    }
}
/* DOB calender Initialization */


function airDatePickerFn(element) {
    var currentDate = new Date()
    var eighteenYearsAgo = new Date(currentDate.getFullYear() - 18, currentDate.getMonth(), currentDate.getDate());
    if (element.dataset.key == 'childValidation') {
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
            locale: {
                days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                daysMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
                months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
                monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                dateFormat: 'dd/MM/yyyy',
            },
            onSelect: function (formattedDate) {
                $(element).removeClass('error-active');
                $(element).next().removeClass('d-block');
                $(element).next().text('');
            },
            maxDate: eighteenYearsAgo
        });
    } else {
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
            locale: {
                days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                daysMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
                months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
                monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                dateFormat: 'dd/MM/yyyy',
            },
            onSelect: function () {
                $(element).removeClass('error-active');
                $(element).next().next().removeClass('d-block');
                $(element).next().next().text('');
            },
            maxDate: new Date()
        });
    }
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

function crossIconFunctionalityEvents() {
    var crossIcons = $('.input-div .right-icon-place');
    var inputFields = $('.input-div input');

    // Event handler for cross icon clicks
    crossIcons.on('click', function (event) {
        var inputWrapper = $(event.target).closest('.input-div');
        var inputField = inputWrapper.find('input');

        // Check if the input field's ID is 'dateinput'
        if (inputField.attr('id') !== 'dateinput') {
            inputField.val('');
            inputField.removeClass('error-active');
            inputWrapper.find('.error-txt').text('');
            $(this).hide();
            if (inputField[1].id == "mobnumber") {
                inputField[1].parentElement.classList.remove('error-active');
            }
        }
    });

    // Event handler for input changes
    inputFields.on('input', function (event) {
        var inputField = $(event.target);

        // Check if the input field's ID is 'dateinput'
        if (inputField.attr('id') !== 'dateinput') {
            var crossIcon = inputField.closest('.input-div').find('.right-icon-place');
            if (crossIcon.length) {
                if (inputField.val().trim() !== '') {
                    crossIcon.show();
                } else {
                    crossIcon.hide();
                }
            }
        } else {
            // Hide cross icon for the input field with ID 'dateinput'
            $(event.target).closest('.input-div').find('.right-icon-place').hide();
        }
    });
}

function generateBasicPayload(detailsObj, productKey, productId, productName, planCode) {

    let basicDetailsObj = {};

    // if (productKey == "RSIP") {
    //     basicDetailsObj.basicDetails.policyHolder.disclamer2 = true
    // }
    // if (productKey == "GPP") {
    //     basicDetailsObj.basicDetails.policyHolder.disclamer2 = true
    //     basicDetailsObj.basicDetails.policyHolder.isWithOutDetail = false
    // }

    return basicDetailsObj = {
        "analyticsId": "analyticsId",
        "channelName": "channelName",
        "channelId": "channelId",
        "leadId": detailsObj.basicDetails.policyHolder.leadId,
        "mobileNumber": detailsObj.basicDetails.policyHolder.mobileNumber,
        "emailId": detailsObj.basicDetails.policyHolder.emailId,
        "productId": productId,
        "productName": productName,
        "planCode": planCode,
        "dateOfBirth": detailsObj.basicDetails.policyHolder.dateOfBirth ? convertDateFormat(detailsObj.basicDetails.policyHolder.dateOfBirth) : detailsObj.basicDetails.policyHolder.dateOfBirth,
        "userStage": "basic_info",
        "nvestId": "nvestId",
        "applicationNumber": detailsObj.applicationNo,
        "branchCode": "",
        "basicDetails": {
            "policyHolder": {
                "fullName": detailsObj.basicDetails.policyHolder.fullName,
                "countryCode": detailsObj.basicDetails.policyHolder.countryCode,
                "mobileNumber": detailsObj.basicDetails.policyHolder.mobileNumber,
                "dateOfBirth": detailsObj.basicDetails.policyHolder.dateOfBirth ? convertDateFormat(detailsObj.basicDetails.policyHolder.dateOfBirth) : detailsObj.basicDetails.policyHolder.dateOfBirth,
                "emailId": detailsObj.basicDetails.policyHolder.emailId,
                "gender": detailsObj.basicDetails.policyHolder.gender,
                "buyFor": detailsObj.basicDetails.policyHolder.buyFor,
                "disclamer1": true,
                "isSmoker": detailsObj.basicDetails.policyHolder.isSmoker,
                "proposalType": "Individual",
                "leadId": detailsObj.basicDetails.policyHolder.leadId,
                "firstname": detailsObj.basicDetails.policyHolder.firstname,
                "lastname": detailsObj.basicDetails.policyHolder.lastname,
                "middlename": detailsObj.basicDetails.policyHolder.middlename,
                "lead_source": "Website Buy Online",
                "utm_content": "",
                "utm_source": "",
                "utm_campaign": "",
                "dateofPolicyStart": new Date().toISOString(),
                "whatsappDisclaimer": false,
                "pincode": detailsObj?.basicDetails?.policyHolder?.pincode,
                "City": detailsObj?.basicDetails?.policyHolder?.City,
                "occupation": detailsObj?.basicDetails?.policyHolder?.occupation,
                "educationType": detailsObj?.basicDetails?.policyHolder?.educationType,
                "annualIncome": detailsObj?.basicDetails?.policyHolder?.annualIncome,
                "smoking": detailsObj?.basicDetails?.policyHolder?.smoking ? detailsObj?.basicDetails?.policyHolder?.smoking.includes('yes') ? "Y" : "N" : "",
                "residentialstatus": detailsObj?.basicDetails?.policyHolder?.residentialstatus,
                "indiaFirstStaff": detailsObj.basicDetails.policyHolder.indiaFirstStaff,
            },
            "insuredPerson": {}
        }
    }
}

function convertDateFormat(dateString) {
    // Split the date by '-'
    let parts = dateString.split('-');

    // Return the new formatted date as 'yyyy-mm-dd'
    return `${parts[0]}-${parts[2]}-${parts[1]}`;
}

function dropdownValidation() {
    Array.from($('.dropdown_container.term-campaign-dropdown:visible')).forEach(function (ele) {
        if ($(ele).find('.selectedText').text().toLowerCase() == 'select') {
            $(ele).next().addClass('dsp-block');
            $(ele).next().text('This field is required');
            $(ele).addClass('error-active');
        } else {
            $(ele).next().addClass('dsp-none');
            $(ele).next().text('');
            $(ele).removeClass('error-active');
        }
    })
}

function formatAndValidateAmountInput(input) {
    let value = input.value.replace(/[^\d]/g, '');
    value = value.replace(/^0+/, '');
    value = Number(value).toLocaleString('en-IN');
    if (value == '0') {
        value = '';
    }
    input.value = value;
}
