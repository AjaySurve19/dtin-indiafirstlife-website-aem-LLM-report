document.addEventListener('DOMContentLoaded', function () {

  document.querySelectorAll('.top-insurane-flex').forEach(wrapper => {

    const items = Array.from(
      wrapper.querySelectorAll('.top-insurance-content')
    );

    if (!items.length) return;
    items.forEach(item => {
      item.classList.remove('is-open');

      const content = item.querySelector('.teaser');
      if (content) content.style.display = 'none';
    });

    const first = items[0];
    first.classList.add('is-open');

    const firstContent = first.querySelector('.teaser');
    if (firstContent) firstContent.style.display = 'block';

    items.forEach(item => {

      const header = item;
      const content = item.querySelector('.teaser');

        if(!content) return;

      header.addEventListener('click', () => {

        const isOpen = item.classList.contains('is-open');

        items.forEach(i => {
          i.classList.remove('is-open');

          const c = i.querySelector('.teaser');

          if (c) c.style.display = 'none';
        });

        if (!isOpen) {
          item.classList.add('is-open');
          content.style.display = 'block';
        }
      });
    });
  });

  const quoteBtnWrapper = document.querySelector(".get-quote-button");
  const quoteBtn = document.querySelector(".get-quote-button .cmp-teaser__action-link");
  const targetSection = document.querySelector(".category-page-form");

  if (!quoteBtnWrapper ||!quoteBtn || !targetSection) return;

  if(quoteBtnWrapper && quoteBtn && targetSection){
    quoteBtn.addEventListener("click", function (e) {
      e.preventDefault();

      const headerOffset = 150;
      const elementPosition = targetSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    });
    const toggleCTAVisibility = () => {
      const formRect = targetSection.getBoundingClientRect();
      const offset = 900;

      if (formRect.top <= offset) {
        quoteBtnWrapper.style.opacity = "0";
        quoteBtnWrapper.style.visibility = "hidden";
      } else {
        quoteBtnWrapper.style.opacity = "1";
        quoteBtnWrapper.style.visibility = "visible";

      }
    };
    toggleCTAVisibility();
    window.addEventListener("scroll", toggleCTAVisibility);
  }
});
