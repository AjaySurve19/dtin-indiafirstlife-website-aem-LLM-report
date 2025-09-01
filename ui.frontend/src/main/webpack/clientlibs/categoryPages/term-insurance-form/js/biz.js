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
    let fullName = cookieObj.fullname.split(" ");
    let firstName = fullName[0].trim();
    let lastName = fullName[1].trim();

    //let formattedIncome = cookieObj.incomeip;
    // let incomeFormatted = "0.00";
    // if (formattedIncome) {
    //     let cleanIncome = formattedIncome.replace(/,/g, '');
    //    incomeFormatted = parseFloat(cleanIncome).toFixed(2);
    // }

    let staffPopupDetails = localStorage.getItem('staffPopupDetails');
    let indiaFirstStaff = { status: "N" };

    if(staffPopupDetails){
        staffPopupDetails = JSON.parse(localStorage.getItem('staffPopupDetails'));
        indiaFirstStaff = {
            status: "Y",
            employeeCode: staffPopupDetails.employeeCode,
            employeer: staffPopupDetails.employer
        };
    }


    let leadCreationReqObj = {
        "source": cookieObj.leadSource ? cookieObj.leadSource : "",
        "DOB": cookieObj.dateinput ? cookieObj.dateinput : "",
        "emailid": cookieObj.email ? cookieObj.email : "",
        "firstname": firstName,
        "middlename": "",
        "lastname": lastName,
        "mobileNumber": cookieObj.mobileNo ? cookieObj.mobileNo : "",
        // "income": "",
        "income": cookieObj.incomeip ? Number(cookieObj.incomeip.replace(/,/g, '')) : "",
        // "income": cookieObj.income ? Number(cookieObj.income.replace(/,/g, '')) : "",
        "gender": cookieObj.gender ? cookieObj.gender : "",
        "buyFor": cookieObj.buyFor ? cookieObj.buyFor : "",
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
        "pincode": "",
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
        "utm_medium":cookieObj.utm_medium,
        "VisitorID": "",
        "comment": commentVal,
        "indiaFirstStaff": indiaFirstStaff,
    }


    return leadCreationReqObj;
}


export function generateGoalsLeadCreation(res) {
    let leadId = res.Message.split(" ").pop();
    let cookieObj = localStorage.getItem('cookieObj');

    if (cookieObj) {
        cookieObj = JSON.parse(localStorage.getItem('cookieObj'));
    }

    let fullName = cookieObj?.fullname.split(" ");
    let firstName = fullName[0].trim();
    let lastName = fullName[1].trim();
    let productId = document.querySelector('input[name=productId]').value;
    let productName = document.querySelector('input[name=productName]').value;
    let planCode = document.querySelector('input[name=planCode]').value;
    let cookieGender = cookieObj.gender.toLowerCase() == "male" ? 'Male' :
        cookieObj.gender.toLowerCase() == "female" ? 'Female' : 'Others';

    // Array of Choice objects
    // const educationOptions = [
    //     { key: "10", value: "Below 10th" },
    //     { key: "SC", value: "10th Pass" },
    //     { key: "12", value: "12th Pass" },
    //     { key: "DP", value: "Diploma" },
    //     { key: "GR", value: "Graduate" },
    //     { key: "PG", value: "Post Grad." },
    //     { key: "PA", value: "Post Graduate and Above" },
    //     { key: "IL", value: "Illiterate" }
    // ];

    // Create an object to store the mapping
    // const mappedChoices = {};

    // Map value to key
    // educationOptions.forEach(choice => {
    //     mappedChoices[choice.value] = choice.key;
    // });

    // Array of Choice objects
    // const choices = [
    //     { key: "SALR", value: "Salaried" },
    //     { key: "PROF", value: "Professional" },
    //     { key: "SELF", value: "Self-employed" },
    //     { key: "Business", value: "Business" },
    //     { key: "RETD", value: "Retired" },
    //     { key: "STUD", value: "Student" },
    //     { key: "HSWF", value: "Housewife" },
    //     { key: "AGRI", value: "Agriculturist" },
    //     { key: "OTHR", value: "Others" }
    // ];

    // Create an object to store the mapping
    // const mappedChoicesOccupation = {};

    // Map value to key
    // choices.forEach(choice => {
    //     mappedChoicesOccupation[choice.value] = choice.key;
    // });

    // let labelText = $('#residentSelect')
    //     .parents('.child-plan-form-wrapper')
    //     .find('label')
    //     .text()
    //     ?.toLowerCase();

    // let residentialstatus = cookieObj?.[labelText] ?? null;

    // const ageProofMapping = {
    //     RNT: "PC",
    //     NRI: "PC",
    //     OCI: "PS",
    //     FNIO: "PS",
    //     PIO: "PS"
    // };

    let isSmoking = cookieObj.smoking 
    ? (cookieObj.smoking.toLowerCase() === "yes" ? 'yes' : 'no') 
    : '';

    let staffPopupDetails = localStorage.getItem('staffPopupDetails');
    let indiaFirstStaff = { status: "N" };

    if(staffPopupDetails){
        staffPopupDetails = JSON.parse(localStorage.getItem('staffPopupDetails'));
        indiaFirstStaff = {
            status: "Y",
            employeeCode: staffPopupDetails.employeeCode,
            employeer: staffPopupDetails.employer
        };
    }

    let requestObj = {
        "analyticsId": "analyticsId",
        "channelName": "channelName",
        "channelId": "channelId",
        "leadId": leadId,
        "mobileNumber": cookieObj.mobileNo ? cookieObj.mobileNo : "",
        "emailId": cookieObj.email ? cookieObj.email : "",
        "productId": productId,
        "productName": productName,
        "planCode": planCode,
        "dateOfBirth": cookieObj.dateinput ? cookieObj.dateinput : "",
        "userStage": "basic_info",
        "nvestId": "nvestId",
        "applicationNumber": "",
        "branchCode": "",
        "source": "",
        "basicDetails": {
            "policyHolder": {
                "fullName": firstName + " " + lastName,
                "countryCode": "91",
                "mobileNumber": cookieObj.mobileNo ? cookieObj.mobileNo : "",
                "dateOfBirth":cookieObj.dateinput ? convertDateFormat(cookieObj.dateinput) : "",
                "emailId": cookieObj.email ? cookieObj.email : "",
                "gender": cookieGender ? cookieGender : "",
                "buyFor":  cookieObj.buyFor ? cookieObj.buyFor : "",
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
                "isSmoker": isSmoking,
                "whatsappDisclaimer": false,
                "pincode": cookieObj?.pincode ? cookieObj?.pincode : "",
                "City": "",
                "occupation": cookieObj?.occupation,
                "educationType": cookieObj?.educationalQualification,
                "annualIncome": cookieObj.incomeip ? Number(cookieObj.incomeip.replace(/,/g, '')) : "",
                "smoking": isSmoking,
                "residentialstatus": cookieObj.resident || 0,
                "indiaFirstStaff": indiaFirstStaff,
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