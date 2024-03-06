import { callGetPolicyStatusApi } from "./api";

export function renderMyApplication(applicationObj) {
    // console.log(applicationObj);

    let policyDetails = applicationObj?.policyDetails;

    policyDetails.forEach(function (policyDetailEle) {

        let applicationReqObj = {
            "ESB_PolicyStatus_Req": {
                "Application_No": policyDetailEle?.ApplicationNumber
            }
        }

        callGetPolicyStatusApi(applicationReqObj).then(function (res) {

            console.log(res);

            res = {
                "ESB_PolicyStatus_Resp": {
                    "Status": "Inforce",
                    "PolicyNumber": "10924423",
                    "ContractStatus": "Contract Created Successfully."
                }
            }

            let policyStatus = res?.ESB_PolicyStatus_Resp?.Status;

            $('.policy-app-status').append(generateApplicationHTML(policyDetailEle, policyStatus));

        }).catch(function (error) {

            res = {
                "ESB_PolicyStatus_Resp": {
                    "Status": "Inforce",
                    "PolicyNumber": "10924423",
                    "ContractStatus": "Contract Created Successfully."
                }
            }

            let policyStatus = res?.ESB_PolicyStatus_Resp?.Status;

            $('.policy-app-status').append(generateApplicationHTML(policyDetailEle, policyStatus));

            console.error(error);

        })

    })

}


function generateApplicationHTML(data, policyStatus) {

    console.log(data);
    console.log(policyStatus);

    var myApplicationHTML = '<div class="applino-data">' +
        '            <ul class="applidata-lists">' +
        '                <li class="applidata-srno">1</li>' +
        '                <li class="applidata-no">' + data.ApplicationNumber + '</li>' +
        '                <li class="applidata-data-time">23/11/2023 <span class="applidata-time">10:10 AM</span></li>' +
        '                <li class="product-selected-data">' + data.ProductName + '</li>' +
        '                <li class="applistatus">' +
        '                    <div class="rejectedwrapper">' +
        '                        <img src="/content/dam/ifliwebsite/track-application/rejected-status.svg" alt="" class="rejected-img">' +
        '                        <span class="rejected-status">Rejected</span>' +
        '                    </div>' +
        '                    <button class="track-now-btn">Track Now</button>' +
        '                </li>' +
        '            </ul>' +
        '' +
        '            <!-- track now button popup for desktop view  -->' +
        '' +
        '            <div class="tracknow-section-desktop mobile-hidden dsp-none">' +
        '                <!-- first row  -->' +
        '                <div class="stepper-data">' +
        '                    <div class="left-stepper-section">' +
        '                        <img class="stepper-icon" src="/content/dam/ifliwebsite/track-application/succes.png" alt="">' +
        '                    </div>' +
        '                    <div class="right-track-data">' +
        '                        <p class="datetime-label">Submitted with Date & Time</p>' +
        '                        <p class="date-time-value">10:10 - 10 Jul 2023</p>' +
        '                        <p class="stepper-text">Lorem Ipsum is simply dummy text of the printing and typesetting' +
        '                            industry.</p>' +
        '                    </div>' +
        '                </div>' +
        '                <!-- second row  -->' +
        '                <div class="stepper-data">' +
        '                    <div class="left-stepper-section">' +
        '                        <img class="stepper-icon" src="/content/dam/ifliwebsite/track-application/succes.png" alt="">' +
        '                    </div>' +
        '                    <div class="right-track-data">' +
        '                        <p class="datetime-label">Submitted with Date & Time</p>' +
        '                        <p class="date-time-value">10:10 - 10 Jul 2023</p>' +
        '                        <p class="stepper-text">Lorem Ipsum is simply dummy text of the printing and typesetting' +
        '                            industry.</p>' +
        '                        <div class="upload-documents-section">' +
        '                            <p class="documents-label">Upload the following documents:</p>' +
        '                            <ul class="document-list">' +
        '                                <li class="document-name">Adhar Front Page</li>' +
        '                                <li class="document-name">Adhar Back Page</li>' +
        '                                <li class="document-name">Pancard Front Page</li>' +
        '                                <li class="document-name">Passport Copy</li>' +
        '                            </ul>' +
        '                        </div>' +
        '                        <button class="upload-btn">Upload</button>' +
        '                    </div>' +
        '                </div>' +
        '' +
        '                <!-- third row  -->' +
        '                <div class="stepper-data">' +
        '                    <div class="left-stepper-section">' +
        '                        <img class="stepper-icon" src="/content/dam/ifliwebsite/track-application/succes.png" alt="">' +
        '                    </div>' +
        '                    <div class="right-track-data">' +
        '                        <p class="datetime-label">Submitted with Date & Time</p>' +
        '                        <p class="date-time-value">10:10 - 10 Jul 2023</p>' +
        '                        <p class="stepper-text">Lorem Ipsum is simply dummy text of the printing and typesetting' +
        '                            industry.</p>' +
        '                    </div>' +
        '                </div>' +
        '                <!-- fourth row  -->' +
        '                <div class="stepper-data">' +
        '                    <div class="left-stepper-section">' +
        '                        <img class="stepper-icon" src="/content/dam/ifliwebsite/track-application/succes.png" alt="">' +
        '                    </div>' +
        '                    <div class="right-track-data">' +
        '                        <p class="datetime-label">Submitted with Date & Time</p>' +
        '                        <p class="date-time-value">10:10 - 10 Jul 2023</p>' +
        '                        <p class="stepper-text">Lorem Ipsum is simply dummy text of the printing and typesetting' +
        '                            industry.</p>' +
        '                    </div>' +
        '                </div>' +
        '' +
        '                <!-- fifth row  -->' +
        '                <div class="stepper-data">' +
        '                    <div class="left-stepper-section">' +
        '                        <img class="stepper-icon" src="/content/dam/ifliwebsite/track-application/succes.png" alt="">' +
        '                    </div>' +
        '                    <div class="right-track-data">' +
        '                        <p class="datetime-label">Submitted with Date & Time</p>' +
        '                        <p class="date-time-value">10:10 - 10 Jul 2023</p>' +
        '                        <p class="stepper-text">Lorem Ipsum is simply dummy text of the printing and typesetting' +
        '                            industry.</p>' +
        '                    </div>' +
        '                </div>' +
        '' +
        '                <!-- sixth row  -->' +
        '                <div class="stepper-data">' +
        '                    <div class="left-stepper-section">' +
        '                        <div class="status-wrapper">' +
        '                        <img class="stepper-icon" src="/content/dam/ifliwebsite/track-application/succes.png" alt="">' +
        '                        <div class="status-rank">5</div>' +
        '' +
        '                        </div>' +
        '                        </div>' +
        '                    <div class="right-track-data">' +
        '                        <p class="datetime-label">Submitted with Date & Time</p>' +
        '                        <p class="date-time-value">10:10 - 10 Jul 2023</p>' +
        '                        <p class="stepper-text">Lorem Ipsum is simply dummy text of the printing and typesetting' +
        '                            industry.</p>' +
        '                    </div>' +
        '                </div>' +
        '' +
        '' +
        '' +
        '' +
        '            </div>' +
        '            <!-- track now button popup for desktop view  -->' +
        '' +
        '' +
        '        </div>';

    return myApplicationHTML;
}