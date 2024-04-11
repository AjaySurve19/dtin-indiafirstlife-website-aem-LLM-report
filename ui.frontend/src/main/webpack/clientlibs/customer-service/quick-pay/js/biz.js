
/* getcustomerdetails request Start */
export function generateGetCustomerDetailsRequest() {
    var customerDetailsRequest = {};

    let dobValue = formatDate($('.quick_pay_wapper #cal-inp').val());
    let policyNumber = $('.policyNumber').val().trim();

    customerDetailsRequest = {
        "dob": dobValue,
        "policyNumber": policyNumber,
        "policySummary": "yes"
    }

    return customerDetailsRequest;
}

function formatDate(inputDate) {
    // Split the original date string by '/'
    var parts = inputDate.split('/');

    // Create a new Date object with the parts
    var dateObj = new Date(parts[2], parts[1] - 1, parts[0]);

    // Format the date as 'yyyymmdd'
    var formattedDate = dateObj.getFullYear().toString() +
        (dateObj.getMonth() < 9 ? '0' : '') + (dateObj.getMonth() + 1).toString() +
        (dateObj.getDate() < 10 ? '0' : '') + dateObj.getDate().toString();

    return formattedDate;
}

