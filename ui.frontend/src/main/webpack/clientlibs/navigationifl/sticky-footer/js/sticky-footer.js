$("#chat").click(function (e) {
//   $("#chat-popup").toggleClass("d-none"); // toggle the visibility of the element
if($("#chat-popup").hasClass("d-block")){
    $("#chat-popup").removeClass("d-block"); 
    $('body').css('overflow','');
}
else{
  $("#chat-popup").addClass("d-block"); 
  $('body').css('overflow','hidden');
}
});
$("#chat-popup").blur(function(){
    $("#chat-popup").removeClass("d-block"); 
    $('body').css('overflow','');
});
// $('body').click(function(e){
//     debugger
//     var bodyEle = e.target;
//     if (bodyEle.hasClass('')) {
        
//     }
// })

$("#chat-popup").click(function(e){
    e.stopImmediatePropagation();
    // console.log(e.target);
    if($(e.target).hasClass("d-block","fade-sticky-popup"))
    {
        $("#chat-popup").removeClass("d-block"); 
        $('body').css('overflow','');
    }
});