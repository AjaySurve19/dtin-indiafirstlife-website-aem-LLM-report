/* generateUnclaimAount request */
export function generateSurrenderFormRequest() {

    let surrenderFormRequest = {};
    let productName = $('#productName').find('.selectedText').text().trim();
    let dobVal = convertDateFormat($('#dobInput').find('input').val());
    const financialYearDates = getFinancialYearDatesBetween($('#fincialYear').find('.selectedText').text().trim().split('-')[0].trim(), $('#fincialYear').find('.selectedText').text().trim().split('-')[1].trim());

    surrenderFormRequest = {
        "DocID": "22",
        "ParameterList": {
            "Product": productName,
            "Start_Date": formatDate(financialYearDates[$('#fincialYear').find('.selectedText').text().trim().split('-')[0].trim()].start.toDateString()),
            "dob": dobVal,
            "End_Date": formatDate(financialYearDates[$('#fincialYear').find('.selectedText').text().trim().split('-')[0].trim()].end.toDateString()),
            "COI_Num": !$('.colNumberLabel').hasClass('dsp-none') ? $('.register-input').val() : "",
            "Reg_Account_Number": !$('.registerLabel').hasClass('dsp-none') ? $('.register-input').val() : ""
        }
    };
    // surrenderFormRequest = {
    //     "DocID": "22",
    //     "ParameterList": {
    //         "Product": "GJJ",
    //         "Start_Date": "2021-06-01",
    //         "dob": "1972-01-01 00:00:00.000",
    //         "End_Date": "2022-05-31",
    //         "COI_Num": "",
    //         "Reg_Account_Number": "10090100004088"
    //     }
    // };

    return surrenderFormRequest;
}

// Function to convert date format
function convertDateFormat(dateString) {
    // Parse the date string into a Date object
    var dateParts = dateString.split('/');
    var dateObject = new Date(dateParts[2], parseInt(dateParts[1]) - 1, dateParts[0]); // Assuming the date string is in dd/mm/yyyy format

    // Format the Date object into the desired format
    var formattedDate = dateObject.getFullYear() + '-' + ('0' + (dateObject.getMonth() + 1)).slice(-2) + '-' + ('0' + dateObject.getDate()).slice(-2) + ' 00:00:00.000';

    return formattedDate;
}

function getFinancialYearDatesBetween(startYear, endYear) {
    const financialYearDates = {};

    // Financial year starts on April 1st of the startYear
    const financialYearStart = new Date(startYear, 3, 1); // April is represented by 3
    // Financial year ends on March 31st of the endYear
    const financialYearEnd = new Date(endYear, 2, 31); // March is represented by 2

    financialYearDates[startYear] = {
        start: financialYearStart,
        end: financialYearEnd
    };

    return financialYearDates;
}

function formatDate(inputDate) {
    // Parse the input date string
    const date = new Date(inputDate);

    // Extract year, month, and day from the parsed date
    const year = date.getFullYear();
    // Months are zero-based, so we add 1 to get the correct month
    const month = ('0' + (date.getMonth() + 1)).slice(-2); 
    const day = ('0' + date.getDate()).slice(-2);

    // Construct the formatted date string
    const formattedDate = `${year}-${month}-${day}`;

    return formattedDate;
}
