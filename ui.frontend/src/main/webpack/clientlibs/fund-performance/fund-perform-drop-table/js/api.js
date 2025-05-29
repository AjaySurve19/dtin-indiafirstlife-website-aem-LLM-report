// import { filterAppy } from "../../../analytics/js/data-layer";

// window.addEventListener('DOMContentLoaded', function () {
//   // Call the bonus function with an empty selectedValues object on page load
//   bonus({});
// });

// let bonusData = []; // Variable to store the received bonus data
// let selectedValues = {}; // Initialize an object to track selected values for each dropdown

// document.addEventListener('click', function (event) {
//   // Check if the click event occurred inside a dropdown-content li
//   if (event.target.matches('.dropdown-content li')) {
//     // Prevent the default behavior of the anchor tag
//     event.preventDefault();
//     filterAppy(event.target.innerText.trim(), event.target.closest(".input_wrapper").querySelector(".input_label").innerText.trim(), window.location.href.split("/").pop().split(".")[0].split("#")[0], "");
//     // Get the selected value and the data attribute values
//     let selectedValue = event.target.textContent.trim();
//     let dropType = event.target.getAttribute('data-droptype');

//     // Update the selectedValues object with the new selection
//     selectedValues[dropType] = selectedValue;

//     // Remove the disabled class from the dropdown container
//     document.querySelectorAll('.fundyeartabledrop .dropdown_container').forEach(function (drop) {
//       if (drop.classList.contains('disabled')) {
//         drop.classList.remove('disabled');
//       }
//     })


//     if (dropType === 'type_of_bonus') {
//       $('#product_name .selectedText').text('Product Name');
//       selectedValues['product_name'] = '';
//     }

//     if (selectedValues['product_name'] !== "") {
//       if (selectedValues['type_of_bonus'].toLowerCase() == 'terminal bonus declaration') {
//         $('#years').css('display', 'block')
//       }
//     }

//     // Trigger rendering with the updated selectedValues
//     bonus(selectedValues);
//     renderTable(bonusData); // Call renderTable here
//   }
// });

// export function bonus(selectedValues) {
//   var requestBody = {
//     query: `{
//       bonusDeclaredList {
//         items {
//           type_of_bonus,
//           product_name,
//           years,
//           uin,
//           bonus
//         }
//       }
//     }`,
//     variables: {}
//   }

//   callgraphqlAPI(requestBody)
//     .then(function (response) {
//       // Store the received bonus data in the bonusData variable
//       bonusData = response.data.bonusDeclaredList.items;
//       // Update the product name dropdown
//       updateProductNameDropdown();
//     })
//     .catch(function (e) {
//       console.log(e);
//     });
// }

// function updateTable(bonuses) {
//   // Get the table body element
//   let tableBody = document.querySelector('.fund-new-table table tbody');
//   // Clear existing table rows
//   $('.fund-new-table').removeClass('dsp-none');
//   tableBody.innerHTML = '';

//   // Iterate over each type of bonus
//   bonuses.forEach(bonus => {
//     // Create a new row
//     let row = document.createElement('tr');
//     // Create cells for years, UIN, and bonus
//     let yearsCell = document.createElement('td');
//     yearsCell.textContent = bonus.years;
//     row.appendChild(yearsCell);
//     let uinCell = document.createElement('td');
//     uinCell.textContent = bonus.uin;
//     row.appendChild(uinCell);
//     let bonusCell = document.createElement('td');
//     bonusCell.textContent = bonus.bonus;
//     row.appendChild(bonusCell);
//     // Append the row to the table body
//     tableBody.appendChild(row);
//   });
// }

// function renderTable(bonus) {
//   // Filter the data based on the selected values from each dropdown
//   let filteredData = bonus.filter(item => {
//     return item.type_of_bonus === selectedValues['type_of_bonus'] && item.product_name === selectedValues['product_name'];
//   });

//   if (filteredData.length > 0) {
//     filteredData.sort((a, b) => {
//       // Split the year ranges and parse them as integers
//       let yearA = parseInt(a.years.split('-')[0]);
//       let yearB = parseInt(b.years.split('-')[0]);

//       // Compare the years in descending order
//       if (yearA > yearB) {
//         return -1;
//       }
//       if (yearA < yearB) {
//         return 1;
//       }
//       // If the years are equal, compare the second part of the range
//       let subYearA = parseInt(a.years.split('-')[1]);
//       let subYearB = parseInt(b.years.split('-')[1]);
//       if (subYearA > subYearB) {
//         return -1;
//       }
//       if (subYearA < subYearB) {
//         return 1;
//       }
//       return 0;
//     });


