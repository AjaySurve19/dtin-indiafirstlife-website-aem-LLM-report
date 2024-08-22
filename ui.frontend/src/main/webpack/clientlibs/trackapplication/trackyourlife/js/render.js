import { callGetPolicyStatusApi, callGetPtsDataApi, simplifyToken, simplifyCFR, cfrCodeToken, cfrCodeDetails, uploadomnidocstoken, uploadomnidocs } from "./api";

let srno;
export function renderMyApplication(applicationObj, identifier) {
    let policyDetails;

    if (identifier == 'emailMobile') {
        policyDetails = applicationObj;
    } else {
        policyDetails = applicationObj?.policyDetails;
    }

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

        Promise.all([
            callGetPolicyStatusApi(applicationReqObj),
            callGetPtsDataApi(applicationNumber),
        ]).then(function (responses) {
            console.log(responses);

            $('.res-message').remove();
            // if (document.querySelector('.iflloader-section') != "") {
            //     document.querySelector('.iflloader-section').style.display = "none";

            // }

            let policyStatus = responses[0]?.ESB_PolicyStatus_Resp?.Status;
            let ptsData = responses[1]?.PTS_DataResponse[0];


            // policyStatus = "wip"
            if (policyStatus.toLowerCase().includes("wip") || policyStatus.toLowerCase().includes("pending")) {
                // const applicationNumber = "UZ8459138"; // Set or retrieve your application number

                simplifyFn(applicationNumber)
                    .then(result => {
                        console.log(result);
                        let resultData = result;
                        // console.log(resultData);
                        if (isMobile()) {
                            $('.policyappli-status-mob .policy-wrap').append(generateApplicationHTMLMobile(policyDetailEle, policyStatus, ptsData, resultData));
                            $('.track-yourlife-section').addClass('dsp-none');
                        } else {
                            $('.policy-app-status').append(generateApplicationHTML(policyDetailEle, policyStatus, ptsData, resultData));
                            $('.track-yourlife-section').addClass('dsp-none');
                        }
                    })
                    .catch(error => {
                        console.error('Error:', error);
                    });
            } else {
                console.log("Policy Status is not Work in progress");
                if (isMobile()) {
                    $('.policyappli-status-mob .policy-wrap').append(generateApplicationHTMLMobile(policyDetailEle, policyStatus, ptsData, index, ''));
                    $('.track-yourlife-section').addClass('dsp-none');
                } else {
                    $('.policy-app-status').append(generateApplicationHTML(policyDetailEle, policyStatus, ptsData, index, ''));
                    $('.track-yourlife-section').addClass('dsp-none');
                }
            }
        }).catch(function (error) {
            console.error(error);
        });
    });
    onmiDocSubmit();
}

