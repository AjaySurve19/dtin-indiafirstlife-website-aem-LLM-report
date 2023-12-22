document.addEventListener('DOMContentLoaded', function () {
  var content = document.querySelector(".right_container .text .cmp-text");
  var readButton = document.querySelector(".read-more-button .cmp-button .cmp-button__text");
  var paragraphElement = content.querySelector("p");
  var originalText = paragraphElement ? paragraphElement.innerText : '';
  var wordCountLimit = 30; // Set your desired word count limit

  // Initialize content based on word count
  truncateContent();

  // Set data-original-text attribute when the page loads
  readButton.setAttribute("data-original-text", readButton.innerText);

  // Append the button HTML to the paragraph
  paragraphElement.appendChild(document.querySelector(".read-more-button .cmp-button").cloneNode(true));

  // Remove the button from the original location
  document.querySelector(".read-more-button .read-function").innerHTML = '';

  // Add click event listener to the button
  paragraphElement.querySelector(".cmp-button__text").addEventListener("click", function() {
    toggleReadMore();
  });

  function toggleReadMore() {
    var originalButtonText = readButton.getAttribute("data-original-text");

    if (document.querySelector(".read-more-button .cmp-button .cmp-button__text").innerText === originalButtonText) {
      var readlessbutton=document.querySelector(".read-more-button .cmp-button").outerHTML;
      // Expand content to show more words
      if (paragraphElement) {
        paragraphElement.innerText = originalText;
        paragraphElement.innerHTML+=readlessbutton;
      }
     
      paragraphElement.querySelector(".cmp-button span").innerText= document.querySelector(".read-more-button .cmp-button").getAttribute("id").split("-").join(" ").trim();
    } else {
      // Collapse content to the word count limit
      var readlessbuttons=document.querySelector(".read-more-button .cmp-button").outerHTML;
      truncateContent();
      paragraphElement.innerHTML +=readlessbuttons;
      document.querySelector(".read-more-button .cmp-button .cmp-button__text").innerText = originalButtonText;
    }
    paragraphElement.querySelector(".cmp-button__text").addEventListener("click", function() {
      toggleReadMore();
    });
 
  }

  function truncateContent() {
    if (paragraphElement) {
      
      var words = originalText.split(" ");
      var truncatedText = words.slice(0, wordCountLimit).join(" ");
      paragraphElement.innerText = truncatedText + " ";
     
    }
  }
});
