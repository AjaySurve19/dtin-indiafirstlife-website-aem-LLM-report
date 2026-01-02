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
});
