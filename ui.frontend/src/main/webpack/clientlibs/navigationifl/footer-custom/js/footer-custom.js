// document.addEventListener("DOMContentLoaded", function () {
//   const accordionHeaders = document.querySelectorAll(".accordion-header");

//   accordionHeaders.forEach((header, index) => {
//     header.addEventListener("click", function () {
//       toggleAccordion(this);
//     });

//     // Open the second accordion by default, and close the first accordion only on mobile view
//     if (index === 0) {
//       const content = header.nextElementSibling;
//       content.style.display = "none";
//       header.classList.remove("active"); // Remove the active class
//     } else if (index === 1) {
//       const content = header.nextElementSibling;
//       content.style.display = "block";
//       header.classList.add("active"); // Add the active class
//     }
//   });

//   var acc = document.querySelectorAll(".acrdn");

//   acc.forEach(function (item) {
//     item.addEventListener("click", function () {
//       acc.forEach(function (innerItem) {
//         if (innerItem !== item) {
//           innerItem.classList.remove("active");
//           var panel = innerItem.nextElementSibling;
//           panel.style.display = "none";
//         }
//       });

//       item.classList.toggle("active");
//       var panel = item.nextElementSibling;
//       panel.style.display = panel.style.display === "block" ? "none" : "block";
//     });
//   });

//   function toggleAccordion(element) {
//     const content = element.nextElementSibling;

//     // Toggle the 'show' class to hide or show content
//     content.style.display =
//       content.style.display === "none" || content.style.display === ""
//         ? "block"
//         : "none";

//     // Toggle the 'active' class
//     element.classList.toggle("active");

//     // Close other open accordions
//     const allAccordions = document.querySelectorAll(".accordion-content");
//     allAccordions.forEach((accordion) => {
//       if (accordion !== content && accordion.style.display !== "none") {
//         accordion.style.display = "none";
//       }
//     });
//   }
// });

// document.addEventListener("DOMContentLoaded", function () {
//     const accordionHeaders = document.querySelectorAll(".accordion-header");

//     accordionHeaders.forEach((header, index) => {
//         header.addEventListener("click", function () {
//             toggleAccordion(this);
//         });

//         // Open the second accordion by default, and close the first accordion only on mobile view
//         if (index === 0 && isMobileView()) {
//             const content = header.nextElementSibling;
//             content.style.display = "none";
//             header.classList.remove("active"); // Remove the active class
//         } else if (index === 1 && isMobileView()) {
//             const content = header.nextElementSibling;
//             content.style.display = "block";
//             header.classList.add("active"); // Add the active class
//         }
//     });

//     var acc = document.querySelectorAll(".acrdn");

//     acc.forEach(function (item) {
//         item.addEventListener("click", function () {
//             acc.forEach(function (innerItem) {
//                 if (innerItem !== item) {
//                     innerItem.classList.remove("active");
//                     var panel = innerItem.nextElementSibling;
//                     panel.style.display = "none";
//                 }
//             });

//             item.classList.toggle("active");
//             var panel = item.nextElementSibling;
//             panel.style.display = panel.style.display === "block" ? "none" : "block";
//         });
//     });

//     function toggleAccordion(element) {
//         const content = element.nextElementSibling;

//         // Toggle the 'show' class to hide or show content
//         content.style.display =
//             content.style.display === "none" || content.style.display === ""
//                 ? "block"
//                 : "none";

//         // Toggle the 'active' class
//         element.classList.toggle("active");

//         // Close other open accordions
//         const allAccordions = document.querySelectorAll(".accordion-content");
//         allAccordions.forEach((accordion) => {
//             if (accordion !== content && accordion.style.display !== "none") {
//                 accordion.style.display = "none";
//             }
//         });
//     }

//     function isMobileView() {
//         return window.innerWidth <= 768; // Adjust the breakpoint as needed
//     }
// });


document.addEventListener("DOMContentLoaded", function () {
    // Check if the current view is mobile
    if (isMobileView()) {
        const accordionHeaders = document.querySelectorAll(".accordion-header");

        accordionHeaders.forEach((header, index) => {
            header.addEventListener("click", function () {
                toggleAccordion(this);
            });

            // Open the second accordion by default, and close the first accordion only on mobile view
            if (index === 0) {
                const content = header.nextElementSibling;
                content.style.display = "none";
                header.classList.remove("active"); // Remove the active class
            } else if (index === 1) {
                const content = header.nextElementSibling;
                content.style.display = "block";
                header.classList.add("active"); // Add the active class
            }
        });

        var acc = document.querySelectorAll(".acrdn");

        acc.forEach(function (item) {
            item.addEventListener("click", function () {
                acc.forEach(function (innerItem) {
                    if (innerItem !== item && innerItem.classList.contains("active")) {
                        innerItem.classList.remove("active");
                        var panel = innerItem.nextElementSibling.nextElementSibling;
                        panel.style.display = "none";
                    }
                });

                item.classList.toggle("active");
                var panel = item.nextElementSibling.nextElementSibling;
                panel.style.display = panel.style.display === "block" ? "none" : "block";
            });
        });
    }

    function toggleAccordion(element) {
        const content = element.nextElementSibling;

        // Toggle the 'show' class to hide or show content
        content.style.display =
            content.style.display === "none" || content.style.display === ""
                ? "block"
                : "none";

        // Toggle the 'active' class
        element.classList.toggle("active");

        // Close other open accordions
        const allAccordions = document.querySelectorAll(".accordion-content");
        allAccordions.forEach((accordion) => {
            if (accordion !== content && accordion.style.display !== "none") {
                accordion.style.display = "none";
            }
        });
    }

    function isMobileView() {
        return window.innerWidth <= 768; // Adjust the breakpoint as needed
    }
});


// Function to check viewport width and execute script accordingly
function checkViewportWidth() {
    if (window.matchMedia("(max-width: 768px)").matches) {
        var footercolumn = document.querySelectorAll(".footer-custom-container .cmp-container .footer-custom .footer-cust-main .footer-lv2 .row .col-sm-3");

        if (footercolumn.length > 0) {
            var lastColumn = footercolumn[footercolumn.length - 1];
            var fhdElement = lastColumn.querySelector('.fhd');

            if (fhdElement && fhdElement.textContent.trim() !== '') {
                lastColumn.style.display = 'block';
                lastColumn.style.display = 'flex';
            } else {
                lastColumn.style.display = 'none';
                var previousSibling = lastColumn.previousElementSibling;
                if (previousSibling) {
                    previousSibling.style.borderBottom = 'none';
                }
            }
        }
    }
}

// Call the function initially
checkViewportWidth();

// Add event listener for resizing
window.addEventListener('resize', checkViewportWidth);








