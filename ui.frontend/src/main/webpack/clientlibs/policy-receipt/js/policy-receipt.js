import { callTokenizationpolicyDetails } from "./api";

document.addEventListener('DOMContentLoaded', function () {

    // Get the current URL of the page
    const currentUrl = window.location.href;
    const searchParams = new URLSearchParams(new URL(currentUrl).search.replace(/\+/g, '$' + "+".charCodeAt() + '$'));
    let resultValue = searchParams.get('PolicyNo');

    if (resultValue != "") {
        callTokenizationpolicyDetails(resultValue);
    }

})


export function renderReceipt(data) {

    const payments = data?.getPolicyDetailsResponse?.payments;

    // Step 1: Find the latest payment
    const latestPayment = payments.reduce((latest, current) => {
        const latestDate = new Date(latest.paymentDate);
        const currentDate = new Date(current.paymentDate);
        return currentDate > latestDate ? current : latest;
    });

    // Step 2: Extract required info
    console.log("Latest Payment Date:", latestPayment.paymentDate);
    console.log("Amount:", latestPayment.amount);


    if (data.hasOwnProperty('getPolicyDetailsResponse')) {
        if (data.getPolicyDetailsResponse.hasOwnProperty('policyDetails') && Array.isArray(data.getPolicyDetailsResponse.policyDetails)) {
            let policyDetailsObj = data?.getPolicyDetailsResponse?.policyDetails[0]
            $('#policyNumber').text(policyDetailsObj?.policyNumber)
            $('#policyHolder').text(policyDetailsObj?.accountHolderName)
            $('#lifeAssured').text(policyDetailsObj?.lifeInsuredFirstName + ' ' + policyDetailsObj?.lifeInsuredLastName)
            $('#policyStartDate').text(formatDateToCustomFormat(policyDetailsObj?.policyIssueDate))
            $('#policyTerm').text(policyDetailsObj?.policyTerm + ' Years')
            $('#policyTerm').text(policyDetailsObj?.policyTerm + ' Years')
            $('#premiumAmount').text('₹ ' + policyDetailsObj?.installmentPremium)
            $('#paymentMode').text(policyDetailsObj?.paymentMethod)
            $('#premiumReceived').text('₹ ' + latestPayment?.amount)
            if (policyDetailsObj?.lastPremiumPaidDate == "" || policyDetailsObj?.lastPremiumPaidDate == null) {
                $('#premiumDate').parent().addClass('dsp-none')
            }
            $('#premiumDate').text(formatDateToCustomFormat(policyDetailsObj?.lastPremiumPaidDate))
        } else {
            console.log('Data not recevied')
        }
    } else {
        console.log('no data found');

    }
}

function formatDateToCustomFormat(dateString) {
    // Parse the input date string
    let date = new Date(dateString);

    // Array of month names
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    // Get day, month, and year
    let day = date.getDate();
    let month = months[date.getMonth()];
    let year = date.getFullYear();

    // Function to get the correct suffix for the day
    function getDaySuffix(day) {
        if (day > 3 && day < 21) return "th"; // Handle 11th, 12th, 13th
        switch (day % 10) {
            case 1: return "st";
            case 2: return "nd";
            case 3: return "rd";
            default: return "th";
        }
    }

    // Get the suffix for the day
    let dayWithSuffix = day + getDaySuffix(day);

    // Return the formatted date
    return `${dayWithSuffix} ${month} ${year}`;
}