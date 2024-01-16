// popup
// const popup = document.getElementById('askopenpopup');
// const closeBtn = document.getElementById('askclosepopup');
// const timeSlotBtn = document.querySelector('#bookslotbtn');
// if (timeSlotBtn != null) {
//     timeSlotBtn.addEventListener('click', function (event) {
//         event.preventDefault(); // Prevent the default form submission behavior
//         popup.style.display = 'block';
//         document.body.style.overflow = 'hidden'; // Disable scrolling
//     });
// }

// closeBtn.addEventListener('click', function () {
//     popup.style.display = 'none';
//     document.body.style.overflow = 'auto'; // Enable scrolling
// });

// popup.addEventListener('click', function (event) {
//     if (event.target === popup) {
//         popup.style.display = 'none';
//         document.body.style.overflow = 'auto'; // Enable scrolling
//     }
// });


// slot-booking click 
document.addEventListener('DOMContentLoaded', function() {
    const slotsDivs = document.querySelectorAll('.book-slot #time')
    slotsDivs.forEach(div => {
        div.addEventListener('click', function() {
            // Remove the 'selected' class from all elements
            slotsDivs.forEach(div => {
                div.classList.remove('select');
            });

            // Add the 'selected' class to the clicked element's parent div
            this.classList.add('select');

            // Retrieve the selected gender
            const selectedslot = this.textContent.trim().toLowerCase();
            console.log('Selected slot:', selectedslot);
            // Add your logic here, like updating a form field or performing other actions
        });
    });
});



// calender
document.addEventListener('DOMContentLoaded', function () {
    var currentDate = new Date();
    var airDatepicker = new AirDatepicker('#caldate', {
      position({$datepicker, $target, $pointer, done}) { 
        let popper = Popper.createPopper($target, $datepicker, {
            placement: 'bottom',
            modifiers: [
                {
                    name: 'flip',
                    options: {
                      // fallbackPlacements: ['top', 'bottom'],
                        padding: {
                            top:10
                        },
                        'z-index': 200
                    }
                },
                {
                    name: 'offset',
                    options: {
                        offset: [0, 10]
              }
                },
                {
                    name: 'arrow',
                    options: {
                        element: $pointer
                    }
                }
            ]
        })
  
  
        return function completeHide() {
            popper.destroy();
            done();
  }    
  },
      autoClose: true,
      // buttons: ['today', 'clear'],
      locale: {
          days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
          daysMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
          months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
          monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
          // today: 'Today',
          // clear: 'Clear',
          dateFormat: 'dd/MM/yyyy',
           timeFormat: 'hh:mm aa',
          firstDay: 0
      },
      minDate: currentDate,
  });
  airDatepicker.init();
  
  });
  

  
//book a call btn popup
document.addEventListener('DOMContentLoaded', function() {
    const getcallBtn = document.getElementById('book-now-btn');
    const closeThankYouBtn = document.getElementById('close-thank-you');
    const thankYouPopup = document.querySelector('.popup-thankyou');
    var closeBookcall = document.getElementById('askopenpopup');

 
    getcallBtn.addEventListener('click', function (event) {
        event.preventDefault();
      
        thankYouPopup.style.display = 'block';
        closeBookcall.style.display = 'none';
        document.body.style.overflow = 'hidden';
    });
 
    closeThankYouBtn.addEventListener('click', function () {
        thankYouPopup.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
});
