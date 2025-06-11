/* gift  city otp start */
$(".gift-city #giftform .gift-city-login").on("click",function(e){
    $("#giftverifyotp").css("display","block");
    $(e.currentTarget.closest("#giftform")).css("display","none");
});

$(".gift-city #giftverifyotp .loginformcomponent__getotpbun").on("click",function(e){
    $(e.currentTarget.closest(".gift-city")).css("display","none");
    $("#policydetails").css("display","flex");
});
/* gift  city otp end */