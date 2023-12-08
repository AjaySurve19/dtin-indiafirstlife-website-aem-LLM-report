document.addEventListener('DOMContentLoaded', function () {
    var fileInputs = document.querySelectorAll(".jsFileInput");
    if(fileInputs){
        fileInputs.forEach(function(input){
            input.addEventListener("click",function(element){
                var tarInp=element.currentTarget.querySelector('input[type=file]').click();
            });
            input.addEventListener("input",function(element){
                if(element.target.value)
                {
                    element.target.previousElementSibling.innerText = element.target.value.split("\\").pop();
                }
            });
        });
    }
});

$('.track-claim .track-claim-card .disclaimer .discard-img-wrapper .doc-image').click(function(e){
    $('.track-claim .track-claim-card .disclaimer').css("display","none");
});