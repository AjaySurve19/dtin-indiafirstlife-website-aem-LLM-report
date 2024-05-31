document.addEventListener('DOMContentLoaded', function () {

    if(document.querySelector(".thankyoumesg .edit-name")!=null){
        document.querySelector(".thankyoumesg .edit-name").innerHTML=sessionStorage.getItem("city_username");
        sessionStorage.removeItem("city_username");
    }
})