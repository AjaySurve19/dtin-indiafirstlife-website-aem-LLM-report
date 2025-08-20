export function generateLeadCreationRequest() {

    let cookieObj = localStorage.getItem('cookieObj');

    if (cookieObj) {
        cookieObj = JSON.parse(localStorage.getItem('cookieObj'));
    }

    let commentVal;
    let commentsValues = [];

    for (const key in cookieObj) {
        if (key.includes('comments')) {
            commentsValues.push(cookieObj[key]);
        }
    }
    commentVal = commentsValues.join(', ');
    let fullName = cookieObj?.yourName.split(" ");
    let firstName = fullName[0].trim();
    let lastName = fullName[1].trim();

    // let formattedIncome = cookieObj.amountincome;
    // let incomeFormatted = "0.00";
    // if (formattedIncome) {
    //     let cleanIncome = formattedIncome.replace(/,/g, '');
    //    incomeFormatted = parseFloat(cleanIncome).toFixed(2);
    // }

    let leadCreationReqObj = {
        "source": "Homepage Goals",
        "DOB": cookieObj.yourBDay,
        "emailid": cookieObj.email,
        "firstname": firstName,
        "middlename": "",
        "lastname": lastName,
        "mobileNumber": cookieObj.mobileNo,
        // "income" : incomeFormatted ? incomeFormatted : "",
        "income": cookieObj.amountincome ? Number(cookieObj.amountincome.replace(/,/g, '')) : "",
        "gender": cookieObj.gender,
        "AnnualSavingsRequiredforCRM": "",
        "applicationno": "",
        "benefitoptions": "",
        "city": "",
        "DeductionUnder80C": "",
        "DND": false,
        "isCustomerOnPortal": false,
        "IsHNI": false,
        "IsNRI": false,
        "leadForm": "",
        "NetGapinRetirementCorpus": "",
        "Newsletter": true,
        "paymentfrequency": "",
        "pincode": cookieObj.pincode,
        "premium": "",
        "premiumfrequency": "",
        "productname": "",
        "quoteid": "",
        "rapidLeadId": "",
        "staffDetails": "",
        "state": "",
        "sumAssuredAmount": "",
        "utm_campaign": "",
        "utm_content": "",
        "utm_medium": cookieObj.utm_medium,
        "VisitorID": "",
        "comment": commentVal
    }


    return leadCreationReqObj;
}

export function generateGoalsLeadCreation(res, popupParentEle) {

    let leadId = res.Message.split(" ").pop();
    let cookieObj = localStorage.getItem('cookieObj');

    if (cookieObj) {
        cookieObj = JSON.parse(localStorage.getItem('cookieObj'));
    }

    let fullName = cookieObj?.yourName.split(" ");
    let firstName = fullName[0].trim();
    let lastName = fullName[1].trim();
    let productId = popupParentEle.querySelector('input[name=productId]').value;
    let productName = popupParentEle.querySelector('input[name=productName]').value;
    let planCode = popupParentEle.querySelector('input[name=planCode]').value;
    // let cookieGender = cookieObj.comments_what_do_you_identify_.toLowerCase().includes('male') ? 'Male' :
    //     cookieObj.comments_what_do_you_identify_.toLowerCase().includes('female') ? 'Female' : 'Others';
    let cookieGender = cookieObj.gender.toLowerCase() == "male" ? 'Male' :
        cookieObj.gender.toLowerCase() == "female" ? 'Female' : 'Other';

    // Array of Choice objects
    const educationOptions = [
        { key: "10", value: "Below 10th" },
        { key: "SC", value: "10th Pass" },
        { key: "12", value: "12th Pass" },
        { key: "DP", value: "Diploma" },
        { key: "GR", value: "Graduate" },
        { key: "PG", value: "Post Grad." },
        { key: "PA", value: "Post Graduate and Above" },
        { key: "IL", value: "Illiterate" }
    ];

    // Create an object to store the mapping
    const mappedChoices = {};

    // Map value to key
    educationOptions.forEach(choice => {
        mappedChoices[choice.value] = choice.key;
    });

    // Array of Choice objects
    const choices = [
        { key: "SALR", value: "Salaried" },
        { key: "PROF", value: "Professional" },
        { key: "SELF", value: "Self-employed" },
        { key: "Business", value: "Business" },
        { key: "RETD", value: "Retired" },
        { key: "STUD", value: "Student" },
        { key: "HSWF", value: "Housewife" },
        { key: "AGRI", value: "Agriculturist" },
        { key: "OTHR", value: "Others" }
    ];

    // Create an object to store the mapping
    const mappedChoicesOccupation = {};

    // Map value to key
    choices.forEach(choice => {
        mappedChoicesOccupation[choice.value] = choice.key;
    });

    let labelText = $('#residentSelect')
        .parents('.child-plan-form-wrapper')
        .find('label')
        .text()
        ?.toLowerCase();

    let residentialstatus = cookieObj?.[labelText] ?? null;

    // const ageProofMapping = {
    //     RNT: "PC",
    //     NRI: "PC",
    //     OCI: "PS",
    //     FNIO: "PS",
    //     PIO: "PS"
    // };


    let requestObj = {
        "analyticsId": "analyticsId",
        "channelName": "channelName",
        "channelId": "channelId",
        "leadId": leadId,
        "mobileNumber": cookieObj.mobileNo,
        "emailId": cookieObj.email,
        "productId": productId,
        "productName": productName,
        "planCode": planCode,
        "dateOfBirth": cookieObj.yourBDay,
        "userStage": "basic_info",
        "nvestId": "nvestId",
        "applicationNumber": "",
        "branchCode": "",
        "source": "",
        "basicDetails": {
            "policyHolder": {
                "fullName": firstName + " " + lastName,
                "countryCode": "91",
                "mobileNumber": cookieObj.mobileNo,
                "dateOfBirth": convertDateFormat(cookieObj.yourBDay),
                "emailId": cookieObj.email,
                "gender": cookieGender,
                "buyFor": "Myself",
                "branchCode": "",
                "disclamer1": true,
                "whatsappDisclaimer": true,
                "proposalType": "Individual",
                "dateofPolicyStart": new Date().toISOString(),
                "leadId": leadId,
                "firstname": firstName,
                "lastname": lastName,
                "middlename": "",
                "lead_source": "Website Buy Online",
                "utm_content": "",
                "utm_source": "",
                "utm_campaign": "",
                "isSmoker": cookieObj?.comments_smoker ? cookieObj.comments_smoker.includes('Yes') ? "Y" : "N" : "",
                "whatsappDisclaimer": false,
                "pincode": cookieObj?.pincode,
                "City": "",
                "occupation": mappedChoicesOccupation[cookieObj?.occupation],
                "educationType": mappedChoices[cookieObj?.education],
                "annualIncome": cookieObj.amountincome ? Number(cookieObj.amountincome.replace(/,/g, '')) : "",
                "smoking": cookieObj?.comments_smoker ? cookieObj.comments_smoker.includes('Yes') ? "Y" : "N" : "",
                "residentialstatus": residentialstatus ? residentialstatus : "RNT",
            },
            "insuredPerson": {}
        }
    }

    return requestObj;
}

function convertDateFormat(inputDateStr) {
    // Split the input date string by '/'
    var parts = inputDateStr.split('/');

    // Rearrange the parts to form the desired format (YYYY-MM-DD)
    var formattedDateStr = parts[2] + '-' + parts[0].padStart(2, '0') + '-' + parts[1].padStart(2, '0');

    return formattedDateStr;
}