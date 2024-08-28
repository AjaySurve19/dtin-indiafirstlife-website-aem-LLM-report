export function fileupload() { 
    var fileInputs = document.querySelectorAll(".jsFileInput");
    if(fileInputs){
        fileInputs.forEach(function(input){
            input.querySelector(".upload-file").addEventListener("click",function(element){
                element.currentTarget.parentElement.querySelector('input[type=file]').click();
            });
            input.addEventListener("input",function(element){
                if(element.target.files.length > 0)
                {
                    var maxFileSize = 2;
                    element.currentTarget.querySelectorAll(".input-field span").forEach(function(e){
                        if(!e.parentElement.classList.contains("upload-file"))
                        {
                            e.innerText = element.target.value.split("\\").pop();
                        }
                    });
                    if((element.target.files[0].size / (1024 * 1024)) > maxFileSize)
                    {
                        element.currentTarget.querySelector(".active-state").classList.remove("active-state");
                        element.currentTarget.querySelector(".error-file").classList.add("active-state");
                    }
                    else{
                        element.currentTarget.querySelector(".active-state").classList.remove("active-state");
                        element.currentTarget.querySelector(".success-file").classList.add("active-state");
                    }
                }
            });
        });
    }
    document.querySelectorAll(".input_wrapper .jsFileInput .input-discard").forEach(function (discardElem) {
        if(discardElem){
            discardElem.addEventListener("click",function (element) {
                element.currentTarget.parentElement.parentElement.querySelector('input[type=file]').value = "";
                element.currentTarget.parentElement.querySelectorAll(".input-field span").forEach(function(e){
                    e.innerText = "";
                });
                element.currentTarget.parentElement.parentElement.querySelector(".active-state").classList.remove("active-state");
                element.currentTarget.parentElement.parentElement.querySelector(".upload-file").classList.add("active-state");
            });
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    var body = document.querySelector('body');
    $('.uploaddocuments .desk-close-btn').on('click', function(event) {
        $('.uploaddocuments .upload-section').removeClass('center-upload');
        body.style.overflow = '';
    })
})