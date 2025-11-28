document.addEventListener("DOMContentLoaded", function () {
  const tabs = document.querySelectorAll(".term-tab-list li");
  const contents = document.querySelectorAll(".term-tab-content");
  const rightCol = document.querySelector(".term-tab-right");
  const mq = window.matchMedia("(max-width: 768px)");

  const contentsArr = Array.from(contents);

  // Hide all and activate first
  function activateTab(tab) {
    const tabId = tab.getAttribute("data-tab");

    // Remove active classes
    tabs.forEach(t => t.classList.remove("active"));
    contents.forEach(c => c.classList.remove("active"));

    // Add active class
    tab.classList.add("active");
    const targetContent = document.getElementById(tabId);
    if (targetContent) targetContent.classList.add("active");
  }

  // Mobile: Move content below corresponding tab
  function toMobile() {
    tabs.forEach((tab, i) => {
      const content = contentsArr[i];
      if (content && tab.nextElementSibling !== content) {
        tab.insertAdjacentElement("afterend", content);
      }
    });
    // Show only active content
    contents.forEach(c => c.classList.remove("active"));
    const activeTab = document.querySelector(".term-tab-list li.active");
    if (activeTab) activateTab(activeTab);
  }

  // Desktop: Move content back to right column
  function toDesktop() {
    contentsArr.forEach(content => {
      if (content.parentElement !== rightCol) {
        rightCol.appendChild(content);
      }
    });
    // Show only active content
    contents.forEach(c => c.classList.remove("active"));
    const activeTab = document.querySelector(".term-tab-list li.active");
    if (activeTab) activateTab(activeTab);
  }

  // Handle breakpoint change
  function handleResize(e) {
    if (e.matches) {
      toMobile();
    } else {
      toDesktop();
    }
  }

  // Tab click event
  tabs.forEach(tab => {
    tab.addEventListener("click", function () {
      activateTab(tab);
    });
  });

  // Init
  handleResize(mq);
  mq.addEventListener("change", handleResize);

  // Activate first tab
  if (tabs.length > 0) activateTab(tabs[0]);
});

