import { callGetPolicyStatusApi, callGetPtsDataApi, simplifyToken, simplifyCFR, cfrCodeToken, cfrCodeDetails } from "./api";

let srno;
export function renderMyApplication(applicationObj, identifier) {
    let policyDetails;

    if (identifier == 'emailMobile') {
        policyDetails = applicationObj;
    } else {
        policyDetails = applicationObj?.policyDetails;
    }

    $('.trackapplicationstatus').removeClass('dsp-none');
    srno = 1;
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


            policyStatus = "wip"
            if (policyStatus.toLowerCase() == "wip" || policyStatus.toLowerCase() == "pending") {
                simplifyFn(applicationNumber)
            } else {
                console.log("Policy Status is not Work in progress");
            }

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
    // let applicationDate = ptsData.PTS_ReceivedTime != "" && ptsData.PTS_ReceivedTime !== undefined ? formatDate(ptsData.PTS_ReceivedTime) : "";
    let applicationDate = formatDate("2025-03-22 10:21:00");

    let policyStatusHTML = '';
    if (!policyStatus.toLowerCase().includes("post issuance status")) {
        if (expiredApplication(applicationDate) > 90) {
            policyStatusHTML = `<div class="expiredwrapper">
            <img src="/content/dam/ifliwebsite/trackapplication/expired-status.svg" alt="" class="approved-img">
            <span class="expired-status">Expired</span>
            </div>`;
        } else {
            if (policyStatus.toLowerCase().includes('inforce')) {
                policyStatusHTML = `<div class="approvedwrapper">
        <img src="/content/dam/ifliwebsite/trackapplication/approved-status.svg" alt="" class="approved-img">
        <span class="rejected-status">${policyStatus}</span>
        </div>`;
            } else if (policyStatus.toLowerCase().includes('wip') || policyStatus.toLowerCase().includes('inwarded')) {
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
        }

        let html = `<div class="applino-data">
            <ul class="applidata-lists">
                <li class="applidata-srno">${srno}</li>
                <li class="applidata-no">${data.applicationNumber}</li>
                <li class="applidata-data-time">${applicationDate != "" ? applicationDate.date : ""} <span class="applidata-time"></span></li>
                <li class="product-selected-data">${data.productName}</li>
                <li class="applistatus">
                ${policyStatusHTML}`
        html += `          <div class="track-btn-wrapper">`
        if (expiredApplication(applicationDate) > 90) {
            html += ` <button class="track-now-btn" disabled style="background-color: unset;opacity: 0.5;"><span>Track Now</span</button>`
        } else {
            html += ` <button class="track-now-btn"><span>Track Now</span</button>`
        }
        html += `</div>
                </li>
            </ul>
            ${!isMobile() ? ptsHTMLDesktop(ptsData, policyStatus, 'desktop') : ''}
        </div>`;

        srno++;
        return html;
    }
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

function ptsHTMLDesktop(data, policyStatus, identifier) {
    let index = 0;
    let html = '<div class="tracknow-section-desktop ' + (identifier == 'mobile' ? 'desktop-hidden' : 'mobile-hidden') + ' dsp-none">';

    for (let key in data) {
        if (data.hasOwnProperty(key) && key !== "AppNo" && key !== "policyno" && data[key] != null && data[key] !== undefined && data[key] !== "" && data[key] !== "PODdt") {
            let value = data[key];
            let displayClass = "";
            if (key == "PTS_ReceivedTime") {
                html += '<div class="stepper-data">'
                html += '        <div class="left-stepper-section">'
                html += '        <div class="status-change-wrapper">'
                html += '<img class="stepper-icon" src="/content/dam/ifliwebsite/trackapplication/success.png" alt="">'
                /* html += '<div class="status-number">${index + 1}</div>'*/
                html += '</div>'
                html += '</div>'
                html += '<div class="right-track-data">'
                html += '<p class="datetime-label"> Submitted (Date and Time) </p>'
                html += '<p class="date-time-value">' + value + '</p>'
                html += '<p class="stepper-text">We have received your application</p>'
                html += '</div>'
                html += '</div>';
            } else if (key == "AppStatusDetail") {
                if (policyStatus.toLowerCase().includes("wip") || policyStatus.toLowerCase().includes("application not inwarded")) {
                    html += '<div class="stepper-data">'
                    html += '        <div class="left-stepper-section">'
                    html += '        <div class="status-change-wrapper">'
                    html += '<img class="stepper-icon" src="/content/dam/ifliwebsite/trackapplication/review.png" alt="">'
                    /* html += '<div class="status-number">${index + 1}</div>'*/
                    html += '</div>'
                    html += '</div>'
                    html += '<div class="right-track-data under_review">'
                    html += '<p class="datetime-label">Under Review</p>'
                    /* html += '<p class="date-time-value">Policy Issue Date : '+data.PolicyIssuedt+'</p>'*/
                    html += '<p class="stepper-text">Your Application is under review</p>'
                    html += '<div class="upload-documents-section">' +
                        '    <p class="documents-label">Upload the following documents:</p>' +
                        '    <ul class="document-list">' +
                        '        <li class="document-name">' + dataEle.OMNIDOCTYPE + '</li>' +
                        '    </ul>' +
                        '</div>' +
                        '<button class="upload-btn">Upload</button>';
                    html += '</div>'
                    html += '</div>';
                } else if (policyStatus.toLowerCase() == ("declined") || policyStatus.toLowerCase() == ("postponed") || policyStatus.toLowerCase() == ("withdrawn") || policyStatus.toLowerCase() == ("not taken up") || policyStatus.toLowerCase() == ("rejected")) {
                    html += '<div class="stepper-data">'
                    html += '        <div class="left-stepper-section">'
                    html += '        <div class="status-change-wrapper">'
                    html += '<img class="stepper-icon" src="/content/dam/ifliwebsite/trackapplication/success.png" alt="">'
                    /* html += '<div class="status-number">${index + 1}</div>'*/
                    html += '</div>'
                    html += '</div>'
                    html += '<div class="right-track-data under_review">'
                    html += '<p class="datetime-label">Under Review</p>'
                    /* html += '<p class="date-time-value">Policy Issue Date : '+data.PolicyIssuedt+'</p>'*/
                    html += '<p class="stepper-text">Your Application has been reviewed</p>'
                    html += '<div class="upload-documents-section">' +
                        '    <p class="documents-label">Upload the following documents:</p>' +
                        '    <ul class="document-list">' +
                        '        <li class="document-name">' + dataEle.OMNIDOCTYPE + '</li>' +
                        '    </ul>' +
                        '</div>' +
                        '<button class="upload-btn">Upload</button>';
                    html += '</div>'
                    html += '</div>';
                    html += '<div class="stepper-data">'
                    html += '        <div class="left-stepper-section">'
                    html += '        <div class="status-change-wrapper">'
                    html += '<img class="stepper-icon" src="/content/dam/ifliwebsite/trackapplication/success.png" alt="">'
                    /* html += '<div class="status-number">${index + 1}</div>'*/
                    html += '</div>'
                    html += '</div>'
                    html += '<div class="right-track-data">'
                    html += '<p class="datetime-label">Terminal Decisioning</p>'
                    if (data.PolicyIssuedt != '') {
                        html += '<p class="date-time-value">'
                        html += 'Policy Issue Date: ' + data.PolicyIssuedt + '</p > '
                    }
                    html += '<p class="stepper-text">Policy Status : ' + policyStatus + '</p>'
                    html += '</div>'
                    html += '</div>';
                } else if (policyStatus.toLowerCase() == ("inforce")) {
                    html += '<div class="stepper-data">'
                    html += '        <div class="left-stepper-section">'
                    html += '        <div class="status-change-wrapper">'
                    html += '<img class="stepper-icon" src="/content/dam/ifliwebsite/trackapplication/success.png" alt="">'
                    /* html += '<div class="status-number">${index + 1}</div>'*/
                    html += '</div>'
                    html += '</div>'
                    html += '<div class="right-track-data">'
                    html += '<p class="datetime-label">Application Approved</p>'
                    if (data.PolicyIssuedt != '') {
                        html += '<p class="date-time-value">'
                        html += 'Policy Issue Date: ' + data.PolicyIssuedt + '</p > '
                    }

                    html += '<p class="stepper-text">Policy Status : ' + policyStatus + '</p>'
                    html += '</div>'
                    html += '</div>';
                }
            }
            index++; // Increment index for each valid key
        }
    }
    if (data.hasOwnProperty("Dispatchdt")) {
        if (data.Dispatchdt != "") {
            html += '<div class="stepper-data">'
            html += '        <div class="left-stepper-section">'
            html += '        <div class="status-change-wrapper">'
            html += '<img class="stepper-icon" src="/content/dam/ifliwebsite/trackapplication/success.png" alt="">'
            /* html += '<div class="status-number">${index + 1}</div>'*/
            html += '</div>'
            html += '</div>'
            html += '<div class="right-track-data">'
            html += '<p class="datetime-label">Disptach Details</p>'
            html += '<p class="date-time-value">' + data.Dispatchdt + '</p>'
            html += '<p class="stepper-text">Your Policy has been dispatched via ' + data.DispatchCourierName + ' and your AWB No is ' + data.DispatchAWBNo + '.</p>'
            html += '</div>'
            html += '</div>';
        }
    }
    html += '</div>';
    return html;
}

function generateApplicationHTMLMobile(data, policyStatus, ptsData, index) {
    let applicationDate = ptsData.PTS_ReceivedTime != "" && ptsData.PTS_ReceivedTime !== undefined ? formatDate(ptsData.PTS_ReceivedTime) : "";

    let policyStatusHTMLMobile = '';

    if (!policyStatus.toLowerCase().includes("post issuance status")) {
        if (expiredApplication(applicationDate) > 90) {
            policyStatusHTMLMobile = `<div class="app-status expired-mob">
            <img src="/content/dam/ifliwebsite/trackapplication/expired-status.svg" alt="" class="policy-status-icon">
            <span class="status-text">Expired</span>
            </div>`;
        } else {
            if (policyStatus.toLowerCase().includes('inforce')) {
                policyStatusHTMLMobile = `<div class="app-status approved-mob">
        <img src="/content/dam/ifliwebsite/trackapplication/approved-status.svg" alt="" class="policy-status-icon">
        <span class="status-text">${policyStatus}</span>
        </div>`;
            } else if (policyStatus.toLowerCase().includes('wip')) {
                policyStatusHTMLMobile = `<div class="app-status">
        <img src="/content/dam/ifliwebsite/trackapplication/progress-status.svg" alt="" class="policy-status-icon">
        <span class="status-text">${policyStatus}</span>
        </div>`;
            } else {
                policyStatusHTMLMobile = `<div class="app-status rejected-mob">
        <img src="/content/dam/ifliwebsite/trackapplication/rejected-status.svg" alt="" class="policy-status-icon">
        <span class="status-text">${policyStatus}</span>
        </div>`;

            }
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
        <label for="" class="app-date-time">Application Date</label>
        <p class="datetimevalue">${applicationDate !== "" ? applicationDate.date + " " : ""}</p>
    </div>

    <div class="date-time-wrapper">
        <label for="" class="app-date-time">Product</label>
        <p class="datetimevalue">${data.productName}</p>
    </div>
    <div class="track-btn-wrapper">`
        if (expiredApplication(applicationDate) > 90) {
            html += `<!-- <button class="track-now-btn">Track Now</button> -->
        <button class="track-now-btn" disabled style="background-color: unset;opacity: 0.5;"><span>Track Now</span></button>`
        } else {
            html += `<button class="track-now-btn" style="background-color: unset"><span>Track Now</span></button>`
        }
        html += `</div>
    </div>`;

        html += ptsHTMLDesktop(ptsData, policyStatus, 'mobile');

        return html;
    }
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

function expiredApplication(date) {
    // Define the input date (22/03/2024)
    const inputDateStr = date.date;
    const [day, month, year] = inputDateStr.split('/'); // Split the input date into day, month, and year

    // Create a new Date object with the correct format (YYYY-MM-DD)
    const inputDate = new Date(`${year}-${month}-${day}`);
    const startDate = new Date(inputDate);
    const currentDate = new Date();
    const timeDifference = currentDate.getTime() - startDate.getTime();
    const daysDifference = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
    return daysDifference
}

function simplifyFn(applicationNumber) {
    simplifyToken().then(function (access_token) {
        applicationNumber = "UZ8459138"
        simplifyCFR(access_token, applicationNumber).then(function (res) {
            let cfrCode = '';
            cfrCodeToken().then(function () {
                res?.data?.forEach(function (ele) {
                    cfrCode = ele.cfrCode
                    // cfrCodeDetails(access_token, cfrCode).then(function (res) {
                    //     console.log('res', res);
                    // }).catch(function (error) {
                    //     console.error(error);
                    // })
                    res = {
                        "header": {
                            "responseMessage": "SUCCESS",
                            "statusCode": "200"
                        },
                        "response": {
                            "data": [
                                {
                                    "ID": 2,
                                    "CFRCODE": "AHB",
                                    "TYPE": "Non Mandatory",
                                    "MEDICALORNONMEDICAL": "Medical",
                                    "REMARK": "",
                                    "ISINTERNALCFR": "0",
                                    "INTERNALCFR": "",
                                    "ACTIONABLEBY": "",
                                    "OMNIDOCTYPE": "Scanned_Medicals"
                                }
                            ]
                        }
                    }
                    if (res.header.responseMessage.toLowerCase() == "success" && res.header.statusCode == "200") {
                        cfrRender(res?.response?.data);
                    }
                })
            })
        }).catch(function (error) {
            console.error(error);
        })
    }).catch(function (error) {
        console.error(error);
    })
}

function cfrRender(data) {
    console.log('data', data);
    var cfrHTML = ""
    data.forEach(function (dataEle) {
        dataEle.ACTIONABLEBY
        if (dataEle.ACTIONABLEBY.includes('Internal CFRs-Ops') || dataEle.ACTIONABLEBY.includes('Internal CFRs-Sales')) {
            return;
        } else {
            console.log('Actionableby', dataEle.ACTIONABLEBY);
            cfrHTML = `<div class="upload-documents-section">
            <p class="documents-label">Upload the following documents:</p>
            <ul class="document-list">
                <li class="document-name">${dataEle.OMNIDOCTYPE}</li>
            </ul>
        </div>
        <button class="upload-btn">Upload</button>`
            if (dataEle.MEDICALORNONMEDICAL.toLowerCase() == "questionnaires") {
                $('.under_review').append(cfrHTML);
            } else if (dataEle.MEDICALORNONMEDICAL.toLowerCase() == "medical") {
                $('.medical_review').append(cfrHTML);
            }
        }
    })
}