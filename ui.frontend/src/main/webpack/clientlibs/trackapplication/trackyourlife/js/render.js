import { callGetPolicyStatusApi, callGetPtsDataApi } from "./api";

export function renderMyApplication(applicationObj) {
    // console.log(applicationObj);

    let policyDetails = applicationObj?.policyDetails;

    policyDetails.forEach(function (policyDetailEle) {

        let applicationReqObj = {
            "ESB_PolicyStatus_Req": {
                "Application_No": policyDetailEle?.ApplicationNumber
            }
        }

        // callGetPolicyStatusApi(applicationReqObj).then(function (res) {

        //     console.log(res);

        //     res = {
        //         "ESB_PolicyStatus_Resp": {
        //             "Status": "Inforce",
        //             "PolicyNumber": "10924423",
        //             "ContractStatus": "Contract Created Successfully."
        //         }
        //     }

        //     let policyStatus = res?.ESB_PolicyStatus_Resp?.Status;

        //     $('.policy-app-status').append(generateApplicationHTML(policyDetailEle, policyStatus));

        // }).catch(function (error) {

        //     console.error(error);

        // })

        callGetPtsDataApi(policyDetailEle?.ApplicationNumber).then(function (res) {
            console.log(res);
        }).catch(function (error) {
            console.error(error);
        })

        let res = {
            "ESB_PolicyStatus_Resp": {
                "Status": "Inforce",
                "PolicyNumber": "10924423",
                "ContractStatus": "Contract Created Successfully."
            }
        }

        let policyStatus = res?.ESB_PolicyStatus_Resp?.Status;

        $('.policy-app-status').html("");
        $('.policy-app-status').append(generateApplicationHTML(policyDetailEle, policyStatus));

    })

}


function generateApplicationHTML(data, policyStatus) {

    console.log(data);
    console.log(policyStatus);

    let applicationDate = formatDate(data.ApplicationDate);

    var myApplicationHTML = '<div class="applino-data">' +
        '    <ul class="applidata-lists">' +
        '        <li class="applidata-srno">1</li>' +
        '        <li class="applidata-no' + data.ApplicationNumber + '</li>' +
        '        <li class="applidata-data-time">' + applicationDate.date + ' <span class="applidata-time">' + applicationDate.time + '</span></li>' +
        '        <li class="product-selected-data">' + data.ProductName + '</li>' +
        '        <li class="applistatus">' +
        '            <div class="rejectedwrapper">' +
        '                <img src="/content/dam/ifliwebsite/track-application/rejected-status.svg" alt="" class="rejected-img">' +
        '                <span class="rejected-status">Rejected</span>' +
        '            </div>' +
        '            <div class="approvedwrapper">' +
        '                <img src="/content/dam/ifliwebsite/trackapplication/rejected-status.svg" alt="" class="rejected-img">' +
        '                <span class="rejected-status">Approved</span>' +
        '            </div>' +
        '            <div class="inprocesswrapper">' +
        '                <img src="/content/dam/ifliwebsite/trackapplication/rejected-status.svg" alt="" class="rejected-img">' +
        '                <span class="rejected-status">In Process</span>' +
        '            </div>' +
        '            <div class="track-btn-wrapper">' +
        '                <button class="track-now-btn">Track Now</button>' +
        '' +
        '            </div>' +
        '        </li>' +
        '    </ul>' +
        '</div>';

    return myApplicationHTML;
}

function formatDate(inputDate) {
    // Create a Date object from the input string
    const date = new Date(inputDate);

    // Get the day, month, year, hours, and minutes from the Date object
    const day = date.getDate();
    const month = date.getMonth() + 1; // Months are zero-based, so add 1
    const year = date.getFullYear();
    const hours = date.getHours();
    const minutes = date.getMinutes();

    // Format the date and time components
    const formattedDate = `${day.toString().padStart(2, '0')}/${month.toString().padStart(2, '0')}/${year}`;
    const formattedTime = `${hours % 12 || 12}:${minutes.toString().padStart(2, '0')} ${hours < 12 ? 'AM' : 'PM'}`;

    // Create an object to hold date and time
    const formattedDateTime = {
        date: formattedDate,
        time: formattedTime
    };

    return formattedDateTime;
}

