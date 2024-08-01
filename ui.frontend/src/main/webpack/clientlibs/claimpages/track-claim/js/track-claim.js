import { uploadomnidocstoken } from "./api";

export function fileupload() { 
    var fileInputs = document.querySelectorAll(".jsFileInput");
    if(fileInputs){
        fileInputs.forEach(function(input){
            input.querySelector(".upload-file").addEventListener("click",function(element){
                element.currentTarget.parentElement.querySelector('input[type=file]').click();
                $('.uploadsubmit').text('Submit')
                $('.success-msg').remove()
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
                    $('.uploadsubmit').text('Submit')
                    $('.success-msg').remove()
                });
                element.currentTarget.parentElement.parentElement.querySelector(".active-state").classList.remove("active-state");
                element.currentTarget.parentElement.parentElement.querySelector(".upload-file").classList.add("active-state");
            });
        }
    });
}

export function docsubmit() { 
    $(".track-claim-card .uploadsubmit").click(function (element) {
        uploadomnidocstoken(element);
     })
}