//     // Update the table with the sorted filtered data
//     updateTable(filteredData);
//     console.log(filteredData);
//   } else {
//     $('.fund-new-table').addClass('dsp-none');
//   }
// }


// // Function to update the product name dropdown
// function updateProductNameDropdown() {
//   let selectedTypeOfBonus = selectedValues['type_of_bonus'];
//   if (!selectedTypeOfBonus) return; // If type_of_bonus is not selected, do nothing

//   let filteredProductNames = new Set(); // Use a Set to store unique product names

//   // Iterate through the bonusData to extract product names for the selected type of bonus
//   bonusData.forEach(item => {
//     if (item.type_of_bonus === selectedTypeOfBonus) {
//       filteredProductNames.add(item.product_name); // Add product names for the selected bonus type
//     }
//   });

//   let productList = $('#product_name ul');
//   productList.html(''); // Clear existing content

//   // Iterate through the unique product names and add them to the dropdown
//   filteredProductNames.forEach(function (productName) {
//     // Create a new li element for each product name
//     let li = $('<li></li>');
//     li.attr('data-productname', productName);
//     li.attr('data-droptype', 'product_name');
//     li.text(productName); // Set the text to the product name
//     productList.append(li); // Append the li element to the ul
//   });

//   // Handle the disclaimer visibility based on selected bonus type
//   document.querySelectorAll(".tabel-end-disclaimer").forEach(function (disclaimer) {
//     if (selectedTypeOfBonus === disclaimer.getAttribute("data-bonus-type")) {
//       disclaimer.style.display = "block"; // Show disclaimer for selected bonus type
//     } else {
//       disclaimer.style.display = "none"; // Hide other disclaimers
//     }
//   });

//   // Update the years dropdown after updating the product name
//   updateYearsDropdown();
// }

// // Function to update the years dropdown based on selected product
// function updateYearsDropdown() {
//   let selectedProductName = selectedValues['product_name'];
//   if (!selectedProductName) return; // If no product is selected, do nothing

//   let filteredYears = new Set(); // Use a Set to store unique years

//   // Iterate through the bonusData to filter years based on selected product
//   bonusData.forEach(item => {
//     if (item.type_of_bonus === selectedValues['type_of_bonus']) {
//       if (item.product_name === selectedProductName) {
//         filteredYears.add(item.year); // Add unique years for the selected product
//       }
//     }
//   });

//   let yearsList = $('#years ul');
//   yearsList.html(''); // Clear existing content

//   // Iterate through the filtered unique years and add them to the dropdown
//   filteredYears.forEach(function (year) {
//     let li = $('<li></li>');
//     li.attr('data-year', year); // Set the year as data attribute
//     li.attr('data-droptype', 'year');
//     li.text(year); // Set the text to the year
//     yearsList.append(li); // Append the li element to the ul
//   });

//   // Show or hide the years dropdown based on available years
//   if (filteredYears.size > 0) {
//     $('#yearsDropdownContainer').show(); // Show the years dropdown if there are available years
//   } else {
//     $('#yearsDropdownContainer').hide(); // Hide the years dropdown if no years available
//   }
// }

// // Function to handle the year selection and filter the table
// function onYearSelect(event) {
//   let selectedYear = event.target.textContent.trim();
//   if (!selectedYear) return;

//   selectedValues['year'] = selectedYear; // Update selected year value

//   // Filter the table based on the selected year and product name
//   renderTable(); // Assuming you have a renderTable function that filters data

//   // Show the disclaimer based on the selected year
//   document.querySelectorAll(".tabel-end-disclaimer").forEach(function (disclaimer) {
//     if (disclaimer.getAttribute("data-year") === selectedYear) {
//       disclaimer.style.display = "block"; // Show disclaimer for selected year
//     } else {
//       disclaimer.style.display = "none"; // Hide other disclaimers
//     }
//   });
// }

// // Attach event listener for selecting year
// $('#years ul').on('click', 'li', onYearSelect);

import { filterAppy } from "../../../analytics/js/data-layer";

let bonusData = [];
let selectedValues = {
  type_of_bonus: '',
  product_name: '',
  year: ''
};

// Fetch data on initial page load
window.addEventListener('DOMContentLoaded', function () {
  bonus({});
});

