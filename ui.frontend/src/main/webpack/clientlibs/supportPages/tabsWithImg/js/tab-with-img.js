
document.addEventListener("DOMContentLoaded", function () {
const tabs = document.querySelectorAll(".term-tab-list li");
const contents = document.querySelectorAll(".term-tab-content");

tabs.forEach(tab => {
    tab.addEventListener("click", function () {
    // Remove active class from all tabs
    tabs.forEach(t => t.classList.remove("active"));
    // Remove active class from all contents
    contents.forEach(c => c.classList.remove("active"));

    // Activate current tab
    tab.classList.add("active");

    // Activate corresponding content
    const tabId = tab.getAttribute("data-tab");
    const targetContent = document.getElementById(tabId);
    if (targetContent) {
        targetContent.classList.add("active");
    }
    });
});
});