function generateApplicationHTML(data, policyStatus, ptsData, cfrDetailsData) {
    let applicationDate = ptsData.PTS_ReceivedTime != "" && ptsData.PTS_ReceivedTime !== undefined ? formatDate(ptsData.PTS_ReceivedTime) : "";
    // let applicationDate = formatDate("2025-03-22 10:21:00");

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
            ${!isMobile() ? ptsHTMLDesktop(ptsData, policyStatus, 'desktop', cfrDetailsData) : ''}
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

function ptsHTMLDesktop(data, policyStatus, identifier, cfrDetailsData) {
    console.log(cfrDetailsData);

    let index = 0;
    let cfrHide = "dsp-none";
    let docName = "dsp-none";
    let questionnaires = "dsp-none";
    let medical = "dsp-none";

    // Initialize an empty string to accumulate the HTML
    let documentListHtml = '<ul class="document-list">';

    // Check if cfrDetailsData is an array
    if (Array.isArray(cfrDetailsData)) {
        // Iterate over each item in the array
        cfrDetailsData.forEach(item => {
            if (item !== "" && item !== undefined && item !== null) {
                // console.log('pts', item);

                const actionables = item.ACTIONABLEBY.toLowerCase();
                const substrings = ['internal cfrs-ops', 'internal cfrs-sales'];
                const containsAny = substrings.some(substring => actionables.includes(substring));
                cfrHide = containsAny ? 'dsp-none' : '';

                docName = item.OMNIDOCTYPE;

                questionnaires =
                    item.MEDICALORNONMEDICAL.toLowerCase() === "questionnaires" ||
                        item.MEDICALORNONMEDICAL.toLowerCase() === "non-medical"
                        ? ''
                        : 'dsp-none';

                medical = item.MEDICALORNONMEDICAL.toLowerCase() == "medical" ? '' : 'dsp-none';

                // Append each document to the HTML string
                documentListHtml +=
                    '<li class="document-name">' + docName + '</li>';
            }
        });

        // Close the unordered list tag
        documentListHtml += '</ul>';

    } else {
        // Handle case where cfrDetailsData is not an array (you may want to add logic here)
        console.error('cfrDetailsData is not an array');
    }

    let html = '<div class="tracknow-section-desktop ' + (identifier == 'mobile' ? 'desktop-hidden' : 'mobile-hidden') + ' dsp-none">';

    for (let key in data) {
        if (data.hasOwnProperty(key) && key !== "AppNo" && key !== "policyno" && data[key] != null && data[key] !== undefined && data[key] !== "" && data[key] !== "PODdt") {
            let value = data[key];
            let displayClass = "";

            if (key == "PTS_ReceivedTime") {
                html += '<div class="stepper-data">';
                html += '    <div class="left-stepper-section">';
                html += '        <div class="status-change-wrapper">';
                html += '            <img class="stepper-icon" src="/content/dam/ifliwebsite/trackapplication/success.png" alt="">';
                html += '        </div>';
                html += '    </div>';
                html += '    <div class="right-track-data">';
                html += '        <p class="datetime-label">Submitted (Date and Time)</p>';
                html += '        <p class="date-time-value">' + value + '</p>';
                html += '        <p class="stepper-text">We have received your application</p>';
                html += '    </div>';
                html += '</div>';

            } else if (key == "AppStatusDetail") {
                if (policyStatus.toLowerCase().includes("wip") || policyStatus.toLowerCase().includes("application not inwarded")) {
                    html += '<div class="stepper-data">';
                    html += '    <div class="left-stepper-section">';
                    html += '        <div class="status-change-wrapper">';
                    html += '            <img class="stepper-icon" src="/content/dam/ifliwebsite/trackapplication/review.png" alt="">';
                    html += '        </div>';
                    html += '    </div>';
                    html += '    <div class="right-track-data under_review">';
                    html += '        <p class="datetime-label">Under Review</p>';
                    html += '        <p class="stepper-text">Your Application is under review</p>';
                    html += '        <div class="upload-documents-section ' + questionnaires + ' ' + cfrHide + '" data-policyno="' + data.AppNo + '">';
                    html += '            <p class="documents-label">Upload the following documents:</p>';
                    html += documentListHtml; // Ensure documentListHtml is defined correctly
                    html += '        </div>';
                    html += '        <button class="upload-btn ' + questionnaires + ' ' + cfrHide + '">Upload</button>';
                    html += '    </div>';
                    html += '</div>';

                    html += '<div class="stepper-data">';
                    html += '    <div class="left-stepper-section">';
                    html += '        <div class="status-change-wrapper">';
                    html += '            <img class="stepper-icon" src="/content/dam/ifliwebsite/trackapplication/review.png" alt="">';
                    html += '        </div>';
                    html += '    </div>';
                    html += '    <div class="right-track-data medical_raised">';
                    html += '        <p class="datetime-label">Medical Raised</p>';
                    html += '        <p class="stepper-text">Your Application is under review</p>';
                    html += '        <div class="upload-documents-section ' + medical + ' ' + cfrHide + '" data-policyno="' + data.AppNo + '">';
                    html += '            <p class="documents-label">Upload the following documents:</p>';
                    html += documentListHtml; // Ensure documentListHtml is defined correctly
                    html += '        </div>';
                    html += '        <button class="upload-btn ' + medical + ' ' + cfrHide + '">Upload</button>';
                    html += '    </div>';
                    html += '</div>';

                    html += '<div class="stepper-data">';
                    html += '    <div class="left-stepper-section">';
                    html += '        <div class="status-change-wrapper">';
                    html += '            <img class="stepper-icon" src="/content/dam/ifliwebsite/trackapplication/review.png" alt="">';
                    html += '        </div>';
                    html += '    </div>';
                    html += '    <div class="right-track-data medical_under_review">';
                    html += '        <p class="datetime-label">Medical Under Review</p>';
                    html += '        <p class="stepper-text">Your Application is under review</p>';
                    html += '    </div>';
                    html += '</div>';

                } else if (["declined", "postponed", "withdrawn", "not taken up", "rejected"].includes(policyStatus.toLowerCase())) {
                    html += '<div class="stepper-data">';
                    html += '    <div class="left-stepper-section">';
                    html += '        <div class="status-change-wrapper">';
                    html += '            <img class="stepper-icon" src="/content/dam/ifliwebsite/trackapplication/success.png" alt="">';
                    html += '        </div>';
                    html += '    </div>';
                    html += '    <div class="right-track-data under_review">';
                    html += '        <p class="datetime-label">Under Review</p>';
                    html += '        <p class="stepper-text">Your Application has been reviewed</p>';
                    html += '        <div class="upload-documents-section ' + questionnaires + ' ' + cfrHide + '" data-policyno="' + data.AppNo + '">';
                    html += '            <p class="documents-label">Upload the following documents:</p>';
                    html += documentListHtml; // Ensure documentListHtml is defined correctly
                    html += '        </div>';
                    html += '        <button class="upload-btn ' + questionnaires + ' ' + cfrHide + '">Upload</button>';
                    html += '    </div>';
                    html += '</div>';

                    html += '<div class="stepper-data">';
                    html += '    <div class="left-stepper-section">';
                    html += '        <div class="status-change-wrapper">';
                    html += '            <img class="stepper-icon" src="/content/dam/ifliwebsite/trackapplication/success.png" alt="">';
                    html += '        </div>';
                    html += '    </div>';
                    html += '    <div class="right-track-data">';
                    html += '        <p class="datetime-label">Terminal Decisioning</p>';
                    if (data.PolicyIssuedt) {
                        html += '        <p class="date-time-value">Policy Issue Date: ' + data.PolicyIssuedt + '</p>';
                    }
                    html += '        <p class="stepper-text">Policy Status: ' + policyStatus + '</p>';
                    html += '    </div>';
                    html += '</div>';

                } else if (policyStatus.toLowerCase() == "inforce") {
                    html += '<div class="stepper-data">';
                    html += '    <div class="left-stepper-section">';
                    html += '        <div class="status-change-wrapper">';
                    html += '            <img class="stepper-icon" src="/content/dam/ifliwebsite/trackapplication/success.png" alt="">';
                    html += '        </div>';
                    html += '    </div>';
                    html += '    <div class="right-track-data">';
                    html += '        <p class="datetime-label">Application Approved</p>';
                    if (data.PolicyIssuedt) {
                        html += '        <p class="date-time-value">Policy Issue Date: ' + data.PolicyIssuedt + '</p>';
                    }
                    html += '        <p class="stepper-text">Policy Status: ' + policyStatus + '</p>';
                    html += '    </div>';
                    html += '</div>';
                }
            }
            index++; // Increment index for each valid key
        }

        if (data.hasOwnProperty("Dispatchdt")) {
            if (data.Dispatchdt) {
                html += '<div class="stepper-data">';
                html += '    <div class="left-stepper-section">';
                html += '        <div class="status-change-wrapper">';
                html += '            <img class="stepper-icon" src="/content/dam/ifliwebsite/trackapplication/success.png" alt="">';
                html += '        </div>';
                html += '    </div>';
                html += '    <div class="right-track-data">';
                html += '        <p class="datetime-label">Dispatch Details</p>';
                html += '        <p class="date-time-value">' + data.Dispatchdt + '</p>';
                html += '        <p class="stepper-text">Your Policy has been dispatched via ' + data.DispatchCourierName + ' and your AWB No is ' + data.DispatchAWBNo + '.</p>';
                html += '    </div>';
                html += '</div>';
            }
        }
    }
    html += '</div>';
    return html;
}

function generateApplicationHTMLMobile(data, policyStatus, ptsData, cfrDetailsData) {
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

        html += ptsHTMLDesktop(ptsData, policyStatus, 'mobile', cfrDetailsData);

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

async function simplifyFn(applicationNumber) {

    const accessTokenSimplify = await simplifyToken();
    const responseSimplify = await simplifyCFR(accessTokenSimplify, applicationNumber);
    let responseCFRData = [];

    if (responseSimplify.hasOwnProperty('data')) {
        for (let i = 0; i < responseSimplify?.data.length; i++) {
            let cfrCode = responseSimplify?.data[i].cfrCode
            // console.log(i);

            const accessTokenCFR = await cfrCodeToken();
            const responseCFR = await cfrCodeDetails(accessTokenCFR, cfrCode);

            // Push each result into the array
            if (responseCFR.data.length > 0) {
                responseCFRData.push(responseCFR.data[0]);
            }
        }
        return responseCFRData;
    } else if (responseSimplify.hasOwnProperty('message')) {
        if ($('.message.error-txt').length > 0) {
            $('.message.error-txt').remove();
        }
        $('.wrapper.active').append(`<div class="error-txt message">${responseSimplify.message}</div>`);
        $('.trackapplicationstatus').addClass('dsp-none');
    }

}

function onmiDocSubmit() {
    $(".submit-btn-wrap .sub-btn").click(async function (event) {
        event.preventDefault();

        // Flag to check if any input is invalid
        let allValid = true;

        // Array to collect valid file inputs
        let validFileInputs = [];

        // Select all file input elements
        let inputFiles = $('input[type="file"].input-field.hidden-input');

        // Iterate over each file input
        inputFiles.each(function () {
            let fileInput = $(this);
            let nextElement = fileInput.next();

            // Check if files are selected
            if (fileInput[0].files.length > 0) {
                // Remove error state and hide the error message
                fileInput.parent().find('.active-state').removeClass('error-active');
                nextElement.addClass('dsp-none').removeClass('dsp-block');

                // Add valid file input to the array
                validFileInputs.push(fileInput);
            } else {
                // Add error state and show the error message
                fileInput.parent().find('.active-state').addClass('error-active');
                nextElement.addClass('dsp-block').removeClass('dsp-none');
                // Set allValid to false if any input is invalid
                allValid = false;
            }
        });

        // If all inputs are valid, proceed with API calls
        if (allValid && validFileInputs.length > 0) {
            try {
                for (let i = 0; i < validFileInputs.length; i++) {
                    // Get the access token
                    let access_token = await uploadomnidocstoken();
                    console.log('index', i);
                    console.log(access_token);
                    uploadomnidocs(access_token, event)
                }
                console.log('All files uploaded successfully');
            } catch (error) {
                console.error('Error during upload process:', error);
            }
        } else {
            console.log('Please correct the errors before submitting.');
        }
    });
}