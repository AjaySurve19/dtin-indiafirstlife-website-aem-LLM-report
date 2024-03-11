document.addEventListener('DOMContentLoaded', function () {
    var dropdownOptions = document.querySelectorAll(".policy-account-download .dropdown_wrap .dropdown-content li");
    if (dropdownOptions.length > 0) {
        dropdownOptions.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var productselected = event.currentTarget.getAttribute("data-productname");
                document.querySelectorAll(".policy-account .policy-account-download .vipfund").forEach(function (eachInput) {
                    if (eachInput.classList.contains("dsp-block")) {
                        eachInput.classList.remove("dsp-block");
                        eachInput.classList.add("dsp-none");
                    }
                })
                document.querySelectorAll(".policy-account .policy-account-download .vipfund").forEach(function (eachInput) {
                    if (eachInput.getAttribute("data-vip") == productselected) {
                        if (eachInput.classList.contains("dsp-none")) {
                            eachInput.classList.remove("dsp-none");
                            eachInput.classList.add("dsp-block");
                        }
                    }
                })
            })
        })
    }
})

