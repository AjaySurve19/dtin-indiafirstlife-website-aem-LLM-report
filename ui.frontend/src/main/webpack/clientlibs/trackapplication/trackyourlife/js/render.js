import { callGetPolicyStatusApi, callGetPtsDataApi } from "./api";

export function renderMyApplication(applicationObj) {
    let policyDetails = applicationObj?.policyDetails;

    policyDetails.forEach(function (policyDetailEle) {
        let applicationReqObj = {
            "ESB_PolicyStatus_Req": {
                "Application_No": policyDetailEle?.ApplicationNumber
            }
        }

        // Assuming asynchronous API calls to get policy status and PTS data
        // Promise.all([
        //     callGetPolicyStatusApi(applicationReqObj),
        //     callGetPtsDataApi(policyDetailEle?.ApplicationNumber)
        // ]).then(function (responses) {

        //     let policyStatusRes = {
        //         "ESB_PolicyStatus_Resp": {
        //             "Status": "Inforce",
        //             "PolicyNumber": "10924423",
        //             "ContractStatus": "Contract Created Successfully."
        //         }
        //     };
        //     let ptsDataRes = {
        //         "PTS_DataResponse": [
        //             {
        //                 "AppNo": "UB8157648",
        //                 "policyno": "10897303",
        //                 "PTS_ReceivedTime": "2024-01-02 11:41:00",
        //                 "AppStatusDetail": "Policy Issued",
        //                 "PolicyIssuedt": "2023-12-31 00:00:00",
        //                 "Dispatchdt": "2024-01-05 00:00:00",
        //                 "DispatchAWBNo": "AX271683864IN",
        //                 "DispatchCourierName": "Speed Post",
        //                 "PODdt": ""
        //             }
        //         ],
        //         "Status": "success",
        //         "StatusCode": "0000"
        //     };

        //     let policyStatus = policyStatusRes?.ESB_PolicyStatus_Resp?.Status;

        //     $('.policy-app-status').html("");
        //     $('.policy-app-status').append(generateApplicationHTML(policyDetailEle, policyStatus, ptsDataRes));

        // }).catch(function (error) {
        //     console.error(error);
        // });

        let policyStatusRes = {
            "ESB_PolicyStatus_Resp": {
                "Status": "Inforce",
                "PolicyNumber": "10924423",
                "ContractStatus": "Contract Created Successfully."
            }
        };
        let ptsDataRes = {
            "PTS_DataResponse": [
                {
                    "AppNo": "UB8157648",
                    "policyno": "10897303",
                    "PTS_ReceivedTime": "2024-01-02 11:41:00",
                    "AppStatusDetail": "Policy Issued",
                    "PolicyIssuedt": "2023-12-31 00:00:00",
                    "Dispatchdt": "2024-01-05 00:00:00",
                    "DispatchAWBNo": "AX271683864IN",
                    "DispatchCourierName": "Speed Post",
                    "PODdt": ""
                }
            ],
            "Status": "success",
            "StatusCode": "0000"
        };

        let policyStatus = policyStatusRes?.ESB_PolicyStatus_Resp?.Status;


        // $('.policy-app-status').html("");
        $('.policy-app-status').append(generateApplicationHTML(policyDetailEle, policyStatus, ptsDataRes));
    });
}

function generateApplicationHTML(data, policyStatus, ptsData) {
    let applicationDate = formatDate(data.ApplicationDate);

    let html = `<div class="applino-data">
            <ul class="applidata-lists">
                <li class="applidata-srno">1</li>
                <li class="applidata-no">${data.ApplicationNumber}</li>
                <li class="applidata-data-time">${applicationDate.date} <span class="applidata-time">${applicationDate.time}</span></li>
                <li class="product-selected-data">${data.ProductName}</li>
                <li class="applistatus">
                    <div class="rejectedwrapper dsp-none">
                        <img src="/content/dam/ifliwebsite/track-application/rejected-status.svg" alt="" class="rejected-img">
                        <span class="rejected-status">Rejected</span>
                    </div>
                    <div class="approvedwrapper">
                        <img src="/content/dam/ifliwebsite/trackapplication/rejected-status.svg" alt="" class="rejected-img">
                        <span class="rejected-status">${policyStatus}</span>
                    </div>
                    <div class="inprocesswrapper dsp-none">
                        <img src="/content/dam/ifliwebsite/trackapplication/rejected-status.svg" alt="" class="rejected-img">
                        <span class="rejected-status">In Process</span>
                    </div>
                    <div class="track-btn-wrapper">
                        <button class="track-now-btn">Track Now</button>
                    </div>
                </li>
            </ul>
        </div>`;

    // Check if it's mobile or desktop and call the respective function
    // if (isMobile()) {
    //     html += ptsHTMLMobile(ptsData.PTS_DataResponse);
    // } else {
    //     html += ptsHTMLDesktop(ptsData.PTS_DataResponse);
    // }

    return html;
}


// function isMobile() {
//     // Add your logic to detect mobile devices
//     // For example, you can use window.innerWidth or window.matchMedia()
//     if ($(window).width() < 767) {
//         // change functionality for smaller screens
//         return true;
//     } else {
//         // change functionality for larger screens
//         return false; // For demonstration, assuming it's not a mobile device
//     }
// }

// function ptsHTMLDesktop(data) {
//     let html = '<div class="tracknow-section-desktop mobile-hidden dsp-none">';

//     html += `<div class="stepper-data">
//         <div class="left-stepper-section">
//             <img class="stepper-icon" src="/content/dam/ifliwebsite/track-application/succes.png" alt="">
//         </div>
//         <div class="right-track-data">
//             <p class="datetime-label">${data.DispatchCourierName} Time</p>
//             <p class="date-time-value">${data.PTS_ReceivedTime}</p>
//             <p class="stepper-text">${data.AppStatusDetail}</p>
//         </div>
//     </div>`;

//     html += '</div>';
//     return html;
// }

// function ptsHTMLMobile(dataArray) {
//     let html = '';

//     dataArray.forEach(function (data) {
//         html += `
//             <div class="tracknow-section-mobile desktop-hidden">
//                 <!-- Mobile HTML content here -->
//             </div>
//         `;
//     });

//     return html;
// }

function formatDate(inputDate) {
    const date = new Date(inputDate);
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    const hours = date.getHours();
    const minutes = date.getMinutes();

    const formattedDate = `${day.toString().padStart(2, '0')}/${month.toString().padStart(2, '0')}/${year}`;
    const formattedTime = `${hours % 12 || 12}:${minutes.toString().padStart(2, '0')} ${hours < 12 ? 'AM' : 'PM'}`;

    return {
        date: formattedDate,
        time: formattedTime
    };
}