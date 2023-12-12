// Add event listener using JavaScript
document.getElementById("dateInput").addEventListener("change", updateSelectedDate);

function updateSelectedDate() {
  var selectedDate = document.getElementById("dateInput").value;
  document.getElementById("placeholder").textContent = selectedDate;
}