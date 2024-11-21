/* generateUnclaimAount request */
export function generateUnclaimAmountRequest() {
    var unclaimAmountJson = {};
    var inputFieldsWithDataAttributes = document.querySelectorAll('.unclm-form [data-key]');

    // Loop through each input element with data-key attribute
    inputFieldsWithDataAttributes.forEach(function (input) {
        // Only consider visible fields (not with class 'dsp-none')
        if (!input.classList.contains('dsp-none')) {
            if (input.tagName != 'A') {  // Ignore anchor elements
                var dataKey = input.getAttribute('data-key');
                // Check if the input has a value or innerText
                if (dataKey === 'minimumFuzzScore') {
                    input.value = input.dataset.value
                }
                if (input.value || input.innerText) {
                    var inputValue = input.value ? input.value : input.innerText;
                    if (dataKey === 'minimumFuzzScore') {
                        inputValue = input.dataset.value
                    }
                    if (inputValue) {
                        // Special handling for specific fields
                        if (dataKey === 'category') {
                            // Assuming the active category is selected, get its value
                            unclaimAmountJson[dataKey] = input.querySelector('.active').getAttribute('data-category');
                        }
                        else if (dataKey === 'minimumFuzzScore') {
                            let value = input.dataset.value
                            unclaimAmountJson[dataKey] = value;
                        } else if (dataKey === 'dateOfBirth') {
                            // Assuming a date format conversion is required
                            var date = changeDateFormate(inputValue);
                            unclaimAmountJson[dataKey] = date;
                        } else {
                            unclaimAmountJson[dataKey] = inputValue;
                        }
                    }
                }
            }
        }
    });

    // Ensure that required fields have default empty values if not present
    unclaimAmountJson.customerName = unclaimAmountJson.customerName || "";  // Add customerName if needed
    unclaimAmountJson.dateOfBirth = unclaimAmountJson.dateOfBirth || "";
    unclaimAmountJson.policyNumber = unclaimAmountJson.policyNumber || "";
    unclaimAmountJson.category = unclaimAmountJson.category || "";
    unclaimAmountJson.panNumber = unclaimAmountJson.panNumber || "";
    // unclaimAmountJson.minimumFuzzScore = unclaimAmountJson.minimumFuzzScore || "0";  // Set a default fuzz score

    if (unclaimAmountJson.customerName !== "" && unclaimAmountJson.dateOfBirth !== "") {
        unclaimAmountJson.minimumFuzzScore = unclaimAmountJson.minimumFuzzScore
    } else {
        unclaimAmountJson.minimumFuzzScore = "0"
    }

    if (unclaimAmountJson.customerName !== "" && unclaimAmountJson.dateOfBirth !== "" && unclaimAmountJson.policyNumber !== "" && unclaimAmountJson.category !== "" && unclaimAmountJson.panNumber !== "") {
        unclaimAmountJson.minimumFuzzScore = "0"
    }

    // Log the resulting object for debugging or further use
    console.log(unclaimAmountJson);

    /* encrypt request body */
    var unclaimAmountRequest = aes.encrypt(secretKey, JSON.stringify(unclaimAmountJson));

    return unclaimAmountRequest;

}

function changeDateFormate(date) {
    var dateArr = date.split('/');
    var rearrangedDate = dateArr[1] + '/' + dateArr[0] + '/' + dateArr[2];

    return rearrangedDate;
}