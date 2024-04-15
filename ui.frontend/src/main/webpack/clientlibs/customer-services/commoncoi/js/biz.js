/* generateUnclaimAount request */
export function generateSurrenderFormRequest() {

    let surrenderFormRequest = {};

    // Assuming your list is wrapped in a <ul> element with the class "list-container"
    var listItems = $('#productName').find('li');

    var dropdownObj = {};

    listItems.each(function () {
        var text = $(this).text().toLowerCase().trim();
        dropdownObj[text] = $(this).attr('data-value');
    });

    // console.log(dropdownObj);


    let productName = dropdownObj[$('#productName').find('.selectedText').text().toLowerCase().trim()];
    let dobVal = convertDateFormat($('#dobInput').find('input').val());

    let assignYear = assignYearsToVariables($('#fincialYear').find('.selectedText').text().trim().split('-')[0].trim(), $('#fincialYear').find('.selectedText').text().trim().split('-')[1].trim());

    const financialYearDates = getFinancialYearDatesBetween(assignYear.startYear, assignYear.endYear);

    let previousYear = findPreviousYear(assignYear.startYear, assignYear.endYear);

    let startDate = formatDate(financialYearDates[previousYear].start.toDateString());
    let endDate = formatDate(financialYearDates[previousYear].end.toDateString());

    // surrenderFormRequest = {
    //     "DocID": "22",
    //     "ParameterList": {
    //         "Product": productName,
    //         "Start_Date": startDate,
    //         "dob": dobVal,
    //         "End_Date": endDate,
    //         "COI_Num": !$('.colNumberLabel').hasClass('dsp-none') ? $('.coi-input').val() : "",
    //         "Reg_Account_Number": !$('.registerLabel').hasClass('dsp-none') ? $('.register-input').val() : ""
    //     }
    // };

    surrenderFormRequest = {
        "esb_COI_Generic_Req": {
            "Product_Type": "GCL",
            "Master_Policy_Number": "G0001438",
            "filter_type": "Application_number",
            "filter_value": "10550600036955",
            "Cover_Period_start_date": "",
            "Cover_Period_end_date": "",
            "Product_Code": "GCL"
        }
    }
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

function findPreviousYear(year1, year2) {
    // Convert the inputs to numbers
    year1 = parseInt(year1);
    year2 = parseInt(year2);

    // Check if the inputs are valid numbers
    if (isNaN(year1) || isNaN(year2)) {
        return "Invalid input. Please provide valid years.";
    }

    // Find the smaller of the two years
    var smallerYear = Math.min(year1, year2);

    // Calculate the previous year
    var previousYear = smallerYear;

    // Return the previous year
    return previousYear;
}

function assignYearsToVariables(year1, year2) {
    // Convert the inputs to numbers
    year1 = parseInt(year1);
    year2 = parseInt(year2);

    // Check if the inputs are valid numbers
    if (isNaN(year1) || isNaN(year2)) {
        return "Invalid input. Please provide valid years.";
    }

    // Initialize variables to hold startYear and endYear
    let startYear, endYear;

    // Compare the years and assign them accordingly
    if (year1 < year2) {
        startYear = year1;
        endYear = year2;
    } else if (year2 < year1) {
        startYear = year2;
        endYear = year1;
    } else {
        return "Both years are equal.";
    }

    return { startYear, endYear };
}