// Main dropdown handler
document.addEventListener('click', function (event) {
  if (event.target.matches('.dropdown-content li')) {
    event.preventDefault();

    const selectedValue = event.target.textContent.trim();
    const dropType = event.target.getAttribute('data-droptype');

    // Fire analytics
    filterAppy(
      selectedValue,
      event.target.closest(".input_wrapper").querySelector(".input_label").innerText.trim(),
      window.location.href.split("/").pop().split(".")[0].split("#")[0],
      ""
    );

    selectedValues[dropType] = selectedValue;

    // Remove disabled class from all dropdowns
    document.querySelectorAll('.fundyeartabledrop .dropdown_container').forEach(drop => {
      drop.classList.remove('disabled');
    });

    // Handle cascading logic
    if (dropType === 'type_of_bonus') {
      selectedValues['product_name'] = '';
      selectedValues['year'] = '';
      $('#product_name .selectedText').text('Product Name');
      $('#years .selectedText').text('Year');

      // Hide the table immediately after product selection
      $('.fund-new-table').addClass('dsp-none');
      document.querySelectorAll(".tabel-end-disclaimer").forEach(disclaimer => {
        disclaimer.style.display = "none";
      });

      updateProductNameDropdown();
    }

    if (dropType === 'product_name') {
      selectedValues['year'] = '';
      $('#years .selectedText').text('Year');

      // Hide the table immediately after product selection
      $('.fund-new-table').addClass('dsp-none');
      document.querySelectorAll(".tabel-end-disclaimer").forEach(disclaimer => {
        disclaimer.style.display = "none";
      });

      updateYearsDropdown();
    }

  }
});

// Year selection handler
function onYearSelect(event) {
  const selectedYear = event.target.textContent.trim();
  if (!selectedYear || event.target.tagName !== 'LI') return;

  selectedValues['year'] = selectedYear;

  bonus(selectedValues); // Fetch & filter
}
$('#years ul').on('click', 'li', onYearSelect);

// Bonus query + render trigger
export function bonus(selectedValues) {
  const requestBody = {
    query: `{
      bonusDeclaredList {
        items {
          type_of_bonus,
          product_name,
          years,
          uin,
          bonus
        }
      }
    }`,
    variables: {}
  };

  callgraphqlAPI(requestBody)
    .then(function (response) {
      bonusData = response.data.bonusDeclaredList.items;
      renderTable(); // Now trigger rendering
    })
    .catch(console.log);
}

// Render table with filters
function renderTable() {
  const { type_of_bonus, product_name, year } = selectedValues;

  const filteredData = bonusData.filter(item =>
    item.type_of_bonus === type_of_bonus &&
    item.product_name === product_name &&
    item.years === year
  );

  let tableBody = document.querySelector('.fund-new-table table tbody');
  tableBody.innerHTML = '';

  if (filteredData.length === 0) {
    $('.fund-new-table').addClass('dsp-none');
    return;
  }

  $('.fund-new-table').removeClass('dsp-none');

  filteredData.forEach(item => {
    let row = document.createElement('tr');
    row.innerHTML = `
      <td>${item.years}</td>
      <td>${item.uin}</td>
      <td>${item.bonus}</td>
    `;
    tableBody.appendChild(row);
  });

  // Handle disclaimer visibility
  const isTerminalBonus = type_of_bonus?.toUpperCase() === 'TERMINAL BONUS DECLARATION';

  document.querySelectorAll(".tabel-end-disclaimer").forEach(disclaimer => {
    const matchByYear = disclaimer.getAttribute("data-year") === year;
    const matchByBonus = disclaimer.getAttribute("data-bonus-type") === type_of_bonus;

    disclaimer.style.display = (isTerminalBonus && matchByYear) || (!isTerminalBonus && matchByBonus)
      ? "block"
      : "none";
  });
}

// Update product name dropdown based on selected type_of_bonus
function updateProductNameDropdown() {
  const selectedTypeOfBonus = selectedValues['type_of_bonus'];
  if (!selectedTypeOfBonus) return;

  const filteredProductNames = new Set();

  bonusData.forEach(item => {
    if (item.type_of_bonus === selectedTypeOfBonus) {
      filteredProductNames.add(item.product_name);
    }
  });

  const productList = $('#product_name ul');
  productList.html('');

  filteredProductNames.forEach(productName => {
    let li = $('<li></li>');
    li.attr('data-productname', productName);
    li.attr('data-droptype', 'product_name');
    li.text(productName);
    productList.append(li);
  });

  updateYearsDropdown(); // Clear years dropdown as product names changed
}

// Update year dropdown based on selected product and type_of_bonus
function updateYearsDropdown() {
  const { type_of_bonus, product_name } = selectedValues;
  if (!type_of_bonus || !product_name) return;

  const filteredYears = new Set();

  bonusData.forEach(item => {
    if (item.type_of_bonus === type_of_bonus && item.product_name === product_name) {
      filteredYears.add(item.years);
    }
  });

  const yearsList = $('#years ul');
  yearsList.html('');

  filteredYears.forEach(year => {
    let li = $('<li></li>');
    li.attr('data-year', year);
    li.attr('data-droptype', 'year');
    li.text(year);
    yearsList.append(li);
  });
}
