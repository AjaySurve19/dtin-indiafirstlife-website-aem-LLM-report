/**Render Dropdown */
import { dropdownclick, toggleOverflow, initSlick, initializeSMSPopup, smscrossIconFunctionalityEvents, smsgenderSelectionEvent, smsbookSlotButtonClickEvent } from "./branch-locator";
import { branchLocatorCardAnalytics } from "./analytics";
import { initMap, markerclick } from "./map-init";
import { getCityAndState } from "./branch-locator";
var citiesByState = {};
/**Render State Dropdown in Alphabetical order */
export function rendercityDropdown(resp) {
    var branchLocatorData = resp;

    branchLocatorData.data.branchLocatorList.items.forEach(branch => {
        const state = branch.state.toLowerCase();
        const city = branch.city;

        if (!citiesByState[state]) {
            citiesByState[state] = [city];
        } else {
            citiesByState[state].push(city);
        }
    });
    const uniqueStates = Object.keys(citiesByState);
    const sortedStates = uniqueStates.sort((a, b) => a.localeCompare(b)).map(state => {
        const words = state.split(' ');
        const camelCaseState = words.map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ');
        return camelCaseState;
    });
    let statedrop = '';
    for (let j = 0; j < sortedStates.length; j++) {
        statedrop += '<li  data-value="' + sortedStates[j].toLowerCase() + '"><a data-value="' + sortedStates[j].toLowerCase() + '">' + sortedStates[j] + '</a></li>';
    }
    localStorage.setItem('citiesByState', JSON.stringify(citiesByState))
    document.querySelector(".bldropdown-title #states").innerHTML += statedrop;
    document.querySelector(".input-dropdown .dropdown_container .dropdown_wrap #states").addEventListener("click", function (event) { dropdownclick(event, citiesByState) });
    setTimeout(function () {
        getCityAndStateFn();
    }, 1000)
}
var branchdata, apiresp;
/**Render Cards HTML */
export function rendercards(resp) {
    if (apiresp == null || apiresp == '') {
        apiresp = resp.data.branchLocatorList.items;
        branchdata = resp.data.branchLocatorList.items
    } else {
        branchdata = resp.data.branchLocatorList.items;
    }
    var cardshtml = '';
    if ($(window).width() <= 767) {
        if ($('.branchlocator-card').hasClass('slick-initialized')) {
            $('.branchlocator-card').slick('unslick');
        }
    }
    document.querySelector(".branchlocatorcard-map .branchlocator-card").innerHTML = '';
    for (let j = 0; j < branchdata.length; j++) {
        cardshtml += '<div class="card" data-stateUL="' + (branchdata[j].hasOwnProperty('state') ? branchdata[j].state : '') + '" ' +
            'data-cityUL="' + (branchdata[j].hasOwnProperty('city') ? branchdata[j].city : '') + '">';

        cardshtml += '<div class="inside-card">';
        cardshtml += '<h3 class="card-title">IndiaFirst Life Insurance</h3>';

        cardshtml += '<p class="para">' +
            (branchdata[j].hasOwnProperty('address_first_line') ? branchdata[j].address_first_line.plaintext : '') +
            ' ' +
            (branchdata[j].hasOwnProperty('address_second_line') ? branchdata[j].address_second_line.plaintext : '') +
            ' ' +
            (branchdata[j].hasOwnProperty('city') ? branchdata[j].city : '') +
            ' ' +
            (branchdata[j].hasOwnProperty('state') ? branchdata[j].state : '') +
            ' - ' +
            (branchdata[j].hasOwnProperty('pin') ? branchdata[j].pin : '') +
            '</p>';

        cardshtml += '<div class="time-loction">';
        cardshtml += '<div class="time-days">';
        cardshtml += '<div><p>Working hours:</p><p class="time-dist">' +
            (branchdata[j].hasOwnProperty('work_timings') ? branchdata[j].work_timings : '') +
            '</p></div>';
        cardshtml += '<div>';
        if (branchdata[j].hasOwnProperty('distance')) {
            cardshtml += '<img src="/content/dam/ifliwebsite/icons/locator-sym.svg" alt="locator-sym">';
            cardshtml += '<span class="time-dist distance">' + (branchdata[j].hasOwnProperty('distance') ? branchdata[j].distance : '') + '</span>';
        }
        cardshtml += '</div>';
        cardshtml += '</div>';
        cardshtml += '</div>';

        cardshtml += '<div class="phone-btn">';
        cardshtml += '<div class="img-phone">';
        cardshtml += '<span><img src="/content/dam/ifliwebsite/icons/call-us-icons.svg" alt="call-img"></span>';
        cardshtml += '<span><p><a href=tel:' + (branchdata[j].hasOwnProperty('primary_contact_no') ? branchdata[j].primary_contact_no : '') + '>' + (branchdata[j].hasOwnProperty('primary_contact_no') ? branchdata[j].primary_contact_no : '') + '</a></p></span>';
        cardshtml += '<div class="sms-img">';
        cardshtml += '<img src="/content/dam/ifliwebsite/icons/mesgicon.svg" alt="">';
        cardshtml += '</div>';
        cardshtml += '</div>';
        cardshtml += '<div class="btn" data-lat="' +
            (branchdata[j].hasOwnProperty('lat') ? branchdata[j].lat : '') + '" ' +
            'data-long="' + (branchdata[j].hasOwnProperty('lng') ? branchdata[j].lng : '') + '">';
        cardshtml += '<button><img src="/content/dam/ifliwebsite/icons/right-arrow-btn.png" alt="arrow-btn"></button>';
        cardshtml += '</div>';
        cardshtml += '</div>';
        cardshtml += '</div>';
        cardshtml += '</div>';
    }

    document.querySelector(".branchlocatorcard-map .branchlocator-card").innerHTML = cardshtml;
    initializeSMSPopup();
    smscrossIconFunctionalityEvents();
    smsgenderSelectionEvent();
    //smsbookSlotButtonClickEvent();
    // Add event listeners to buttons
    document.querySelectorAll('.branchlocator-card .card .btn').forEach(function (button) {
        button.addEventListener('click', function (element) {
            var latitude = parseFloat(this.getAttribute('data-lat'));
            var longitude = parseFloat(this.getAttribute('data-long'));
            var cityName = this.innerText;
            markerclick(cityName, latitude, longitude);
            branchLocatorCardAnalytics(element, true);
        });
    });
    document.querySelectorAll('.branchlocator-card .card .phone-btn .img-phone').forEach(function (button) {
        button.addEventListener('click', function (element) {
            branchLocatorCardAnalytics(element, false);
        });
    });
    toggleOverflow(); // Check initially
    window.addEventListener('resize', toggleOverflow); // Check on window resize
    //--3 click on on branch locator card chnage the background
    var cardClick = document.querySelectorAll('.branch-locator .branchlocator-card .card');

    cardClick.forEach(function (card) {
        card.addEventListener("click", function () {
            // Reset the background color of all cards
            cardClick.forEach(function (resetCard) {
                resetCard.style.backgroundColor = ""; // Reset to default or any other color
                resetCard.style.border = "";
            });

            // Change the background color of the clicked card
            card.style.backgroundColor = "#EDF4FD";
            card.style.border = "1px solid #19417A";
        });
    });
    // Initialize on page load
    initSlick();

    // Re-init on window resize
    $(window).on('resize', function () {
        initSlick();
    });
}

