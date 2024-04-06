document.addEventListener('DOMContentLoaded', function () {
    genderSelectionEvent();
    crossIconFunctionalityEvents();
    togglePopupVisibility();
    timesslotbtnevent();


});


function genderSelectionEvent() {
    const genderDivs = document.querySelectorAll('.gender div');
    genderDivs.forEach(div => {
      div.addEventListener('click', function () {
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
  }


  // cross functionality

/* Input cross icon funtionality */
function crossIconFunctionalityEvents() {
    var crossIcons = $('.askexpert-formsection .name-wrapper .right-icon-place');
    var inputFields = $('.askexpert-formsection .name-wrapper input');

    crossIcons.on('click', function (event) {
        var inputWrapper = $(event.target).closest('.name-wrapper');
        inputWrapper.find('input').val('');
        inputWrapper.find('input').removeClass('error-active');
        inputWrapper.find('.error-txt').text('');
        $(this).hide();
    });

    inputFields.on('input', function (event) {
        var crossIcon = $(event.target).closest('.name-wrapper').find('.right-icon-place');
        if (crossIcon.length) {
            if ($(event.target).val().trim() !== '') {
                crossIcon.show();
            } else {
                crossIcon.hide();
            }
        }
    });
}



function togglePopupVisibility() {
    const closeButton = document.querySelector('.desk-close-btn');
    const closeButtonmob = document.querySelector('.mob-close');
    const popupBackground = document.querySelector('.askexpert-formbg');

    // Check if either close button exists and if popupBackground exists
    if ((closeButton || closeButtonmob) && popupBackground) {
        // Add click event listener to close buttons
        if (closeButton) {
            closeButton.addEventListener('click', function() {
                togglePopup();
            });
        }

        if (closeButtonmob) {
            closeButtonmob.addEventListener('click', function() {
                togglePopup();
            });
        }

        // Add click event listener to popupBackground to hide it when clicked outside the form
        popupBackground.addEventListener('click', function(event) {
            if (event.target === popupBackground && !event.target.classList.contains('askexpert-form')) {
                togglePopup();
            }
        });
    }

    // Function to toggle popup visibility
    function togglePopup() {
        popupBackground.style.display = popupBackground.style.display === 'none' ? 'block' : 'none';
    }
}


function timesslotbtnevent() {
    const timeslotBtn = document.querySelector('.timeslot-btn');
    const askExpertPopup = document.querySelector('.askexpert-open');
    const askExpertFormbg = document.querySelector('.askexpert-formbg');

    if (timeslotBtn && askExpertPopup && askExpertFormbg) {
        timeslotBtn.addEventListener('click', function() {
            if (askExpertPopup.style.display === 'none') {
                askExpertPopup.style.display = 'block';
                askExpertFormbg.classList.add('dsp-popup'); // Add .dsp-popup class to show askExpertFormbg
            } else {
                askExpertPopup.style.display = 'none';
                askExpertFormbg.classList.remove('dsp-popup'); // Remove .dsp-popup class to hide askExpertFormbg
            }
        });
    }
}

