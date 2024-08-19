const username = sessionStorage.getItem('city_username');

// Get the element by ID
const thankuPersonElement = document.getElementById('thanku-person');

// Update the element's text content
if (username) {
    thankuPersonElement.textContent = `Dear ${username},`;
} else {
    thankuPersonElement.textContent = 'Dear XYZ,';
}