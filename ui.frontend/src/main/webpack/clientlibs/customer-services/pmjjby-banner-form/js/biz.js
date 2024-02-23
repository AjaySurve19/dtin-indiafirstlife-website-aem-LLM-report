/* generateUnclaimAount request */
export function generateSurrenderFormRequest() {

    let surrenderFormRequest = {};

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
