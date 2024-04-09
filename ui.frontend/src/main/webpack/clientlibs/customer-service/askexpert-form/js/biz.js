export function generateLeadCreation(clientData, identifer) {
    let reqObj = {};

    if (identifer == 'bookCall') {
        clientData.comments = 'Urgent Urgent Urgent';
    } else {
        clientData.comments = `${clientData.time},${clientData.date}`;
    }

    console.log(getProductName);

    reqObj = {
        "Eterm_CRM_Lead_Req": {
            "applicationno": "",
            "source": "Website",
            "utm_medium": "",
            "paymentfrequency": "",
            "sumAssuredAmount": "",
            "DOB": "",
            "utm_campaign": "",
            "premium": "",
            "state": "",
            "lastname": clientData.lastName,
            "firstname": clientData.firstName,
            "quoteid": "",
            "city": "",
            "utm_content": "",
            "pincode": "",
            "rapidLeadId": "",
            "mobilenumber": clientData.mobilevalue,
            "sourceName": "Website",
            "gender": clientData.gendervalue,
            "benefitoptions": "",
            "productname": prodcutNameVal,
            "comments": clientData.comments
        }
    }

    return reqObj;
}

export function getProductName(productName) {
    return productName;
}