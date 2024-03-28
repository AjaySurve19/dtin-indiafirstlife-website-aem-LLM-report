import { callGetPolicyStatusApi, callGetPtsDataApi } from "./api";

export function renderMyApplication(applicationObj, identifier) {
    let policyDetails;

    if (identifier == 'emailMobile') {
        policyDetails = applicationObj;
    } else {
        policyDetails = applicationObj?.policyDetails;
    }

    $('.trackapplicationstatus').removeClass('dsp-none');

    policyDetails.forEach(function (policyDetailEle, index) {
        let applicationNumber;
        if (identifier == 'emailMobile') {
            applicationNumber = policyDetailEle.applicationNumber;
        } else {
            applicationNumber = policyDetailEle?.applicationNumber;
        }

        let applicationReqObj = {
            "ESB_PolicyStatus_Req": {
                "Application_No": applicationNumber,
            }
        }

        // Assuming asynchronous API calls to get policy status and PTS data
        // callGetPolicyStatusApi(applicationReqObj).then(function (res) {
        //     console.log(res);

        //     policyStatus = getStatus(responses?.ESB_PolicyStatus_Resp?.Status);

        // }).catch(function (error) {
        //     console.error(error);
        // })

        // callGetPtsDataApi(applicationNumber).then(function (responses) {
        //     console.log(responses);

        //     let ptsData = responses?.PTS_DataResponse[0];

        //     // $('.policy-app-status').html("");
        //     if (isMobile()) {
        //         $('.policyappli-status-mob').append(generateApplicationHTMLMobile(policyDetailEle, policyStatus, ptsData, index));
        //     } else {
        //         $('.policy-app-status').append(generateApplicationHTML(policyDetailEle, policyStatus, ptsData, index));
        //     }

        // }).catch(function (error) {
        //     console.error(error);
        // });


        Promise.all([
            callGetPolicyStatusApi(applicationReqObj),
            callGetPtsDataApi(applicationNumber)
        ]).then(function (responses) {
            console.log(responses);

            $('.res-message').remove();
            if (document.querySelector('.iflloader-section') != "") {
                document.querySelector('.iflloader-section').style.display = "none";

            }

            let policyStatus = responses[0]?.ESB_PolicyStatus_Resp?.Status;
            let ptsData = responses[1]?.PTS_DataResponse[0];

            // $('.policy-app-status').html("");
            if (isMobile()) {
                $('.policyappli-status-mob .policy-wrap').append(generateApplicationHTMLMobile(policyDetailEle, policyStatus, ptsData, index));
                $('.track-yourlife-section').addClass('dsp-none');
            } else {
                $('.policy-app-status').append(generateApplicationHTML(policyDetailEle, policyStatus, ptsData, index));
                $('.track-yourlife-section').addClass('dsp-none');
            }

        }).catch(function (error) {
            console.error(error);
        });


    });
}

function generateApplicationHTML(data, policyStatus, ptsData, index) {
    let applicationDate = data.applicationDate != "" && data.applicationDate !== undefined ? formatDate(data.applicationDate) : "";

    let policyStatusHTML = '';

    if (policyStatus.toLowerCase().includes('inforce')) {
        policyStatusHTML = `<div class="approvedwrapper">
        <img src="/content/dam/ifliwebsite/trackapplication/approved-status.svg" alt="" class="approved-img">
        <span class="rejected-status">${policyStatus}</span>
        </div>`;
    } else if (policyStatus.toLowerCase().includes('wip')) {
        policyStatusHTML = `<div class="inprocesswrapper">
        <img src="/content/dam/ifliwebsite/trackapplication/progress-status.svg" alt="" class="progress-img">
        <span class="rejected-status">${policyStatus}</span>
        </div>`;
    } else {
        policyStatusHTML = `<div class="rejectedwrapper">
        <img src="/content/dam/ifliwebsite/trackapplication/rejected-status.svg" alt="" class="rejected-img">
        <span class="rejected-status">${policyStatus}</span>
        </div>`;

    }

    let html = `<div class="applino-data">
            <ul class="applidata-lists">
                <li class="applidata-srno">${index + 1}</li>
                <li class="applidata-no">${data.applicationNumber}</li>
                <li class="applidata-data-time">${applicationDate != "" ? applicationDate.date : ""} <span class="applidata-time">${applicationDate != "" ? applicationDate.time : ""}</span></li>
                <li class="product-selected-data">${data.productName}</li>
                <li class="applistatus">
                ${policyStatusHTML}
                    <div class="track-btn-wrapper">
                        <button class="track-now-btn"><span>Track Now</span</button>
                    </div>
                </li>
            </ul>
            ${!isMobile() ? ptsHTMLDesktop(ptsData, 'desktop') : ''}
        </div>`;

    // Check if it's mobile or desktop and call the respective function
    // if (isMobile()) {
    //     console.log('Mobile');
    // } else {
    //     html += ptsHTMLDesktop(ptsData, 'desktop');
    // }

    return html;
}

