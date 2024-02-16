var policyDetailsRequest = {};
/* getcustomerdetails request Start */
export function generateGetPolicyDetailsIdhRequest() {
    policyDetailsRequest = {};
    var inputFieldsWithDataAttributes = document.querySelectorAll('.unclm-form [data-key]');

    inputFieldsWithDataAttributes.forEach(function (input) {
        if (!input.classList.contains('dsp-none')) {
            if(input.tagName != 'A'){
                var dataKey = input.getAttribute('data-key');
                if (input.value || input.innerText) {
                    var inputValue = input.value ? input.value : input.innerText;
                    policyDetailsRequest[dataKey] = inputValue;
                }
            }
        }

    });

    policyDetailsRequest.PolicyNumber = policyDetailsRequest.PolicyNumber ? policyDetailsRequest.PolicyNumber : "";
    policyDetailsRequest.AppNo = policyDetailsRequest.AppNo ? policyDetailsRequest.AppNo : "";

    return policyDetailsRequest;
}