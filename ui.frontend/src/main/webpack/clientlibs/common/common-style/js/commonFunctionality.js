$(document).ready(function () {
    askExpertPopupTrigger()
    removeAskAnExpertParam();

    function askExpertPopupTrigger(){
        if ($('.ask-Expert-Popup-Trigger .cmp-teaser__action-container').length > 0) {
            const actionLinks = document.querySelectorAll('.ask-Expert-Popup-Trigger .cmp-teaser__action-container .cmp-teaser__action-link');
            actionLinks.forEach(link => {
                link.addEventListener('click', function (e) {
                    if (this.getAttribute('href') === '#ask-expertheader') {
                        e.preventDefault();
                        if($('.ask-expert-section').length > 0){
                            localStorage.setItem('askExpertPopupTrigger', 'true');
                            $('.ask-expert-section').trigger('click');
                        }else{
                            const askExpertFormbg = document.querySelector('.askexpert-formbg');
                            if (askExpertFormbg) {
                                askExpertFormbg.style.display = 'flex';
                                document.querySelector('body').style.overflow = 'hidden';

                                document.querySelector("#nameinput").value = "";
                                document.querySelector("#mobileinput").value = "";
                                var errorTextElements = document.querySelectorAll(".askexpert-formsection .name-wrapper .error-txt");

                                // Loop through each selected element
                                errorTextElements.forEach(function (errorTxtElement) {
                                // Clear the value of each error text element
                                errorTxtElement.value = "";
                                });
                                // Select all elements with the class "name-input"
                                var nameInputs = document.querySelectorAll('.name-input');

                                // Loop through each selected element
                                nameInputs.forEach(function (nameInput) {
                                // Remove the ".error-active" class from each element
                                nameInput.classList.remove('error-active');
                                });

                                var iconElements = document.querySelectorAll(".askexpert-formsection .name-wrapper .right-icon-place");
                                iconElements.forEach(function (iconElement) {
                                iconElement.style.display = "none";
                                });

                                var spanElements = document.querySelectorAll('.askexpert-formsection .name-wrapper span');
                                spanElements.forEach(function (spanElement) {
                                spanElement.textContent = '';
                                });

                                var nameInputs = document.querySelectorAll('.name-input span');
                                nameInputs.forEach(function (nameInput) {
                                nameInput.setAttribute('class', '');
                                });
                            }
                        }
                    }
                });
            });
        }
    }

   function removeAskAnExpertParam() {
    const url = new URL(window.location.href);
        if (url.searchParams.has('askAnExpert')) {
            url.searchParams.delete('askAnExpert');
            window.history.replaceState({}, '', url);
            $('.ask-expert-section').trigger('click');
        }
    }
});
