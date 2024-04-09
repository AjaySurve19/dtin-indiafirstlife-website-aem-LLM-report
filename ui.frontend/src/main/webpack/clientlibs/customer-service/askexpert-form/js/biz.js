export function generateLeadCreation(clientData, identifer) {
    let reqObj = {};

    if (identifer == 'bookCall') {
        clientData.comments = 'Urgent Urgent Urgent';
    } else {
        clientData.comments = `${clientData.time},${clientData.date}`;
    }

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
            "lastname": clientData.lastname,
            "firstname": clientData.firstname,
            "quoteid": "",
            "city": "",
            "utm_content": "",
            "pincode": "",
            "rapidLeadId": "",
            "mobilenumber": clientData.mobileno,
            "sourceName": "Website",
            "gender": clientData.gender,
            "benefitoptions": "",
            "productname": getProductName(),
            "comments": clientData.comments
        }
    }

    return reqObj;
}

export function getProductName(productName) {
    var productName = "";
    if (document.querySelector(".prod-detail-leftupper h1") != null) {
        productName = document.querySelector(".prod-detail-leftupper h1").innerText;
    } 
    return productName;
}

export function genertaeOnlinelead(clientData, identifer) {
    let reqObj = {};

    reqObj = {
            "lead_info": {
                "first_name":clientData.firstname,
                "last_name": clientData.lastname,
                "mobile":clientData.mobileno,
                "email": "",
                "lead_form": "",
                "Income": 0,
                "DND": false,
                "IsHNI": false,
                "IsNRI": false,
                "IsCustomerOnPortal": false,
                "Newsletter": false
            }
        
    }

    return reqObj;
}