function isMobile() {
    // Add your logic to detect mobile devices
    // For example, you can use window.innerWidth or window.matchMedia()
    if ($(window).width() < 767) {
        // change functionality for smaller screens
        return true;
    } else {
        // change functionality for larger screens
        return false; // For demonstration, assuming it's not a mobile device
    }
}

// function ptsHTMLDesktop(data, identifier) {
//     let index = 0;
//     let html = `<div class="tracknow-section-desktop ${identifier == 'mobile' ? 'desktop-hidden' : 'mobile-hidden'} dsp-none">`;

//     for (let key in data) {
//         if (data.hasOwnProperty(key) && key !== "AppNo" && key !== "policyno") {
//             let value = data[key] !== "" ? data[key] : "N/A";
//             let displayClass = data[key] !== "" ? "" : "dsp-none";

//             html += `<div class="stepper-data ${displayClass}">
//                 <div class="left-stepper-section">
//                     <div class="status-change-wrapper">
//                         <img class="stepper-icon dsp-none" src="/content/dam/ifliwebsite/track-application/succes.png" alt="">
//                         <div class="status-number">${index + 1}</div>
//                     </div>
//                 </div>
//                 <div class="right-track-data">
//                     <p class="datetime-label">${key} Time</p>
//                     <p class="date-time-value dsp-none"></p>
//                     <p class="stepper-text">${value}</p>
//                 </div>
//             </div>`;
//             index++; // Increment index for each valid key
//         }
//     }

//     html += '</div>';
//     return html;
// }

function ptsHTMLDesktop(data, identifier) {
    let index = 0;
    let html = `<div class="tracknow-section-desktop ${identifier == 'mobile' ? 'desktop-hidden' : 'mobile-hidden'} dsp-none">`;

    for (let key in data) {
        if (data.hasOwnProperty(key) && key !== "AppNo" && key !== "policyno" && data[key] != null && data[key] !== undefined && data[key] !== "") {
            let value = data[key];
            let displayClass = "";

            html += `<div class="stepper-data ${displayClass}">
                <div class="left-stepper-section">
                    <div class="status-change-wrapper">
                        <img class="stepper-icon dsp-none" src="/content/dam/ifliwebsite/track-application/succes.png" alt="">
                        <div class="status-number">${index + 1}</div>
                    </div>
                </div>
                <div class="right-track-data">
                    <p class="datetime-label">${key} Time</p>
                    <p class="date-time-value dsp-none"></p>
                    <p class="stepper-text">${value}</p>
                </div>
            </div>`;
            index++; // Increment index for each valid key
        }
    }

    html += '</div>';
    return html;
}

function generateApplicationHTMLMobile(data, policyStatus, ptsData, index) {
    let applicationDate = data.applicationDate != "" && data.applicationDate !== undefined ? formatDate(data.applicationDate) : "";

    let policyStatusHTMLMobile = '';

    if (policyStatus.toLowerCase().includes('inforce')) {
        policyStatusHTMLMobile = `<div class="app-status">
        <img src="/content/dam/ifliwebsite/trackapplication/approved-status.svg" alt="" class="policy-status-icon">
        <span class="status-text">${policyStatus}</span>
        </div>`;
    } else if (policyStatus.toLowerCase().includes('wip')) {
        policyStatusHTMLMobile = `<div class="app-status">
        <img src="/content/dam/ifliwebsite/trackapplication/progress-status.svg" alt="" class="policy-status-icon">
        <span class="status-text">${policyStatus}</span>
        </div>`;
    } else {
        policyStatusHTMLMobile = `<div class="app-status">
        <img src="/content/dam/ifliwebsite/trackapplication/rejected-status.svg" alt="" class="policy-status-icon">
        <span class="status-text">${policyStatus}</span>
        </div>`;

    }

    let html = `<div class="policy-status-section">
    <div class="appno-status-wrapper">
        <div class="applicationno-wrap">
            <label class="applino-label" for="">Application Number</label>
            <p class="appli-no">${data.applicationNumber}</p>
        </div>
        ${policyStatusHTMLMobile}
    </div>

    <div class="date-time-wrapper">
        <label for="" class="app-date-time">Application Date &amp; Time</label>
        <p class="datetimevalue">${applicationDate !== "" ? applicationDate.date : ""}</p>
    </div>

    <div class="date-time-wrapper">
        <label for="" class="app-date-time">Product</label>
        <p class="datetimevalue">${data.productName}</p>
    </div>
    <div class="track-btn-wrapper">
        <!-- <button class="track-now-btn">Track Now</button> -->
        <button class="track-now-btn"><span>Track Now</span></button>
    </div>
    </div>`;

    html += ptsHTMLDesktop(ptsData, 'mobile');

    return html;
}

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