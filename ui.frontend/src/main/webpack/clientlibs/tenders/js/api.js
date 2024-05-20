window.addEventListener('DOMContentLoaded', function () {
    // $('.tender-info-section .contentfragmentlist').addClass('dsp-none');
    // $('.closed-tenders .contentfragmentlist').addClass('dsp-none');

    // Call the bonus function with an empty selectedValues object on page load
    yearsFn({});
});

let bonusData = []; // Variable to store the received bonus data
let selectedValues = {}; // Initialize an object to track selected values for each dropdown

export function yearsFn(selectedValues) {
    let lang='_locale: "'+document.getElementsByTagName('html')[0].getAttribute('lang')+'"';
    var requestBody = {
        query: `{
        tendersList(${lang}){
          items{
            year,
            tenderNo,
                  dept,
            rfqForWebsiteAnalytics,
            finalSubmissionDate,
            tenderPdf {
              html
            }
          }
        }
      }`,
        variables: {}
    }

    callgraphqlAPI(requestBody)
        .then(function (response) {
            // Store the received bonus data in the bonusData variable
            if (bonusData.length == 0) {
                bonusData = response.data.tendersList.items;
                updateTable(bonusData)
            } else {
                // Update the product name dropdown
                updateProductNameDropdown();
            }
            console.log(bonusData)
        })
        .catch(function (e) {
            console.log(e);
        });
}

document.addEventListener('click', function (event) {
    if (event.target.matches('.dropdown-content li')) {
        event.preventDefault();
        let selectedValue = event.target.textContent.trim();
        let dropType = event.target.getAttribute('data-droptype');

        selectedValues[dropType] = selectedValue;

        if (dropType === 'year') {
            $('#showTendersrpfsFor .selectedText').text('Show Tenders/RPFs for :');
            selectedValues['showTendersrpfsFor'] = '';
        }
        var tabs = document.querySelectorAll('.cmp-tabs__tab');
        let tabpanel = document.querySelectorAll(".cmp-tabs__tabpanel");
        tabs.forEach(function (tab) {
            tab.classList.remove('cmp-tabs__tab--active');
        });
        document.querySelectorAll(".cmp-tabs__tabpanel").forEach(function (tabpanel) {
            tabpanel.classList.remove('cmp-tabs__tabpanel--active');
        });
        if (tabs.length > 0) {
            tabs[0].classList.add('cmp-tabs__tab--active');
            tabpanel[0].classList.add('cmp-tabs__tabpanel--active');
        }

        if (bonusData.length == 0) {
            yearsFn(selectedValues);
        } else { 
            updateProductNameDropdown();
        }
        renderTable(bonusData); // Call renderTable here
    }
});

function updateProductNameDropdown() {
    let selectedTypeOfBonus = selectedValues['year'];
    if (!selectedTypeOfBonus) return; // If type_of_bonus is not selected, do nothing

    let filteredProductNames = new Set(); // Use a Set to store unique product names

    // Iterate through the bonusData to extract product names for the selected type of bonus
    bonusData.forEach(item => {
        if (item.year === selectedTypeOfBonus) {
            filteredProductNames.add(item.dept);
        }
    });

    let productList = $('#showTendersrpfsFor ul');
    productList.html(''); // Clear existing content

    // Iterate through the unique product names and add them to the dropdown
    filteredProductNames.forEach(function (productName) {
        // Create a new li element
        let li = $('<li></li>');
        // Set the data-keyproduct_name attribute
        li.attr('data-productname', productName);
        li.attr('data-droptype', 'showTendersrpfsFor');
        // Set the text content
        li.text(productName);
        // Append the li element to the ul
        productList.append(li);
    });
}


