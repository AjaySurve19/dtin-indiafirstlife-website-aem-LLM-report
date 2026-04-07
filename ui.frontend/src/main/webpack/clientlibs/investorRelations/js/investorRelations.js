// Drop down js

var dropdown = document.querySelectorAll(".dropdown_cont");
if (dropdown.length > 0) {
  dropdown.forEach(function (element) {
    element.addEventListener("click", function (event) {
      //closeDropdown();
      var selectContainer = event.target.querySelector(".dropdown-contnt");
      selectContainer = selectContainer != null ? selectContainer : event.target.nextElementSibling;
      if (
        selectContainer &&
        selectContainer.classList.contains("dropdown-contnt")
      ) {
        if (selectContainer.classList.contains("dsp-block") && event.target.id != "searchDropItem") {
          selectContainer.classList.add("dsp-none");
          selectContainer.classList.remove("dsp-block");
          event.target.closest(".dropdown_cont").classList.remove("rotate_img");
          closeDropdown();
        } else {
          selectContainer.classList.add("dsp-block");
          selectContainer.classList.remove("dsp-none");
          event.target.closest(".dropdown_cont").classList.add("rotate_img");
          closeDropdown(selectContainer);
        }
      }
    });
  });
}

var dropdownOptions = document.querySelectorAll(".dropdown-contnt");
if (dropdownOptions.length > 0) {
  dropdownOptions.forEach(function (element) {
    var selectedText = element;
    element.addEventListener("click", function (event) {
      var selectedDropdown = event.target.textContent;
      selectedText.previousElementSibling.textContent = selectedDropdown;
      try {
        if (event.currentTarget.classList.contains("dropdown-contnt")) {
          if (event.currentTarget.querySelector(".active")) {
            event.currentTarget.querySelector(".active").classList.remove("active");
          }
          if (event.target.tagName == "LI") {
            event.target.classList.add("active");
          } else {
            event.target.parentElement.classList.add("active");
          }
        }
      } catch (error) {
        console.error(error);
      }

      if (event.target.tagName == "A") {
        event.target.parentNode.parentNode.classList.remove("dsp-block");
        event.target.parentNode.parentNode.classList.add("dsp-none");
      } else {
        if(!event.target.closest(".dropdown-search__wrap"))
        {
          event.target.parentNode.classList.remove("dsp-block");
          event.target.parentNode.classList.add("dsp-none");
        }
      }
      if(!event.target.closest(".dropdown-search__wrap"))
      {
        event.target.closest(".dropdown_cont").classList.remove("rotate_img");
      }
    });
  });
}

// Close dropdown when clicking outside of it
document.addEventListener("click", function (event) {
  if (!event.target.closest(".dropdown_cont")) {
    closeDropdown();
  }
});

function closeDropdown(selectContainer) {
  document.querySelectorAll(".dropdown-contnt").forEach(function (dropdownContent) {
    if (dropdownContent != selectContainer) {
      dropdownContent.classList.remove("dsp-block");
      dropdownContent.classList.add("dsp-none");
      dropdownContent.closest(".dropdown_cont").classList.remove("rotate_img");
      if(dropdownContent.closest(".medi-addr").dataset.dropdownSearch == "true"){
        dropdownContent.querySelector(".dropdown-search").value = "";
        dropdownContent.querySelector(".dropdown-search__close").style.display = "none";
        dropdownContent.querySelectorAll("li").forEach(function(dropElems) {
          dropElems.style.display = "";
        });
      }
    }
    });
}
