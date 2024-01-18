document.addEventListener('DOMContentLoaded', function () {
    /* Container class=read-more-button
      Text component class =read_para
      In Id of button author Read-Less*/
    
    var content = document.querySelectorAll(".read-more-button");
    var wordCountLimit = 30;
    content.forEach(function (paragraph) {
  
      var para = paragraph.querySelector(".read_para .cmp-text");
      var readButton = paragraph.querySelector(".read-more-button .cmp-button .cmp-button__text");
      var paragraphElement = para.querySelector(".read_para p");
      var originalText = paragraphElement ? paragraphElement.innerText : '';
      // Set your desired word count limit
      // Initialize content based on word count
      truncateContent(originalText,paragraphElement);
      
      // Set data-original-text attribute when the page loads
      readButton.setAttribute("data-original-text", readButton.innerText);
      // Append the button HTML to the paragraph
      paragraphElement.appendChild(paragraph.querySelector(".read-more-button .cmp-button").cloneNode(true));
  
      // Remove the button from the original location
      paragraph.querySelector(".read-more-button .read-function").innerHTML = '';
      // Add click event listener to the button
      paragraphElement.querySelector(".cmp-button__text").addEventListener("click", function (event) {
        toggleReadMore(event);
      });
    })
  
  
  
    function toggleReadMore(button) {
      var originalButtonText = button.target.getAttribute("data-original-text");
      let paragraphElement = button.target.parentElement.parentElement;
      if (button.target.innerText === originalButtonText) {
        var readlessbutton = button.target.parentElement;
        // Expand content to show more words
        if (paragraphElement) {
          paragraphElement.innerText =paragraphElement.getAttribute("data-para-text");
          paragraphElement.innerHTML += readlessbutton.outerHTML;
        }
  
        paragraphElement.querySelector(".cmp-button span").innerText = button.target.parentElement.getAttribute("id").split("-").join(" ").trim();
      } else {
        // Collapse content to the word count limit
        var readlessbuttons = button.target.parentElement.outerHTML;
        truncateContent(paragraphElement.getAttribute("data-para-text"),button.target.parentElement.parentElement);
        paragraphElement.innerHTML += readlessbuttons;
        paragraphElement.querySelector(".cmp-button span").innerText= button.target.getAttribute("data-original-text");
      }
      paragraphElement.querySelector(".cmp-button__text").addEventListener("click", function (event) {
        var button = event;
        toggleReadMore(button);
      });
  
    }
  
    function truncateContent(originalText,paragraphElement) {
      if (paragraphElement) {
        if (!paragraphElement.hasAttribute('data-para-text')) {
          paragraphElement.setAttribute("data-para-text",paragraphElement.innerText);
        }
        
        var words = originalText.split(" ");
        var truncatedText = words.slice(0, wordCountLimit).join(" ");
        paragraphElement.innerText = truncatedText + " ";
      }
    }
  });
  

//   teaser with picture tag
// document.addEventListener('DOMContentLoaded', function () {
//     /* Container class=read-more-button
//       Text component class =read_para
//       In Id of button author Read-Less*/
    
//     var content = document.querySelectorAll(".ceo-profile .cmp-teaser__action-container");
//     var wordCountLimit = 30;
//     content.forEach(function (paragraph) {
  
//       var para = paragraph.querySelector(".ceo-profile .cmp-teaser__description");
//       var readButton = paragraph.querySelector(".ceo-profile .cmp-teaser__action-container .cmp-teaser__action-link");
//       var paragraphElement = para.querySelector(".ceo-profile .cmp-teaser__description p");
//       var originalText = paragraphElement ? paragraphElement.innerText : '';
//       // Set your desired word count limit
//       // Initialize content based on word count
//       truncateContent(originalText,paragraphElement);
      
//       // Set data-original-text attribute when the page loads
//       readButton.setAttribute("data-original-text", readButton.innerText);
//       // Append the button HTML to the paragraph
//       paragraphElement.appendChild(paragraph.querySelector(".ceo-profile .cmp-teaser__action-container").cloneNode(true));
  
//       // Remove the button from the original location
//       paragraph.querySelector(".ceo-profile .cmp-teaser__action-container").innerHTML = '';
//       // Add click event listener to the button
//       paragraphElement.querySelector(".cmp-teaser__action-link ").addEventListener("click", function (event) {
//         toggleReadMore(event);
//       });
//     })
  
  
  
//     function toggleReadMore(button) {
//       var originalButtonText = button.target.getAttribute("data-original-text");
//       let paragraphElement = button.target.parentElement.parentElement;
//       if (button.target.innerText === originalButtonText) {
//         var readlessbutton = button.target.parentElement;
//         // Expand content to show more words
//         if (paragraphElement) {
//           paragraphElement.innerText =paragraphElement.getAttribute("data-para-text");
//           paragraphElement.innerHTML += readlessbutton.outerHTML;
//         }
  
//         paragraphElement.querySelector(".ceo-profile .cmp-teaser__action-container span").innerText = button.target.parentElement.getAttribute("id").split("-").join(" ").trim();
//       } else {
//         // Collapse content to the word count limit
//         var readlessbuttons = button.target.parentElement.outerHTML;
//         truncateContent(paragraphElement.getAttribute("data-para-text"),button.target.parentElement.parentElement);
//         paragraphElement.innerHTML += readlessbuttons;
//         paragraphElement.querySelector(".ceo-profile .cmp-teaser__action-container span").innerText= button.target.getAttribute("data-original-text");
//       }
//       paragraphElement.querySelector(".cmp-teaser__action-link").addEventListener("click", function (event) {
//         var button = event;
//         toggleReadMore(button);
//       });
  
//     }
  
//     function truncateContent(originalText,paragraphElement) {
//       if (paragraphElement) {
//         if (!paragraphElement.hasAttribute('data-para-text')) {
//           paragraphElement.setAttribute("data-para-text",paragraphElement.innerText);
//         }
        
//         var words = originalText.split(" ");
//         var truncatedText = words.slice(0, wordCountLimit).join(" ");
//         paragraphElement.innerText = truncatedText + " ";
//       }
//     }
//   });