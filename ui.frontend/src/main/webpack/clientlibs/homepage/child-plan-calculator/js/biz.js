export function generateLeadCreationRequest() {

    let cookieObj = localStorage.getItem('cookieObj');

    if (cookieObj) {
        cookieObj = JSON.parse(localStorage.getItem('cookieObj'));
    }

    let commentVal = cookieObj.invest;

    if (commentVal == 'Yes') {
        commentVal = commentVal + ' ready to invest in a market linked plan'
    } else {
        commentVal = commentVal + ' ready to invest in a market linked plan'
    }

    let fullName = cookieObj.yourName.split(" ");
    let firstName = fullName[0].trim();
    let lastName = fullName[1].trim();

    let leadCreationReqObj = {
        "source": "Website",
        "DOB": cookieObj.yourBDay,
        "emailid": cookieObj.email,
        "firstname": firstName,
        "middlename": "",
        "lastname": lastName,
        "mobileNumber": cookieObj.mobileNo,
        "income": cookieObj.income ? Number(cookieObj.income) : "",
        "gender": cookieObj.gender,
        "AnnualSavingsRequiredforCRM": "",
        "applicationno": "",
        "benefitoptions": "",
        "city": "",
        "DeductionUnder80C": "",
        "DND": true,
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
        "utm_medium": "",
        "VisitorID": "",
        "comment": commentVal
    }


    return leadCreationReqObj;
}