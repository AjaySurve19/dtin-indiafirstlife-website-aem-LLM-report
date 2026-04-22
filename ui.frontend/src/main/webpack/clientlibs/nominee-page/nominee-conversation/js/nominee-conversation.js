
function initializeNomineeConversation() {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");
    
    // Offset for fixed headers (adjust this value as needed)
    const scrollOffset = 100;

    // Handle smooth scrolling with offset for anchor links
    const anchorLinks = document.querySelectorAll('.conversation .item1 .navbarslide ul li a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Check if it's a valid anchor link
            if (href && href.startsWith('#') && href.length > 1) {
                e.preventDefault();
                
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - scrollOffset;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    window.addEventListener("scroll", () => {
       let current = "";

       sections.forEach(section => {
          const sectionTop = section.offsetTop;
          // Activate when section is near the top accounting for fixed header offset
          if (window.scrollY >= (sectionTop - scrollOffset - 20)) {
             current = section.getAttribute("id");
          }
       });

       anchorLinks.forEach(link => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${current}`) {
             link.classList.add("active");
          }
       });
    });
}
document.addEventListener("DOMContentLoaded", initializeNomineeConversation);