function getCityAndStateFn() {
    let result = extractValuesFromUrl(new URL(location.href).href);
    if (result != null && result != "") {
        // Check if we have both state and city in the result
        if (result.state != "" && result.city != "") {
            let cityStateObj = localStorage.getItem('citiesByState');
            if (cityStateObj) {
                cityStateObj = JSON.parse(cityStateObj);
            }

            // Select the necessary dropdown elements only once
            const stateDropdown = document.querySelector(".input-dropdown .dropdown_container .dropdown_wrap #states");
            const cityDropdown = document.querySelector(".input-dropdown .dropdown_container .dropdown_wrap #Cities");
            const locationButton = document.querySelector('.locateme');

            // Loop through state list items
            stateDropdown.querySelectorAll('li').forEach(function (stateItem) {
                const stateValue = stateItem.getAttribute('data-value').toLowerCase().replace(/[-\s]/g, '');
                let resultState = result.state.toLowerCase().replace(/[-\s]/g, '');

                // Check if the state's value matches
                if (stateValue === resultState) {
                    // Simulate the click to select the state
                    stateItem.click();

                    setTimeout(() => {
                        // Now, look for the city after the state is selected
                        cityDropdown.querySelectorAll('li').forEach(function (cityItem) {
                            const cityValue = cityItem.getAttribute('data-value').toLowerCase();

                            // Check if the city's value matches
                            if (cityValue === result.city) {
                                // Simulate the click to select the city
                                cityItem.click();

                                // Click the 'locateme' button once both state and city are selected
                                // locationButton.click();
                            }
                        });
                    }, 500);
                }
            });
        } else if (result.state != "") {
            // If only state is present
            let cityStateObj = localStorage.getItem('citiesByState');
            if (cityStateObj) {
                cityStateObj = JSON.parse(cityStateObj);
            }

            // Select the necessary dropdown elements
            const stateDropdown = document.querySelector(".input-dropdown .dropdown_container .dropdown_wrap #states");
            const locationButton = document.querySelector('.locateme');

            // Loop through state list items
            stateDropdown.querySelectorAll('li').forEach(function (stateItem) {
                const stateValue = stateItem.getAttribute('data-value').toLowerCase().replace(/[-\s]/g, '');
                let resultState = result.state.toLowerCase().replace(/[-\s]/g, '');
                // Check if the state's value matches
                if (stateValue === resultState) {
                    // Simulate the click to select the state
                    stateItem.click();

                    // Click the 'locateme' button once the state is selected
                    // locationButton.click();
                }
            });
        }
    }
}

