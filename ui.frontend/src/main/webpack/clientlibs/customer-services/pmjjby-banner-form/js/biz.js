/* generateUnclaimAount request */
export function generateSurrenderFormRequest() {

    let surrenderFormRequest = {};
    let productName = $('#productName').find('.selectedText').text().trim();
    let dobVal = convertDateFormat($('#dobInput').find('input').val());

    // surrenderFormRequest = {
    //     "DocID": "22",
    //     "ParameterList": {
    //         "Product": productName,
    //         "Start_Date": "2021-06-01",
    //         "dob": dobVal,
    //         "End_Date": "2022-05-31",
    //         "COI_Num": "",
    //         "Reg_Account_Number": "10090100004088"
    //     }
    // };
    surrenderFormRequest = {
        "DocID": "22",
        "ParameterList": {
            "Product": "GJJ",
            "Start_Date": "2021-06-01",
            "dob": "1972-01-01 00:00:00.000",
            "End_Date": "2022-05-31",
            "COI_Num": "",
            "Reg_Account_Number": "10090100004088"
        }
    };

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