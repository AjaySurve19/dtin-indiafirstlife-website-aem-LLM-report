document.addEventListener('DOMContentLoaded', function () {
    const listItems = document.querySelectorAll('.download-report-card-container .dropdown-content li');
    const selectedTextElement = document.querySelector('.download-report-card-container .selectedText');
    const downloadCards = document.querySelectorAll('.download-report-card-container .download-report-card');

    // Ensure the first list item is active and corresponding card is displayed initially
    listItems[0].classList.add('active');
    selectedTextElement.textContent = listItems[0].querySelector('a').textContent;

    // Hide all download report cards initially
    downloadCards.forEach(card => {
        card.classList.add('dsp-none');
    });

    // Show the corresponding download report card for the initially active item
    const initialCard = document.getElementById(listItems[0].getAttribute('data-id'));
    if (initialCard) {
        initialCard.classList.remove('dsp-none');
    }

    // Add event listeners to list items
    listItems.forEach(item => {
        item.addEventListener('click', function () {
            // Get the value and data-id of the clicked li
            const selectedValue = item.getAttribute('value');
            const selectedLinkText = item.querySelector('a').textContent;

            // Update the selected text in the dropdown
            selectedTextElement.textContent = selectedLinkText;

            // Hide all download report cards
            downloadCards.forEach(card => {
                card.classList.add('dsp-none'); // hide all cards
            });

            // Show the corresponding download report card based on the clicked li's value
            const selectedCard = document.getElementById(item.getAttribute('data-id'));
            if (selectedCard) {
                selectedCard.classList.remove('dsp-none'); // show the corresponding card
            }

            // Optionally, update the selected class in the dropdown
            listItems.forEach(i => i.classList.remove('selected', 'active'));
            item.classList.add('selected', 'active');
        });
    });
});
