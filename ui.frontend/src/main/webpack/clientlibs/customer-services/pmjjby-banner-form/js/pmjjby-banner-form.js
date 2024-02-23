import { callGetFSurrenderForm } from './api'

$(document).ready(function () {
    // Loop through each dropdown container
    $('.dropdown_container').each(function () {
        // Set the default value to the first option within this dropdown
        var defaultOption = $(this).find('.dropdown_wrap .dropdown-content li:first-child').text();
        $(this).find('.dropdown_wrap .selectedText').text(defaultOption);
    });

    $('.download-buttn').on('click', function (event) {
        callGetFSurrenderForm().then(function(res) {
            console.log(res);
        })
        .catch(function(error) {
            console.error(error);
        });
    });
});
