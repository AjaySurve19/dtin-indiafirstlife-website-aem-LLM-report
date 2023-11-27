document.addEventListener('DOMContentLoaded', function () {
    const tabs = document.querySelectorAll('.learno-tabs a');

    tabs.forEach(tab => {
        tab.addEventListener('click', function () {
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
});