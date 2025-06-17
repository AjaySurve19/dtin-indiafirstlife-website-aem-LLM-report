import { isFormValid } from "../../../navigationifl/header/js/validation";
// import { callTokenization, callGetLeadCreationApi } from "./api";
import { callTokenization, callGetLeadCreationApi, callTokenLead, callGoalsHome } from "./api";

document.addEventListener('DOMContentLoaded', function () {

    dobCalenderInitialization();
    crossIconFunctionalityEvents();
    let cookieObj = {};

    const allWrappers = document.querySelectorAll(".term-insurance-form .input-wrapper");

    const proceedBtn = document.getElementById("proceed-btn");
    const quoteBtn = document.getElementById("personalized-quote");
     // Show only first 3 input-wrapper elements
     allWrappers.forEach((wrapper, index) => {
        wrapper.classList.toggle("visible", index < 3);
    });

    proceedBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        e.preventDefault(); // Prevent form submission
        var form = $('.term-insurance-form:visible');
        var formvaldation = isFormValid(form);
        
        if (form.find('input').hasClass('error-active')) {
            formvaldation = false
        }

        if (formvaldation) {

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
            allWrappers.forEach((wrapper, index) => {
                wrapper.classList.toggle("visible", index >= 3);
            });

            // Optionally hide the first 3
            allWrappers.forEach((wrapper, index) => {
                if (index < 3) wrapper.classList.remove("visible");
            });

            proceedBtn.style.display = "none";
            quoteBtn.style.display = "block";
            document.querySelector('.checkbox-wrapper').style.display = "block";

        }

    });

    quoteBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        e.preventDefault(); // Prevent form submission
        var form = $('.term-insurance-form:visible');
        var formvaldation = isFormValid(form);
        
        if (form.find('input').hasClass('error-active')) {
            formvaldation = false
        }

        if (formvaldation) {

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
                    var res = JSON.parse(aes.decrypt(secretKey,res));  // will write after api success

                    var elememt = "";
                    if (e.currentTarget != null) {
                        elememt = e.currentTarget;
                    } else {
                        elememt = e.target;
                    }

                    if (elememt.hasAttribute("data-sucess-redirect")  && elememt.getAttribute("data-sucess-redirect") != "null" && elememt.getAttribute("data-sucess-redirect") != "") {
                        // callTokenLead().then(function (access_token) {
                            // let popupParentEle = elememt.parentElement.parentElement;
                            // callGoalsHome(access_token, res, popupParentEle).then(function (res) {
                            //     console.log(res);

                            //     let detailsObj = aes.decrypt(secretKey, res.response);
                            //     detailsObj = JSON.parse(detailsObj);

                            //     let basicDetailsObj = {};

                            //     let productKey = popupParentEle.parentElement.parentElement.dataset.productkey;
                            //     let productId = popupParentEle.querySelector('input[name=productId]').value;
                            //     let productName = popupParentEle.querySelector('input[name=productName]').value;
                            //     let planCode = popupParentEle.querySelector('input[name=planCode]').value;

                            //     basicDetailsObj = generateBasicPayload(detailsObj, productKey, productId, productName, planCode)

                            //     console.log(basicDetailsObj);

                            //     let encryptBasicDetailsObj = aes.encrypt(secretKey, JSON.stringify(basicDetailsObj));

                            //     location.href = redirectionLink + "?details=" + encryptBasicDetailsObj;
                            // }).catch(function (error) {
                            //     console.error(error);
                            // })
                        // }).catch(function (error) {
                            // console.error(error);
                        // })


                        // location.href = elememt.getAttribute("data-sucess-redirect");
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
