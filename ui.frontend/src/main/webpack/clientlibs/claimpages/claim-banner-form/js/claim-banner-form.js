document.addEventListener('DOMContentLoaded', function () {
    const calendarBox = document.getElementById('calendar-box');
    const dobInput = document.getElementById('dobInput');
    const calendarContainer = document.getElementById('calendarContainer');
    const calendar = document.getElementById('calendar');
    const daysOfWeek = document.getElementById('daysOfWeek');
    const monthSelector = document.getElementById('monthSelector');
    const yearSelector = document.getElementById('yearSelector');
    var lastTap = 0;

  // Function to generate calendar
  function generateCalendar(selectedMonth, selectedYear, selectedDay) {
    calendar.innerHTML = '';
    daysOfWeek.innerHTML = '';

    const daysInMonth = new Date(selectedYear, selectedMonth, 0).getDate();
    const firstDayOfMonth = new Date(selectedYear, selectedMonth - 1, 1).getDay();

    const currentDay = new Date().getDate();
    const currentMonth = new Date().getMonth() + 1; // Months are zero-based
    const currentYear = new Date().getFullYear();


    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    // Populate days of the week
    weekdays.forEach(day => {
      const dayElement = document.createElement('div');
      dayElement.textContent = day;
      daysOfWeek.appendChild(dayElement);
    });

    // Fill in empty slots for the days of the week
    for (let i = 0; i < firstDayOfMonth; i++) {
      const emptySlot = document.createElement('div');
      emptySlot.textContent = '';
      calendar.appendChild(emptySlot);
    }

    // Populate days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dayElement = document.createElement('div');
      dayElement.classList.add('day');
      dayElement.textContent = day;

      // Highlight current day
      if (day === currentDay && selectedMonth === currentMonth && selectedYear === currentYear) {
        dayElement.classList.add('current-day');
      }

      // Highlight selected day within the month
      if (day === selectedDay) {
        dayElement.classList.add('selected-day');
      }

      // Event listener for selecting a day
      dayElement.addEventListener('click', () => {
        dobInput.value = `${day}/${selectedMonth}/${selectedYear}`;
        calendarContainer.style.display = 'none';
      });

      calendar.appendChild(dayElement);
    }
  }

  // Populate month dropdown
  for (let month = 1; month <= 12; month++) {
    const option = document.createElement('option');
    option.value = month;
    option.text = new Date(0, month - 1, 1).toLocaleString('default', { month: 'long' });
    monthSelector.add(option);
  }

  // Populate year dropdown (adjust range based on your needs)
    // var minYear = 1900;
    // var maxYear = 2100;
  
    // for (var year = minYear; year <= maxYear; year++) {
    //     var option = document.createElement("option");
    //     option.value = year;
    //     option.text = year;
    //     yearSelector.add(option);
    // }
    const currentYear = new Date().getFullYear();
    for (let year = currentYear - 100; year <= currentYear; year++) {
      const option = document.createElement('option');
      option.value = year;
      option.text = year;
      yearSelector.add(option);
    }

 // Set initial values to current date
    const initialMonth = new Date().getMonth() + 1; // Months are zero-based
    const initialYear = new Date().getFullYear();
    const initialDay = new Date().getDate();

    monthSelector.value = initialMonth;
    yearSelector.value = initialYear;

  // Show calendar when input is clicked
  calendarBox.addEventListener('click', (event) => {
    event.stopPropagation();
    if(calendarContainer.style.display != 'block'){
        calendarContainer.style.display = 'block';
    }else{
        calendarContainer.style.display = 'none';
    }
    const selectedMonth = parseInt(monthSelector.value);
    const selectedYear = parseInt(yearSelector.value);
    const selectedDay = parseInt(dobInput.value.split('/')[0]); // Extract day from the input value
    generateCalendar(selectedMonth, selectedYear, selectedDay);
  });

  // Update calendar when month or year is changed
  monthSelector.addEventListener('change', updateCalendar);
  yearSelector.addEventListener('change', updateCalendar);

  function updateCalendar() {
    const selectedMonth = parseInt(monthSelector.value);
    const selectedYear = parseInt(yearSelector.value);
    const selectedDay = parseInt(dobInput.value.split('/')[0]); // Extract day from the input value
    generateCalendar(selectedMonth, selectedYear, selectedDay);
  }

  /// Hide calendar when clicking outside of it or when clicking on the input field
  window.addEventListener('click', (event) => {
    const isClickInsideCalendarContainer = calendarContainer.contains(event.target);
    const isClickInsideCalendarBox = calendarBox.contains(event.target);
    const isClickInsideInputField = dobInput.contains(event.target);

    if (!isClickInsideCalendarContainer && !isClickInsideCalendarBox && !isClickInsideInputField) {
      calendarContainer.style.display = 'none';
    }
  });

// hide calendar on double tap
  calendarBox.addEventListener('click', function () {
    var now = new Date().getTime();
    if (now - lastTap < 300) {
      // Double-tap detected
      calendarContainer.style.display = 'none';
    } else {
      // Single tap, update lastTap
      lastTap = now;
    }
  });
});

$('.disclaimer .discard-img-wrapper .doc-image').click(function(e){
  $(e.currentTarget).parent().parent().css("display","none");
});