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


// footer vice-versa accordion 
document.addEventListener("DOMContentLoaded", function () {
    // Check if the viewport width is less than a certain value (e.g., 768 pixels for typical mobile devices)
    if (window.innerWidth < 768) {
        const accordionHeaders = document.querySelectorAll(".accordion-header");
        const acc = document.querySelectorAll(".acrdn");

        accordionHeaders.forEach((header, index) => {
            header.addEventListener("click", function () {
                toggleAccordion(this, accordionHeaders, acc);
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

        acc.forEach(function (item) {
            item.addEventListener("click", function () {
                // Close the first accordion
                const firstHeader = accordionHeaders[0];
                const firstContent = firstHeader.nextElementSibling;
                firstContent.style.display = "none";
                firstHeader.classList.remove("active");

                // Close other open accordions in the second set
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

        function toggleAccordion(element, accordionHeaders, acc) {
            const content = element.nextElementSibling;

            // Toggle the 'show' class to hide or show content
            content.style.display =
                content.style.display === "none" || content.style.display === ""
                    ? "block"
                    : "none";

            // Toggle the 'active' class
            element.classList.toggle("active");

            // Close other open accordions in the first set
            accordionHeaders.forEach((header) => {
                if (header !== element && header.classList.contains("active")) {
                    header.classList.remove("active");
                    header.nextElementSibling.style.display = "none";
                }
            });

            // Close other open accordions in the second set
            acc.forEach((item) => {
                if (item !== element && item.classList.contains("active")) {
                    item.classList.remove("active");
                    item.nextElementSibling.nextElementSibling.style.display = "none";
                }
            });
        }
    }
});






// fot the footer's last column and border  
function checkViewportWidth() {
    if (window.matchMedia("(max-width: 768px)").matches) {
        var footercolumns = document.querySelectorAll(".footer-custom-container .cmp-container .footer-custom .footer-cust-main  .row .col-sm-3");

        if (footercolumns.length > 0) {
            footercolumns.forEach(function (column, index) {
                var fhdElement = column.querySelector('.fhd');

                if (fhdElement && fhdElement.textContent.trim() !== '') {
                    column.style.display = 'block';
                    column.style.display = 'flex';
                } else {
                    column.style.display = 'none';
                    if (index === footercolumns.length - 1) {
                        column.previousElementSibling.style.borderBottom = 'none';
                    }
                }
            });
        }
    }
}

// Call the function when the document is loaded or when necessary
document.addEventListener("DOMContentLoaded", function () {
    checkViewportWidth();
});

// Additionally, you might want to call the function on window resize to handle changes in viewport width
window.addEventListener("resize", function () {
    checkViewportWidth();
});









