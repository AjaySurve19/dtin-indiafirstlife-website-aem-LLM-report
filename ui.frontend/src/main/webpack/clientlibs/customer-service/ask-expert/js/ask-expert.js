//select gender 
document.addEventListener('DOMContentLoaded', function() {
    const genderDivs = document.querySelectorAll('.gender div');
    genderDivs.forEach(div => {
        div.addEventListener('click', function() {
            // Remove the 'selected' class from all elements
            genderDivs.forEach(div => {
                div.classList.remove('selected');
            });

            // Add the 'selected' class to the clicked element's parent div
            this.classList.add('selected');

            // Retrieve the selected gender
            const selectedGender = this.textContent.trim().toLowerCase();
            console.log('Selected gender:', selectedGender);
            // Add your logic here, like updating a form field or performing other actions
        });
    });
});


//popup
const myform = document.getElementById('myForm');
const popup = document.getElementById('askopenpopup');
const closeBtn = document.getElementById('askclosepopup');
const timeSlotBtn = document.querySelector('.time-slot');

timeSlotBtn.addEventListener('click', function (event) {
    event.preventDefault(); // Prevent the default form submission behavior
    if (myForm.checkValidity()) { // Check form validity
        popup.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Disable scrolling
    } else {
        // If form is not valid, you can show an error message or perform other actions
        alert('Please fill in all fields.');
    }
});

closeBtn.addEventListener('click', function () {
    popup.style.display = 'none';
    document.body.style.overflow = 'auto'; // Enable scrolling
});

popup.addEventListener('click', function (event) {
    if (event.target === popup) {
        popup.style.display = 'none';
        document.body.style.overflow = 'auto'; // Enable scrolling
    }
});