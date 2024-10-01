import { filterAppy } from "../../../analytics/js/data-layer";

window.addEventListener('DOMContentLoaded', function () {
  // Call the bonus function with an empty selectedValues object on page load
  bonus({});
});

let bonusData = []; // Variable to store the received bonus data
let selectedValues = {}; // Initialize an object to track selected values for each dropdown

document.addEventListener('click', function (event) {
  // Check if the click event occurred inside a dropdown-content li
  if (event.target.matches('.dropdown-content li')) {
    // Prevent the default behavior of the anchor tag
    event.preventDefault();
    filterAppy(event.target.innerText.trim(),event.target.closest(".input_wrapper").querySelector(".input_label").innerText.trim(),window.location.href.split("/").pop().split(".")[0].split("#")[0],"");
    // Get the selected value and the data attribute values
    let selectedValue = event.target.textContent.trim();
    let dropType = event.target.getAttribute('data-droptype');

    // Update the selectedValues object with the new selection
    selectedValues[dropType] = selectedValue;

    // Remove the disabled class from the dropdown container
    document.querySelectorAll('.fundyeartabledrop .dropdown_container').forEach(function(drop){
      if(drop.classList.contains('disabled')){
        drop.classList.remove('disabled');
      }
    })
   

    if (dropType === 'type_of_bonus') {
      $('#product_name .selectedText').text('Product Name');
      selectedValues['product_name'] = '';
    }

    // Trigger rendering with the updated selectedValues
    bonus(selectedValues);
    renderTable(bonusData); // Call renderTable here
  }
});

export function bonus(selectedValues) {
  var requestBody = {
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
  }

  callgraphqlAPI(requestBody)
    .then(function (response) {
      // Store the received bonus data in the bonusData variable
      bonusData = response.data.bonusDeclaredList.items;
      // Update the product name dropdown
      updateProductNameDropdown();
    })
    .catch(function (e) {
      console.log(e);
    });
}

function updateTable(bonuses) {
  // Get the table body element
  let tableBody = document.querySelector('.fund-new-table table tbody');
  // Clear existing table rows
  $('.fund-new-table').removeClass('dsp-none');
  tableBody.innerHTML = '';

  // Iterate over each type of bonus
  bonuses.forEach(bonus => {
    // Create a new row
    let row = document.createElement('tr');
    // Create cells for years, UIN, and bonus
    let yearsCell = document.createElement('td');
    yearsCell.textContent = bonus.years;
    row.appendChild(yearsCell);
    let uinCell = document.createElement('td');
    uinCell.textContent = bonus.uin;
    row.appendChild(uinCell);
    let bonusCell = document.createElement('td');
    bonusCell.textContent = bonus.bonus;
    row.appendChild(bonusCell);
    // Append the row to the table body
    tableBody.appendChild(row);
  });
}

function renderTable(bonus) {
  // Filter the data based on the selected values from each dropdown
  let filteredData = bonus.filter(item => {
    return item.type_of_bonus === selectedValues['type_of_bonus'] && item.product_name === selectedValues['product_name'];
  });

  if (filteredData.length > 0) {
    filteredData.sort((a, b) => {
      // Split the year ranges and parse them as integers
      let yearA = parseInt(a.years.split('-')[0]);
      let yearB = parseInt(b.years.split('-')[0]);

      // Compare the years in descending order
      if (yearA > yearB) {
        return -1;
      }
      if (yearA < yearB) {
        return 1;
      }
      // If the years are equal, compare the second part of the range
      let subYearA = parseInt(a.years.split('-')[1]);
      let subYearB = parseInt(b.years.split('-')[1]);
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
    $('.fund-new-table').addClass('dsp-none');
  }
}


function updateProductNameDropdown() {
  let selectedTypeOfBonus = selectedValues['type_of_bonus'];
  if (!selectedTypeOfBonus) return; // If type_of_bonus is not selected, do nothing

  let filteredProductNames = new Set(); // Use a Set to store unique product names

  // Iterate through the bonusData to extract product names for the selected type of bonus
  bonusData.forEach(item => {
    if (item.type_of_bonus === selectedTypeOfBonus) {
      filteredProductNames.add(item.product_name);
    }
  });

  let productList = $('#product_name ul');
  productList.html(''); // Clear existing content

  // Iterate through the unique product names and add them to the dropdown
  filteredProductNames.forEach(function (productName) {
    // Create a new li element
    let li = $('<li></li>');
    // Set the data-keyproduct_name attribute
    li.attr('data-productname', productName);
    li.attr('data-droptype', 'product_name');
    // Set the text content
    li.text(productName);
    // Append the li element to the ul
    productList.append(li);
  });
  document.querySelectorAll(".tabel-end-disclaimer").forEach(function (disclaimer) {
    if (selectedTypeOfBonus == disclaimer.getAttribute("data-bonus-type")) {
      if (disclaimer.style.display == "none") {
        disclaimer.style.display = "block"
      }
    } else {
      if (disclaimer.style.display == "block") {
        disclaimer.style.display = "none"
      }
    }
  })
}
