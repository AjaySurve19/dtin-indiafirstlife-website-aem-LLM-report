var req = {};
export function generateLeadCreationRequest() {
    var inputFieldsWithDataAttributes = document.querySelectorAll('.ask-expert [data-key]');

    inputFieldsWithDataAttributes.forEach(function (input) {

        if (input.tagName != 'BUTTON') {
            var dataKey = input.getAttribute('data-key');
            if (input.value || input.innerText) {
                var inputValue = input.value ? input.value : input.innerText;
                if (dataKey && inputValue) {
                    if (dataKey == "fullname") {
                        splitFullName(inputValue);
                    }else if (dataKey == "gender") {
                        req[dataKey] = input.closest('.gender-opt').querySelector('.selected p').innerText.trim();
                    } else {
                        req[dataKey] = inputValue;
                    }
                }
            }
        }

    });

    req.source = "Website",
        req.DOB = req.DOB ? req.DOB : "",
        req.middlename = req.middlename ? req.middlename : "",
        req.lastname = req.lastname ? req.lastname : "",
        req.comment = req.comment ? req.comment : "",
        req.emailid = req.emailid ? req.emailid : "",
        req.income = "",
        req.AnnualSavingsRequiredforCRM = "",
        req.applicationno = "",
        req.benefitoptions = "",
        req.city = "",
        req.DeductionUnder80C = "",
        req.DND = true,
        req.isCustomerOnPortal = false,
        req.IsHNI = false,
        req.IsNRI = false,
        req.leadForm = "",
        req.NetGapinRetirementCorpus = "",
        req.Newsletter = true,
        req.paymentfrequency = "",
        req.pincode = "",
        req.premium = "",
        req.premiumfrequency = "",
        req.productname = "",
        req.quoteid = "",
        req.rapidLeadId = "",
        req.staffDetails = "",
        req.state = "",
        req.sumAssuredAmount = "",
        req.utm_campaign = "",
        req.utm_content = "",
        req.utm_medium = "",
        req.VisitorID = ""
    return req;
}

export function updateGenerateLeadCreationRequest(requestData, bookCallData) {
    var bookDate = bookCallData.target.closest(".popup-content").querySelector(".pick-date .datecal").value;
    var timeSlot = bookCallData.target.closest(".popup-content").querySelector(".book-slot .select").getAttribute("placeholder");

    requestData.comment = requestData.comment + " " + bookDate + " " + timeSlot;

    return requestData;
}

function splitFullName(fullName) {
    const nameArray = fullName.trimEnd().split(' ');
    const lengthNameArray = nameArray.length;

    if (lengthNameArray == 1) {
        req.firstname = nameArray[0];
    } else if (lengthNameArray == 2) {
        req.firstname = nameArray[0];
        req.lastname = nameArray[1];
    } else {
        req.firstname = nameArray[0];
        req.middlename = nameArray.slice(1, lengthNameArray - 1).join(' ');
        req.lastname = nameArray[lengthNameArray - 1];
    }

}