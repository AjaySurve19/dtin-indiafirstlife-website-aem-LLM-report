$(".policy-details-tabs .policy-tab .policy-tab__items").on("click",function(event){
    $(`.policy-tab__container-wrapper .policy-tab__container`).css("display","none");
    $(".policy-details-tabs .policy-tab .policy-tab__items").removeClass("active");
    $(event.currentTarget).addClass("active");
    $(`.policy-tab__container-wrapper .policy-tab__container[data-tab-container="${event.currentTarget.dataset.tabItem}"]`).css("display","block");
});

$(".my-policy-container .my-policies-details-accordian-title").on("click",function(event){
    /* $(".my-policy-container .my-policies-details-accordian-title").removeClass("active");
    $(".my-policy-container .my-policies-details-accordian-data").addClass("dsp-none"); */
    $(event.currentTarget).toggleClass("active");
    $(event.currentTarget).next().toggleClass("dsp-none");
});