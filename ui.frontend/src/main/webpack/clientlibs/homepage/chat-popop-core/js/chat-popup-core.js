document.addEventListener("DOMContentLoaded", function () {
    var chatpopupopen = document.querySelectorAll(".got-a-query-container .cmp-container .gotaquery-name");
    var chatpopupcontainer = document.querySelector(".chat-core-popup-wrapper");
    var chatpopupclosecross = document.querySelector(".chat-core-popup-wrapper .core-chat-popup .image");

    chatpopupopen.forEach(function (element) {
        var href = element.getAttribute("href");

        element.addEventListener("click", function (event) {
            event.preventDefault(); // Prevent default link behavior
            if (href === "#chatpopup") {
              
                if (chatpopupcontainer != null) {
                    chatpopupcontainer.style.display = "block";
                }
            }
        });

        chatpopupclosecross.addEventListener("click", function () {
            if (chatpopupcontainer != null) {
                chatpopupcontainer.style.display = "none";
            }
        });
    });

    // Event listener to close the popup when clicking outside of it or on elements not triggering the popup
    window.addEventListener("click", function(event) {
        // Check if the click target is outside of the popup container and not a trigger element
        if (chatpopupcontainer != null) {
            if (chatpopupcontainer.contains(event.target)) {
                chatpopupcontainer.style.display = "none";
            }
        }
    });
});
