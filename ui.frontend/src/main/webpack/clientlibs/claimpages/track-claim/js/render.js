import { fileupload, docsubmit } from './track-claim.js'
import { uploadomnidocstoken } from "./api.js"
document.addEventListener('DOMContentLoaded', function () {
    if (sessionStorage.hasOwnProperty("trackdetails")) {
        renderClaimDetails(sessionStorage.getItem("trackdetails"))
    }
})
export function renderClaimDetails(response) {
    var response = JSON.parse(response);
    response = response.getTrackClaimData;
    var registerDataValue = sessionStorage.getItem("trackclaim");
    registerDataValue = JSON.parse(registerDataValue);
    var innertext = ''
    let documentMasterData = {
        "Claims_document_mapping": [
            {
                "Doc_type": "Original_Death_Certificate",
                "Document_name": "Death Certificate of Life Assured",
                "Document_desc": "Self attested Copy Death certificate issued under section 12/17 of registration of Births and Deaths Act 1969 (only in case of death of the Life Assured).",
                "Mandatory": "TRUE"
            },
            {
                "Doc_type": "Legal_Heirship_Certificate",
                "Document_name": "Medico Legal Certificate",
                "Document_desc": "Self attested Copy of Medico Legal Certificate (if hospitalised)",
                "Mandatory": "FALSE"
            },
            {
                "Doc_type": "Copies_of_First_Information_Report_Duly_attested_by_Police_Officials.",
                "Document_name": "First Information Report",
                "Document_desc": "Self attested Copy of First Information Report.",
                "Mandatory": "FALSE"
            },
            {
                "Doc_type": "Copies_of_Panchanama_Report_Duly_attested_by_Police_Officials",
                "Document_name": "Copy of Panchanama Report",
                "Document_desc": "Self attested Copies of Panchnama Report",
                "Mandatory": "FALSE"
            },
            {
                "Doc_type": "Copies_of_Post_Mortem_Report_Duly_attested_by_Police_Officials",
                "Document_name": "Copy of Post Mortem Report",
                "Document_desc": "Self attested Copies of Post Mortem Report",
                "Mandatory": "FALSE"
            },
            {
                "Doc_type": "Other_Documents",
                "Document_name": "Other Documents",
                "Document_desc": "Other Documents",
                "Mandatory": "FALSE"
            },
            {
                "Doc_type": "Completely_Filled_and_Signed_Claim_Intimation_Form",
                "Document_name": "Death Claim Intimation form (provide link to document)",
                "Document_desc": "Duly signed Death Claim intimation Form.",
                "Mandatory": "FALSE"
            },
            {
                "Doc_type": "Copy_of_Bank_pass_book_of_Nominee_or_Claimants_maturity",
                "Document_name": "Copy of Nominee’s Pass Book",
                "Document_desc": "Self attested Copy of bank pass book of Nominee",
                "Mandatory": "FALSE"
            },
            {
                "Doc_type": "Copy_of_Cancelled_Cheque_of_Nominee_or_Claimants_Bank_Account_Maturity",
                "Document_name": "Copy of Nominee’s Cancelled Cheque",
                "Document_desc": "Self attested Copy of cancelled cheque of Nominee/Claimant.",
                "Mandatory": "FALSE"
            },
            {
                "Doc_type": "Copy_of_Identification_of_Nominee_or_Claimant",
                "Document_name": "ID proof of Nominee",
                "Document_desc": "Self attested copy of Identity and address proof of Nominee/Claimant. (For Eg Adhar Card, Voter ID card, Driving Licence, Pass port etc)",
                "Mandatory": "FALSE"
            },
            {
                "Doc_type": "Discharge__or__Death_Summary_of_Hospital",
                "Document_name": "Attending Doctor's Certificate",
                "Document_desc": "Attending Doctor's Certificate duly filled and signed in original if death is declared by doctor.",
                "Mandatory": "FALSE"
            },
            {
                "Doc_type": "All_investigation_or_Diagnostic_Reports",
                "Document_name": "Investigation / Diagnostic Reports",
                "Document_desc": "Investigation/Diagnostic reports leading to the Diagnosis of the ailment",
                "Mandatory": "FALSE"
            },
            {
                "Doc_type": "Hospital_Summary_or_Indoor_Case_Sheets",
                "Document_name": "Hospitalization Summary or Indoor Case Sheet",
                "Document_desc": "All Hospitalization documents including discharge summary, Admission Notes and all investigation reports in case of death in Hospital/Medical Institution.",
                "Mandatory": "FALSE"
            }
        ]
    }
    for (var j = 0; j < response.length; j++) {
        innertext += '<div class="track-claim-card">'
        innertext += '<div class="track-claim-card__top-info" data-policyNumber= ' + response[j].masterPolicyNumber + ' data-memberId=' + response[j].memberId + '>'
        innertext += '<div class="top-info-right">'
        innertext += '<p class="policy-number__label">' + registerDataValue.registerDataType + '</p>'
        innertext += '<p class="policy-number__number">' + registerDataValue.registerDataValue + '</p>'
        innertext += '</div>'
        innertext += ' <div class="status-wrapper">'
        if (response[j].status.includes("Approved")) {
            innertext += '<div class="status approved">'
            innertext += '   <p class="status-tag">' + response[j].status + '</p>'
            innertext += ' </div>'
        } else if (response[j].status.includes("Rejected") || response[j].status.includes("Repudiated")) {
            innertext += '<div class="status rejected">'
            innertext += '   <p class="status-tag">' + response[j].status + '</p>'
            innertext += ' </div>'
        } else {
            innertext += '<div class="status pending">'
            innertext += '   <p class="status-tag">' + response[j].status + '</p>'
            innertext += ' </div>'
        }

        innertext += '</div>'
        innertext += '</div>'
        innertext += ' <div class="track-claim-card__info">'
        innertext += ' <div class="track-claim-card__info-item">'
        innertext += ' <div class="info-card-item application-number">'
        innertext += '    <div class="label">Application Number</div>'
        innertext += '  <div class="value">' + response[j].applicationNumber + '</div>'
        innertext += '</div>'
        innertext += '<div class="info-card-item notification-number">'
        innertext += ' <div class="label">Notification Number</div>'
        innertext += '   <div class="value notificationNo">' + response[j].notificationNumber + '</div>'
        innertext += ' </div>'
        innertext += '<div class="info-card-item type-of-claim">'
        innertext += '<div class="label">Type of Claim</div>'
        innertext += ' <div class="value type-of-claimNumber">' + response[j].typeOfClaim + '</div>'
        innertext += '</div>'
        innertext += '<div class="info-card-item date-of-notification">'
        innertext += '   <div class="label">Date of notification</div>'
        innertext += '   <div class="value">' + formatDate(response[j].dateIfNotification) + '</div>'
        innertext += '        </div>'
        innertext += '  </div>'
        innertext += '    <div class="track-claim-card__info-item right-info">'
        innertext += '        <div class="info-card-item application-number">'
        innertext += '            <div class="label">Product</div>'
        innertext += '            <div class="value">' + response[j].product + '</div>'
        innertext += '       </div>'
        innertext += '        <div class="info-card-item notification-number">'
        innertext += '            <div class="label">Claim ID</div>'
        innertext += '            <div class="value">' + response[j].claimsId + '</div>'
        innertext += '        </div>'
        innertext += '       <div class="info-card-item type-of-claim">'
        innertext += '             <div class="label">Date of Event</div>'
        innertext += '            <div class="value">' + formatDate(response[j].dateOfEvent) + '</div>'
        innertext += '        </div>'
        innertext += '         <div class="info-card-item date-of-notification">'
        innertext += '            <div class="label">Client ID</div>'
        innertext += '             <div class="value">' + response[j].clientId + '</div>'
        innertext += '         </div>'
        innertext += '    </div>'
        innertext += '</div>'
        if (response[j].status.includes("Approved")) {
            innertext += document.querySelector(".disclamer-data").innerHTML;
        }
        var claimPolicyEle = document.querySelector('#claimpolicies');
        if (claimPolicyEle.dataset.hasOwnProperty('isuploadshow') && claimPolicyEle.dataset.isuploadshow == "true") {
            if (registerDataValue.claimType.toLowerCase() == "individual" || registerDataValue.claimType.toLowerCase() == "group") {
                innertext += ' <div class="track-claim-card-doc-heading '+response[j].requirementDetails.length < 0 ? "dsp-none" : ""+'"> <h5 class="track-claim-card-doc-heading__title">Documents Required</h5></div>'
                innertext += ' <div class="track-claim-card__doc-input-wrapper">'
                if (registerDataValue.claimType.toLowerCase() == "pmjjby") {
                    for (var i = 0; i < response[j].requirementDetails.length; i++) {

                        let cfrClosureDate = response[j].requirementDetails[i].cfrClosureDate;
                        let currentDate = new Date();

                        if (!cfrClosureDate) {
                            innertext += '    <div class="input_wrapper">'
                            innertext += '        <label for="claim-intimation-1" class="input_label">' + response[j].requirementDetails[i].details.replaceAll("_", " ") + '</label>'
                            innertext += '         <div class="input-field__wrapper jsFileInput">'
                            innertext += '           <p class="input-field upload-file active-state"><span>Select File</span><img src="/content/dam/ifliwebsite/icons/upload-black.svg" alt="upload"></p>'
                            innertext += '            <p class="input-field success-file"><img src="/content/dam/ifliwebsite/icons/input-file-green.svg" alt="upload"><span>Select File</span><img class="input-discard" src="/content/dam/ifliwebsite/icons/input-discard-blue.svg" alt="upload"></p>'
                            innertext += '            <p class="input-field error-file"><img src="/content/dam/ifliwebsite/icons/input-file-red.svg" alt="upload"><span>Select File</span><img class="input-discard" src="/content/dam/ifliwebsite/icons/input-discard-red.svg" alt="upload"></p>'
                            innertext += '            <input class="input-field hidden-input" type="file" data-appno="' + response[j].applicationNumber + '" data-filetype="' + response[j].requirementDetails[i].details.replaceAll("_", " ") + '" id="claim-intimation-1" placeholder="Select File">'
                            innertext += '        </div>'
                            innertext += '    </div>'
                        } else {
                            // cfrClosureDate is not empty, compare with current date
                            let closureDate = new Date(cfrClosureDate); // Convert cfrClosureDate to Date object
                            if (closureDate > currentDate) {
                                console.log('cfrClosureDate is in the future compared to current date');
                            } else if (closureDate < currentDate) {
                                console.log('cfrClosureDate is in the past compared to current date');
                            } else {
                                console.log('cfrClosureDate is the same as current date');
                            }

                        }
                    }
                    innertext += '</div>'
                    innertext += '<div class="submit-button">'
                    innertext += '    <button class="submit-button__button uploadsubmit" type="button">Submit</button>'
                    // innertext += '    <button class="submit-button__button download-crf" type="button">Download CFR Letter</button>'
                    innertext += ' </div>'
                    innertext += ' </div>'
                } else {
                    for (var i = 0; i < documentMasterData.Claims_document_mapping.length; i++) {
                        innertext += '    <div class="input_wrapper">'
                        innertext += '        <label for="claim-intimation-1" class="input_label">' + documentMasterData.Claims_document_mapping[0].Document_name + '</label>'
                        innertext += '         <div class="input-field__wrapper jsFileInput">'
                        innertext += '           <p class="input-field upload-file active-state"><span>Select File</span><img src="/content/dam/ifliwebsite/icons/upload-black.svg" alt="upload"></p>'
                        innertext += '            <p class="input-field success-file"><img src="/content/dam/ifliwebsite/icons/input-file-green.svg" alt="upload"><span>Select File</span><img class="input-discard" src="/content/dam/ifliwebsite/icons/input-discard-blue.svg" alt="upload"></p>'
                        innertext += '            <p class="input-field error-file"><img src="/content/dam/ifliwebsite/icons/input-file-red.svg" alt="upload"><span>Select File</span><img class="input-discard" src="/content/dam/ifliwebsite/icons/input-discard-red.svg" alt="upload"></p>'
                        innertext += '            <input class="input-field hidden-input" type="file" data-appno="' + response[j].applicationNumber + '" data-filetype="' + documentMasterData.Claims_document_mapping[0].Doc_type + '" id="claim-intimation-1" placeholder="Select File">'
                        innertext += '        </div>'
                        innertext += '    </div>'
                    }
                    innertext += '</div>'
                    innertext += '<div class="submit-button">'
                    innertext += '    <button class="submit-button__button uploadsubmit" type="button">Submit</button>'
                    // innertext += '    <button class="submit-button__button download-crf" type="button">Download CFR Letter</button>'
                    innertext += ' </div>'
                    innertext += ' </div>'
                }
            }
            // if (response[j].hasOwnProperty("requirementDetails")) {
            //     if (response[j].requirementDetails.length > 0) {
            //         response[j].requirementDetails.length = 0;
            //         innertext += ' <div class="track-claim-card-doc-heading"> <h5 class="track-claim-card-doc-heading__title">Documents Required</h5></div>'
            //         innertext += ' <div class="track-claim-card__doc-input-wrapper">'
            //         if (registerDataValue.claimType.toLowerCase() == "pmjjby") {
            //             for (var i = 0; i < response[j].requirementDetails.length; i++) {

            //                 let cfrClosureDate = response[j].requirementDetails[i].cfrClosureDate;
            //                 let currentDate = new Date();

            //                 if (!cfrClosureDate) {
            //                     innertext += '    <div class="input_wrapper">'
            //                     innertext += '        <label for="claim-intimation-1" class="input_label">' + response[j].requirementDetails[i].details.replaceAll("_", " ") + '</label>'
            //                     innertext += '         <div class="input-field__wrapper jsFileInput">'
            //                     innertext += '           <p class="input-field upload-file active-state"><span>Select File</span><img src="/content/dam/ifliwebsite/icons/upload-black.svg" alt="upload"></p>'
            //                     innertext += '            <p class="input-field success-file"><img src="/content/dam/ifliwebsite/icons/input-file-green.svg" alt="upload"><span>Select File</span><img class="input-discard" src="/content/dam/ifliwebsite/icons/input-discard-blue.svg" alt="upload"></p>'
            //                     innertext += '            <p class="input-field error-file"><img src="/content/dam/ifliwebsite/icons/input-file-red.svg" alt="upload"><span>Select File</span><img class="input-discard" src="/content/dam/ifliwebsite/icons/input-discard-red.svg" alt="upload"></p>'
            //                     innertext += '            <input class="input-field hidden-input" type="file" data-appno="' + response[j].applicationNumber + '" data-filetype="' + response[j].requirementDetails[i].details.replaceAll("_", " ") + '" id="claim-intimation-1" placeholder="Select File">'
            //                     innertext += '        </div>'
            //                     innertext += '    </div>'
            //                 } else {
            //                     // cfrClosureDate is not empty, compare with current date
            //                     let closureDate = new Date(cfrClosureDate); // Convert cfrClosureDate to Date object
            //                     if (closureDate > currentDate) {
            //                         console.log('cfrClosureDate is in the future compared to current date');
            //                     } else if (closureDate < currentDate) {
            //                         console.log('cfrClosureDate is in the past compared to current date');
            //                     } else {
            //                         console.log('cfrClosureDate is the same as current date');
            //                     }

            //                 }
            //             }
            //             innertext += '</div>'
            //             innertext += '<div class="submit-button">'
            //             innertext += '    <button class="submit-button__button uploadsubmit" type="button">Submit</button>'
            //             // innertext += '    <button class="submit-button__button download-crf" type="button">Download CFR Letter</button>'
            //             innertext += ' </div>'
            //             innertext += ' </div>'
            //         }
            //     }
            // }
        } else {
            console.log('Please Dont show upload doc section');
        }
    }
    document.querySelector("#claimpolicies").innerHTML = innertext;
    fileupload();
    docsubmit();
}

function formatDate(inputDate) {
    var dateComponents = inputDate.split('-');

    if (dateComponents.length !== 3) {
        return "Invalid Date";
    }

    var day = parseInt(dateComponents[0], 10);
    var month = parseInt(dateComponents[1], 10);
    var year = parseInt(dateComponents[2], 10);

    var parsedDate = new Date(year, month - 1, day);

    if (isNaN(parsedDate.getTime())) {
        return "Invalid Date";
    }

    var formattedDate = day.toString().padStart(2, '0') + ' ' +
        getMonthAbbreviation(month - 1) + ' ' +
        parsedDate.getFullYear();

    return formattedDate;
}

function getMonthAbbreviation(monthIndex) {
    var months = [
        'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ];

    return months[monthIndex];
}