function updateTable(bonuses) {

    var langdata = {
        en: {
            tenderno: "Tender No :",
                deptm: " Finance1",
                tender_name:"Tender Name",
                finalsdate: "Final Submission Date",
                tender_pdf:"Tender PDF" 


        },
        hi: {
            tenderno: "टेंडर नं:",
            deptm: "वित्त",
            tender_name:"विक्रेता",
            finalsdate: "अंतिम प्रस्तुति तिथि",
            tender_pdf:"निविदा फाइल" 





        },
        ma: {
            tenderno: " निविदा क्र :",
            deptm: "वित्त",
            tender_name:"विक्रेता",
            finalsdate: "अंतिम सबमिशन तारीख",
            tender_pdf:"निविदा फाइल" 






        },
        gu: {
            tenderno: " ટેન્ડર નં :",
            deptm: "ફાઇનાન્સ",
            tender_name:"વિક્રેતા",
            finalsdate: "અંતિમ સબમિશન તારીખ",
            tender_pdf:"ટેન્ડર ફાઇલ" 


        }

    }



    var langAttribute = document.documentElement.getAttribute('lang');
    let langData = langdata[langAttribute]

    // Get the table body element
    let tableBody = document.querySelector('.tender-info-section .cmp-contentfragmentlist');
    // Clear existing table rows
    $('.tender-info-section .contentfragmentlist').removeClass('dsp-none');
    $('.closed-tenders .contentfragmentlist').removeClass('dsp-none');
    $('.closed-tenders .cmp-contentfragmentlist').html('');
    tableBody.innerHTML = '';
    bonuses.sort((a, b) => new Date(b.finalSubmissionDate) - new Date(a.finalSubmissionDate));
    bonuses.forEach(function (tenderData) {
        console.log(bonuses)
        let tenderHTML = `
          <article class="cmp-contentfragment cmp-contentfragment--tender-2" data-cmp-contentfragment-model="ifliwebsite/models/tenders">
            <h3 class="cmp-contentfragment__title"></h3>
            <dl class="cmp-contentfragment__elements">
              <div class="cmp-contentfragment__element cmp-contentfragment__element--tenderNo" data-cmp-contentfragment-element-type="string">
                <dt class="cmp-contentfragment__element-title">${langData.tenderno}</dt>
                <dd class="cmp-contentfragment__element-value">${tenderData.tenderNo}</dd>
              </div>
              <div class="cmp-contentfragment__element cmp-contentfragment__element--dept" data-cmp-contentfragment-element-type="string">
                <dt class="cmp-contentfragment__element-title">${langData.deptm}</dt>
                <dd class="cmp-contentfragment__element-value">${tenderData.dept}</dd>
              </div>
              <div class="cmp-contentfragment__element cmp-contentfragment__element--rfqForWebsiteAnalytics" data-cmp-contentfragment-element-type="string">
                <dt class="cmp-contentfragment__element-title">${langData.tender_name}</dt>
                <dd class="cmp-contentfragment__element-value">${tenderData.rfqForWebsiteAnalytics}</dd>
              </div>
              <div class="cmp-contentfragment__element cmp-contentfragment__element--finalSubmissionDate" data-cmp-contentfragment-element-type="calendar">
                <dt class="cmp-contentfragment__element-title">${langData.finalsdate}</dt>
                <dd class="cmp-contentfragment__element-value">${tenderData.finalSubmissionDate}</dd>
              </div>
              <div class="cmp-contentfragment__element cmp-contentfragment__element--tenderPdf" data-cmp-contentfragment-element-type="string">
                <dt class="cmp-contentfragment__element-title">${langData.tender_pdf}</dt>
                <dd class="cmp-contentfragment__element-value">${tenderData.tenderPdf.html}</dd>
              </div>
            </dl>
          </article>
        `;

        if (new Date(tenderData.finalSubmissionDate).setHours(0) < new Date()) {
            $('.closed-tenders .cmp-contentfragmentlist').append(tenderHTML);
            // $('.tender-info-section .contentfragmentlist').addClass('dsp-none');

        } else {
            $('.tender-info-section .cmp-contentfragmentlist').append(tenderHTML);
            // $('.closed-tenders .contentfragmentlist').addClass('dsp-none');


        }

    });
    if (document.querySelector('.tender-info-section .contentfragmentlist .cmp-contentfragmentlist').innerHTML == '') {
        $('.tender-info-section .contentfragmentlist').addClass('dsp-none');
        document.querySelector('.tender-info-section .active-tender-span').style.display = 'block';
    } else {
        document.querySelector('.tender-info-section .active-tender-span').style.display = 'none';
    }
    if (document.querySelector('.closed-tenders .contentfragmentlist .cmp-contentfragmentlist').innerHTML == '') {
        $('.closed-tenders .contentfragmentlist').addClass('dsp-none');
        document.querySelector('.closed-tenders .closed-tender-span').style.display = 'block';

    } else {
        document.querySelector('.closed-tenders .closed-tender-span').style.display = 'none';
    }


}
function renderTable(bonus) {
    // Filter the data based on the selected values from each dropdown
    let filteredData = bonus.filter(item => {
        if (selectedValues['year'] != '' && (selectedValues['showTendersrpfsFor']==undefined || selectedValues['showTendersrpfsFor']=='')) {
            return (item.year === selectedValues['year']);
        } else if (selectedValues['year'] == undefined  && selectedValues['showTendersrpfsFor'] != '') {
            return (item.dept.toLowerCase() === selectedValues['showTendersrpfsFor'].toLowerCase());
        } else if ((selectedValues['year'] != ''  && selectedValues['year'] != undefined) && (selectedValues['showTendersrpfsFor'] != '' && selectedValues['showTendersrpfsFor']!=undefined)) {
            return (item.year.toLowerCase() === selectedValues['year'].toLowerCase() && item.dept.toLowerCase() === selectedValues['showTendersrpfsFor'].toLowerCase())
        }

    })

    // Check if any filtered data exists
    if (filteredData.length > 0) {
        filteredData.sort((a, b) => {
            // Split the year ranges and parse them as integers
            let yearA = parseInt(a.year.split('-')[0]);
            let yearB = parseInt(b.year.split('-')[0]);

            // Compare the years in descending order
            if (yearA > yearB) {
                return -1;
            }
            if (yearA < yearB) {
                return 1;
            }
            // If the years are equal, compare the second part of the range
            let subYearA = parseInt(a.year.split('-')[1]);
            let subYearB = parseInt(b.year.split('-')[1]);
            if (subYearA > subYearB) {
                return -1;
            }
            if (subYearA < subYearB) {
                return 1;
            }
            return 0;
        });

        // Update the table with the sorted filtered data
        updateTable(filteredData);
        console.log(filteredData);

    } else {
        // Hide the tender info section if no data is available
        $('.tender-info-section .contentfragmentlist').addClass('dsp-none');
        if (document.querySelector('.tender-info-section .contentfragmentlist .cmp-contentfragmentlist').innerHTML == '') {
            $('.tender-info-section .contentfragmentlist').addClass('dsp-none');
            document.querySelector('.tender-info-section .active-tender-span').style.display = 'block';
        } else {
            document.querySelector('.tender-info-section .active-tender-span').style.display = 'none';
        }
        if (document.querySelector('.closed-tenders .contentfragmentlist .cmp-contentfragmentlist').innerHTML == '') {
            $('.closed-tenders .contentfragmentlist').addClass('dsp-none');
            document.querySelector('.closed-tenders .closed-tender-span').style.display = 'block';
    
        } else {
            document.querySelector('.closed-tenders .closed-tender-span').style.display = 'none';
        }

    }
}
