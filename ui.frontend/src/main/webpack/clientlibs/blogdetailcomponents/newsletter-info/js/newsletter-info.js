import { isFormValid } from "../../../navigationifl/header/js/validation";
var subscribebtn=document.querySelector('.subscribe-btn')
$(".subscribe-btn").click(function (event) {
    var form = $(this).parent();

    var formvaldation = isFormValid(form);
    if (formvaldation) {
      
     var getspan=  document.querySelector('.newsletter-head  .validatespan');
     getspan.innerHTML="Subscribed"
       



    }
    else{
        var getspan=  document.querySelector('.newsletter-head .validatespan');
        getspan.innerHTML="";
    }
   

});
document.addEventListener('keydown', function () {
    var getSpan = document.querySelector('.newsletter-head .validatespan');
    if (getSpan) {
        getSpan.innerHTML = "";
    }
});