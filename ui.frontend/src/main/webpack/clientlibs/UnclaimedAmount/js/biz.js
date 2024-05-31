/* generateUnclaimAount request */
export function generateUnclaimAmountRequest(){
    var unclaimAmountJson = {};
    var inputFieldsWithDataAttributes = document.querySelectorAll('.unclm-form [data-key]');

    inputFieldsWithDataAttributes.forEach(function (input) {
        if (!input.classList.contains('dsp-none')) {
            if(input.tagName != 'A'){
                var dataKey = input.getAttribute('data-key');
                if (input.value || input.innerText) {
                    var inputValue = input.value ? input.value : input.innerText;
                    if(inputValue){
                        if(dataKey == 'category'){
                            unclaimAmountJson[dataKey] = input.querySelector('.active').getAttribute('data-category');
                        }else if(dataKey == 'dateOfBirth'){
                            var date = changeDateFormate(inputValue);
                            unclaimAmountJson[dataKey] = date;
                        }
                        else {
                            unclaimAmountJson[dataKey] = inputValue;
                        }                        
                    }                     
                }
            }
        }

    });

    unclaimAmountJson.policyNumber = unclaimAmountJson.policyNumber ? unclaimAmountJson.policyNumber : "";
    unclaimAmountJson.dateOfBirth = unclaimAmountJson.dateOfBirth ? unclaimAmountJson.dateOfBirth : "";
    unclaimAmountJson.category = unclaimAmountJson.category ? unclaimAmountJson.category : "";

    /* encrypt request body */
    var unclaimAmountRequest = aes.encrypt(secretKey, JSON.stringify(unclaimAmountJson));

    return unclaimAmountRequest;
    
}

function changeDateFormate(date){
    var dateArr = date.split('/');
    var rearrangedDate = dateArr[1] + '/' + dateArr[0] + '/' + dateArr[2];

    return rearrangedDate;
}