export function extractValuesFromUrl(url) {
    // Define a regex pattern to match the desired values in the URL with slashes and without .html
    // const pattern = /branch-locator\/(\w+)\/(\w+)/;
    const pattern = /branch-locator\/([\w-]+)(?:\/([\w-]+))?/;

    // Use match() to find the values
    const match = url.match(pattern);

    if (match) {
        // Return the extracted values (maharashtra, mumbai)
        return {
            state: match[1],
            city: match[2] || ""
        };
    } else {
        return null;
    }
}

/**Click Function of Locate me button to identify current Location */
document.querySelector(".branch-locator .locateme").addEventListener("click", function () {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(function (position) {
            const currentLat = position.coords.latitude;
            const currentLng = position.coords.longitude;

            locatecards(currentLat, currentLng);
        });
    } else {
        console.log("Geolocation is not supported by this browser.");
    }
})

/**Caclculate distance of branch on basis on current Lat lon */
function calculateDistance(lat1, lon1, lat2, lon2) {
    // Haversine formula to calculate distance between two points on the Earth
    const R = 6371; // Radius of the Earth in kilometers

    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);

    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    const distance = R * c; // Distance in kilometers
    return distance;
}

/**If Brnach is with radius then cards is visible */
function locatecards(currentLat, currentLng) {
    const cards = document.querySelectorAll(".branchlocatorcard-map .branchlocator-card .card");
    const map = {
        "data": {
            "branchLocatorList": {
                "items": []
            }
        }
    }
    apiresp.forEach(card => {
        const cardLat = parseFloat(card.lat);
        const cardLng = parseFloat(card.lng);
        const distance = calculateDistance(currentLat, currentLng, cardLat, cardLng);

        if (distance < document.querySelector("#radius").value) {
            card['distance'] = distance.toFixed(2) + "km";
            map.data.branchLocatorList.items.push(card)
        }
    });
    const customSort = (a, b) => {
        const getNumericDistance = (location) => parseFloat(location.distance.replace('km', '').trim());

        const distanceA = getNumericDistance(a);
        const distanceB = getNumericDistance(b);

        return distanceA - distanceB;
    };

    // Sort the array using the custom sorting function
    map.data.branchLocatorList.items = map.data.branchLocatorList.items.sort(customSort);
    rendercards(map)
    initMap(map);
}

/**Filter cards on basis of state and city */
export function filterCard(state, city) {
    const selectedState = state.toLowerCase();
    const selectedCity = city.toLowerCase();
    const map = {
        "data": {
            "branchLocatorList": {
                "items": []
            }
        }
    }
    apiresp = localStorage.getItem('branchlist');
    if (apiresp != "" && apiresp != undefined) {
        apiresp = JSON.parse(localStorage.getItem('branchlist')).data.branchLocatorList.items
    }
    apiresp.forEach(c => {
        const stateUL = c.state.toLowerCase();
        const cityUL = c.city.toLowerCase();

        if ((selectedCity === cityUL && selectedState == stateUL) || (selectedState === stateUL && selectedCity == '')) {
            if ((selectedCity === cityUL && selectedState == stateUL) || (selectedState === stateUL && selectedCity == '')) {
                map.data.branchLocatorList.items.push(c);
            }
        } else if (selectedState != "" && selectedState === stateUL) {
            map.data.branchLocatorList.items.push(c)
        } else if (selectedState.includes("select") || selectedState == '') {
            map.data.branchLocatorList.items.push(c)
        }
    });
    rendercards(map);
    initMap(map)
}

