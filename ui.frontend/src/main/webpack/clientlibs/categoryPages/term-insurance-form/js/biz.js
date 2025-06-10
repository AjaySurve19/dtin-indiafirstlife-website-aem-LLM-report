export function generateLeadCreationRequest() {
    debugger;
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

    let leadCreationReqObj = {
        "source": "Homepage Goals",
        "DOB": cookieObj.dateinput,
        "emailid": cookieObj.email,
        "firstname": firstName,
        "middlename": "",
        "lastname": lastName,
        "mobileNumber": cookieObj.mobileNo,
        "income":"",
        // "income": cookieObj.income ? Number(cookieObj.income.replace(/,/g, '')) : "",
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
        "comment": commentVal
    }


    return leadCreationReqObj;
}