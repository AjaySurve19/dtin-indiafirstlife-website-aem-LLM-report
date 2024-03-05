document.addEventListener('DOMContentLoaded', function () {
    /*For text component read more only in Mobile View
      Container: mobile-read-more
      text: read-para
      Button:read-function*/
    if (window.matchMedia("(max-width: 767px)").matches) {
      var content = document.querySelectorAll(".mobile-read-more");
      var wordCountLimit = 34;
      content.forEach(function (paragraph) {
  
        var para = paragraph.querySelector(".read_para .cmp-text");
        var readButton = paragraph.querySelector(".mobile-read-more .cmp-button .cmp-button__text");
        var paragraphElement = para.querySelector(".read_para p");
        var originalText = paragraphElement ? paragraphElement.innerText : '';
        // Set your desired word count limit
        // Initialize content based on word count
        truncateContent(originalText, paragraphElement);
  
        // Set data-original-text attribute when the page loads
        readButton.setAttribute("data-original-text", readButton.innerText);
        // Append the button HTML to the paragraph
        paragraphElement.appendChild(paragraph.querySelector(".mobile-read-more .cmp-button").cloneNode(true));
  
        // Remove the button from the original location
        paragraph.querySelector(".mobile-read-more .read-function").innerHTML = '';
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
            paragraphElement.innerText = paragraphElement.getAttribute("data-para-text");
            paragraphElement.innerHTML += readlessbutton.outerHTML;
          }
  
          paragraphElement.querySelector(".cmp-button span").innerText = button.target.parentElement.getAttribute("aria-label").split("-").join(" ").trim();
        } else {
          // Collapse content to the word count limit
          var readlessbuttons = button.target.parentElement.outerHTML;
          truncateContent(paragraphElement.getAttribute("data-para-text"), button.target.parentElement.parentElement);
          paragraphElement.innerHTML += readlessbuttons;
          paragraphElement.querySelector(".cmp-button span").innerText = button.target.getAttribute("data-original-text");
        }
        paragraphElement.querySelector(".cmp-button__text").addEventListener("click", function (event) {
          var button = event;
          toggleReadMore(button);
        });
  
      }
  
      function truncateContent(originalText, paragraphElement) {
        if (paragraphElement) {
          if (!paragraphElement.hasAttribute('data-para-text')) {
            paragraphElement.setAttribute("data-para-text", paragraphElement.innerText);
          }
  
          var words = originalText.split(" ");
          var truncatedText = words.slice(0, wordCountLimit).join(" ");
          paragraphElement.innerText = truncatedText + "...";
        }
      }
      
    }
      /*For Teaserwith picture tag component read more only in Mobile View
        Teaser class: mobile_teaser_read_more
        For Teaserwith picture tag component read more in Both  Mobile and Desktop View
        Teaser class: teaser_read_more
      */
    if (window.matchMedia("(max-width: 767px)").matches) {
      if (document.querySelectorAll(".mobile_teaser_read_more") != null) {
        let cfclass = document.querySelectorAll(".mobile_teaser_read_more");
        teaserfunction(cfclass); 
      }
    }
    //else { 
    if (document.querySelectorAll(".teaser_read_more")) {
      let textclass=document.querySelectorAll(".teaser_read_more")
      teaserfunction(textclass); 
    }
    //}
   
  });
  
  
  function teaserfunction (paraele){
    let content=paraele;
   
    let wordCountLimit = 34;
    content.forEach(function (paragraph) {
      let para = paragraph.querySelector(".cmp-teaser__description");
      let readButton = paragraph.querySelector(".cmp-teaser__action-container .cmp-teaser__action-link");
      let paragraphElement = paragraph.querySelector(".cmp-teaser__description");
      let originalText = para ? para.innerText : '';
      truncateContentPara(originalText, para);
      readButton.setAttribute("data-original-text", readButton.innerText);
      paragraphElement.appendChild(paragraph.querySelector(".cmp-teaser__action-link").cloneNode(true));
      paragraphElement.querySelector(".cmp-teaser__action-link").removeAttribute("href");
  
      // Remove the button from the original location
      paragraph.querySelector(".cmp-teaser__action-container").innerHTML = '';
      // Add click event listener to the button
      para.querySelector(".cmp-teaser__action-link").addEventListener("click", function (event) {
        toggleReadMorePara(event);
      });
    })
    function truncateContentPara(originalText, paragraphElement) {
      if (paragraphElement) {
        if (!paragraphElement.hasAttribute('data-para-text')) {
          paragraphElement.setAttribute("data-para-text", paragraphElement.innerText);
        }
  
        let words = originalText.split(" ");
        let truncatedText = words.slice(0, wordCountLimit).join(" ");
        paragraphElement.innerText = truncatedText + "...";
      }
    }
    function toggleReadMorePara(button) {
      let originalButtonText = button.target.getAttribute("data-original-text");
      let paragraphElement = button.target.parentElement;
      if (button.target.innerText === originalButtonText) {
        let readlessbutton = button.target;
        // Expand content to show more words
        if (paragraphElement) {
          paragraphElement.innerText = paragraphElement.getAttribute("data-para-text");
          paragraphElement.innerHTML += readlessbutton.outerHTML;
        }
  
        paragraphElement.querySelector(".cmp-teaser__action-link").innerHTML = "Read Less";
      } else {
        // Collapse content to the word count limit
        let readlessbuttons = button.target.outerHTML;
        truncateContentPara(paragraphElement.getAttribute("data-para-text"), button.target.parentElement);
        paragraphElement.innerHTML += readlessbuttons;
        paragraphElement.querySelector(".cmp-teaser__action-link").innerText = button.target.getAttribute("data-original-text");
      }
      paragraphElement.querySelector(".cmp-teaser__action-link").addEventListener("click", function (event) {
        let button = event;
        toggleReadMorePara(button);
      });
  
    }
  }