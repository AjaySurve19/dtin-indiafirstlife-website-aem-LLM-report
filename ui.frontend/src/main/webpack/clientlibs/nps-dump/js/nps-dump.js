import { npsUploadApi } from "./api";

// Selecting the elements
var csvInput = document.querySelector(".nps-dump-main #npsdumpcsv");
var csvSubmitButton = document.querySelector(".nps-dump-main #csvsubmit");
var csvCrossIcon = csvInput.nextElementSibling;
var csvInputFile;

// Handle the change event of the file input
csvInput.addEventListener("change", function (e) {
	// Hide the cross icon and disable the file input
	csvCrossIcon.classList?.add("dsp-none");
	e.currentTarget.disabled = true;

	// Check if a file was selected
	if (e.currentTarget.files.length) {
		// File was selected, enable the cross icon and assign the file
		e.currentTarget.disabled = false;
		csvCrossIcon.classList?.remove("dsp-none");
		csvInputFile = e.target.files[0];
		console.log("File : ", csvInputFile);

		// Enable the submit button if a file is selected
		if (csvInputFile) {
			csvSubmitButton.disabled = false; // Enable the submit button
		}
	}
});

// Handle the cross icon click (to clear the file input)
csvCrossIcon.addEventListener("click", function () {
	// Clear the file input and hide the cross icon
	csvInput.value = "";
	csvInput.disabled = false;
	csvCrossIcon.classList?.add("dsp-none");

	// Disable the submit button since the file input is cleared
	csvSubmitButton.disabled = true; // Disable the submit button
});

// Handle the submit button click
csvSubmitButton.addEventListener("click", function (e) {
	// Check if a file has been selected before submitting
	if (!csvInputFile) {
		alert("Please select a file before submitting.");
		return;
	}

	npsUploadApi(csvInputFile);
	// Call your API method here to upload the CSV
	if (document.querySelector('.iflloader-section')) {
		if (window.getComputedStyle(document.querySelector('.iflloader-section')).display == 'none') {
			document.querySelector('.iflloader-section').style.display = "block";
		}
	}
});
