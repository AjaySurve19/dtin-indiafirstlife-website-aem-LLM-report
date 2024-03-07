$(document).ready(function () {
    $('.tabs_div-tab_evt').on('click', function () {
        var thisTabDataAttrVal = $(this).attr("data-result-tab");
        $("[data-result_tab-content='" + thisTabDataAttrVal + "']").removeClass('dsp-none').siblings(".result_page-tab_content").addClass('dsp-none');
        $(this).addClass('active').siblings('.tabs_div-tab_evt').removeClass('active');
    })
});
