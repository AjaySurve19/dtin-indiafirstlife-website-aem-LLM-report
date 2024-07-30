/* generateUnclaimAount request */
export function generateSurrenderFormRequest(queryReq) {

    let surrenderFormRequest = {};

    // Assuming your list is wrapped in a <ul> element with the class "list-container"
    var listItems = $('#productName:visible').find('li');

    var dropdownObj = {};

    listItems.each(function () {
        var text = $(this).text().toLowerCase().trim();
        dropdownObj[text] = $(this).attr('data-value');
    });

    console.log('dropdownObj',dropdownObj);


    let productName = dropdownObj[$('#productName:visible').find('.selectedText').text().toLowerCase().trim()];
    // let dobVal = convertDateFormat($('#dobInput:visible').find('input').val());

    // let assignYear = assignYearsToVariables($('#fincialYear:visible').find('.selectedText').text().trim().split('-')[0].trim(), $('#fincialYear:visible').find('.selectedText').text().trim().split('-')[1].trim());

    // const financialYearDates = getFinancialYearDatesBetween(assignYear.startYear, assignYear.endYear);

    // let previousYear = findPreviousYear(assignYear.startYear, assignYear.endYear);

    // let startDate = formatDate(financialYearDates[previousYear].start.toDateString());
    // let endDate = formatDate(financialYearDates[previousYear].end.toDateString());

    let numbertype = "";
    document.querySelectorAll(".pmjjby-banner-form .register-wrapper input").forEach(function (numbertypes) {
        if (!numbertypes.classList.contains("dsp-none")) { 
            numbertype = numbertypes.value;
        }
    })

    if (queryReq.productType !== "" && queryReq.filterType !== "" && queryReq.applicationNumber !== "") {

        surrenderFormRequest = {
            "esb_COI_Generic_Req": {
                "Product_Type": queryReq.productType,
                "Master_Policy_Number": "",
                "filter_type": queryReq.filterType,
                "filter_value": queryReq.applicationNumber,
                "Cover_Period_start_date": "",
                "Cover_Period_end_date": "",
                "Product_Code": queryReq.productType
            }
        }
    } else {

        surrenderFormRequest = {
            "esb_COI_Generic_Req": {
                "Product_Type": productName,
                "Master_Policy_Number": $('#masterPolicy').val(),
                "filter_type": $('.colNumberLabel').hasClass('dsp-none') ? 'Application_number' : 'Member ID',
                "filter_value": $('.colNumberLabel').hasClass('dsp-none') ? $('.register-wrapper #registerLabel').val() : $('.register-wrapper #colNumberLabel').val(),
                "Cover_Period_start_date": "",
                "Cover_Period_end_date": "",
                "Product_Code": productName
            }
        }
    }

    return surrenderFormRequest;
}

