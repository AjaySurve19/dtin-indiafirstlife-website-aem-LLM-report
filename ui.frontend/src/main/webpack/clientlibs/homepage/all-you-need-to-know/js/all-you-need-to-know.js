document.addEventListener('DOMContentLoaded', function () {
    var contentContainers = document.querySelectorAll('.all-you-need-content--teaser .cmp-teaser__description');
    var toggleButtons = document.querySelectorAll('.all-you-need-content--button .cmp-button');
    var isExpandedArray = Array.from({ length: contentContainers.length }, function () {
        return true;
    });
    var maxWordsToShow = 30;
    // var currentlyOpenIndex = -1; // Track the index of the currently open card

    
    // Function to toggle content for a specific index
    function toggleContentAtIndex (index) {
        // For closing the previous open card
        // if (currentlyOpenIndex !== -1 && currentlyOpenIndex !== index) {
        //     // Close the currently open card if there is one
        //     isExpandedArray[currentlyOpenIndex] = false;
        //     var openCardContent = contentContainers[currentlyOpenIndex].getAttribute('data-original-content');
        //     var truncatedOpenCardContent = truncateText(openCardContent, maxWordsToShow);
        //     contentContainers[currentlyOpenIndex].innerHTML = truncatedOpenCardContent;
        //     toggleButtons[currentlyOpenIndex].innerText = 'Show More';
        // }

        isExpandedArray[index] = !isExpandedArray[index];
        var content = contentContainers[index].getAttribute('data-original-content');
        var truncatedContent = truncateText(content, maxWordsToShow);
        contentContainers[index].innerHTML = isExpandedArray[index] ? content : truncatedContent;
        toggleButtons[index].innerText = isExpandedArray[index] ? 'Show Less' : 'Show More';

        // Update the currently open card index
        // currentlyOpenIndex = isExpandedArray[index] ? index : -1;
    }

    // Truncate text to a specified number of words
    function truncateText (text, maxWords) {
        var words = text.split(' ');
        return words.slice(0, maxWords).join(' ') + '...';
    }


    // Save original content and set initial state for all elements
    contentContainers.forEach(function(container, index) {
        console.log(container);
        var content = container.innerHTML;
        container.setAttribute('data-original-content', content);
        toggleContentAtIndex(index);
    });

    // Attach click event to all toggle buttons
    toggleButtons.forEach(function(button, index) {
        button.addEventListener('click', () => toggleContentAtIndex(index));
    });
        
});

