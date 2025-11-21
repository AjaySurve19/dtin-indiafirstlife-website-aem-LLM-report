import { sanitizeInput } from "../../../common/common-style/js/commonFn";
import { replaceDomain } from "../../../common/common-style/js/replace-domain";
import { callGetSearchResultApi } from "../../../navigationifl/header/js/api";
import { renderSearchResult } from "../../../navigationifl/header/js/render";

//nav bar//
(function ($) {
    $(function () {
        $('nav ul li > a:not(:only-child)').click(function (e) {
            $(this).siblings('.nav-dropdown').slideToggle();
            $('.nav-dropdown').not($(this).siblings()).hide();
            e.stopPropagation();
        })
        $('html').click(function () {
            $('.nav-dropdown').hide();
        })
        // Toggle open and close nav styles on click
        $('#nav-toggle').click(function () {
            $('nav ul').slideToggle();
        })
        $('#nav-toggle').on('click', function () {
            this.classList.toggle('active');
        })
    })
})(jQuery)

if ($('.nominee-header .search-icon').length > 0) {
    $('.nominee-header .search-icon').on('click', function () {
        $('.search-container-nominee').css('display', 'block');
        $('.nominee-header #header-search-evt').focus();
    })
}

if ($('.nominee-header .search_input_div-close_evt').length > 0) {
    $('.nominee-header .search_input_div-close_evt').on('click', function () {
        $('.search-container-nominee').css('display', 'none');
        /* clearSearchResult(); */
    })
}

function startDictation() {
    if (window.hasOwnProperty('webkitSpeechRecognition')) {
        var recognition = new webkitSpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        var originalPlaceholder;
        //recognition.lang = "en-US";
        if (window.location.href.indexOf("/hi") > -1) {
            recognition.lang = "hi";
            var id = document.querySelectorAll('#header-search-evt');
            for (var i = 0; i < id.length; i++) {
                originalPlaceholder = id[i].placeholder;
                id[i].placeholder = "अब बोलें...";
            }
        } else if (window.location.href.indexOf("/gujarati") > -1) {
            recognition.lang = "gu";
            var id = document.querySelectorAll('#header-search-evt');
            for (var i = 0; i < id.length; i++) {
                originalPlaceholder = id[i].placeholder;
                id[i].placeholder = "હવે બોલો...";
            }
        } else if (window.location.href.indexOf("/oriya") > -1) {
            recognition.lang = "or";
            var id = document.querySelectorAll('#header-search-evt');
            for (var i = 0; i < id.length; i++) {
                originalPlaceholder = id[i].placeholder;
                id[i].placeholder = "ଏବେ କୁହନ୍ତୁ...";
            }
        } else if (window.location.href.indexOf("/bengali") > -1) {
            recognition.lang = "bn";
            var id = document.querySelectorAll('#header-search-evt');
            for (var i = 0; i < id.length; i++) {
                originalPlaceholder = id[i].placeholder;
                id[i].placeholder = "এখন বলো...";
            }
        } else if (window.location.href.indexOf("/tamil") > -1) {
            recognition.lang = "ta";
            var id = document.querySelectorAll('#header-search-evt');
            for (var i = 0; i < id.length; i++) {
                originalPlaceholder = id[i].placeholder;
                id[i].placeholder = "இப்பொழுது பேசவும்...";
            }
        } else if (window.location.href.indexOf("/telugu") > -1) {
            recognition.lang = "te";
            var id = document.querySelectorAll('#header-search-evt');
            for (var i = 0; i < id.length; i++) {
                originalPlaceholder = id[i].placeholder;
                id[i].placeholder = "ఇప్పుడు మాట్లాడు...";
            }
        } else if (window.location.href.indexOf("/marathi") > -1) {
            recognition.lang = "mr";
            var id = document.querySelectorAll('#header-search-evt');
            for (var i = 0; i < id.length; i++) {
                originalPlaceholder = id[i].placeholder;
                id[i].placeholder = "आता बोला...";
            }
        } else if (window.location.href.indexOf("/kannada") > -1) {
            recognition.lang = "kn";
            var id = document.querySelectorAll('#header-search-evt');
            for (var i = 0; i < id.length; i++) {
                originalPlaceholder = id[i].placeholder;
                id[i].placeholder = "ಈಗ ಮಾತನಾಡಿರಿ...";
            }
        } else if (window.location.href.indexOf("/malayalam") > -1) {
            recognition.lang = "ml";
            var id = document.querySelectorAll('#header-search-evt');
            for (var i = 0; i < id.length; i++) {
                originalPlaceholder = id[i].placeholder;
                id[i].placeholder = "ഇപ്പോൾ സംസാരിക്കുക...";
            }
        } else {
            recognition.lang = "en-US";
            var id = document.querySelectorAll('#header-search-evt');
            for (var i = 0; i < id.length; i++) {
                originalPlaceholder = id[i].placeholder;
                id[i].placeholder = "Speak Now...";
            }
        }
        $(".search_input_div-speak_evt").prev().addClass("pulse-ring");
        recognition.start();
        recognition.onresult = function (e) {
            var id = document.querySelectorAll('#header-search-evt');
            for (var i = 0; i < id.length; i++) {
                id[i].value = e.results[0][0].transcript;
                id[i].placeholder = originalPlaceholder;
                searchResultFn(id[0].value, true);
            }
            $(".search_input_div-speak_evt").prev().removeClass("pulse-ring");
            recognition.stop();
            // searchRedirect(e.results[0][0].transcript+"&voicesearch=true");
            //   document.getElementById('labnol').submit();
            // getData();
            console.log('e: ', e);
        };
        recognition.onerror = function (e) {
            $(".search_input_div-speak_evt").prev().removeClass("pulse-ring");
            recognition.stop();
        }
    }
}

if ($(".search_input_div-speak_evt").length > 0) {
    $(".search_input_div-speak_evt").click(function () {
        startDictation();
    });
}

function searchResultFn(inputValue, usedVoiceSearch) {
    // Check if input value is at least 3 characters long and if result count exists
    if (inputValue.length >= 3) {
        var count = $('.resultCount').map(function () {
            return $(this).val().trim();
        }).get();

        callGetSearchResultApi(inputValue)
            .then(function (res) {
                let resultData = res?.searchResult || [];
                let assetData = res?.assetResult || [];
                let cfResult = res?.cfResult || [];

                // Check if any results are found
                if (resultData.length > 0 || assetData.length > 0 || cfResult.length > 0) {
                    // Render search results and return true
                    renderSearchResult(resultData, assetData, cfResult, parseInt(count[0]));
                    // document.querySelectorAll(".searchresultstate h3 a").addEventListener("click",function(event){
                    /* if (usedVoiceSearch == true) {
                        speechtotextSearch(inputValue, document.querySelectorAll(".search-search_wrapper .searchresultstate  h3").length, 'header search', '');
                    } */
                    // });
                    return true;
                } else {
                    // If no results found, return false
                    return false;
                }
            })
            .then(function (resultsFound) {
                if (resultsFound) {
                    // Show search results if found
                    $('.search_result_div-default').removeClass("dsp-none").addClass("dsp-block");
                    $('.search_result_div-no_results').removeClass('dsp-block').addClass('dsp-none'); // Hide no results found message

                    $('.popular_searches_div-popular_searches .searchopenstate').toggleClass("dsp-block dsp-none");
                    $('.popular_searches_div-popular_searches .searchresultstate').toggleClass("dsp-none dsp-block");
                    $('.popular_searches_div-popular_searches .searchresultstate').addClass('apiHit');
                    if ($('.popular_searches_div-popular_searches .searchresultstate').hasClass('apiHit')) {
                        $('.popular_searches_div-popular_searches .searchresultstate').addClass('dsp-block').removeClass('dsp-none');
                    }
                } else {
                    // No search results found
                    const inputValue = $('#header-search-evt').val();
                    if (inputValue.length >= 3) {
                        // Show no results message
                        $('.search_result_div-no_results').removeClass('dsp-none').addClass('dsp-block');
                        $('.search_result_div-no_results .no_results-heading .searchword').text(' ' + inputValue);
                    }

                    // Hide search results
                    $('.search_result_div-default').addClass("dsp-none");

                    // Hide search result state
                    $('.popular_searches_div-popular_searches .searchopenstate').addClass("dsp-none");
                    $('.popular_searches_div-popular_searches .searchresultstate').removeClass("dsp-block").addClass("dsp-none");
                    $('.popular_searches_div-popular_searches .searchresultstate').removeClass('apiHit');
                }
            })
            .catch(function (error) {
                console.error(error);
            });
    }
}

function clearSearchResult() {
    // Hide search wrapper and reset search input
    // $('.search-search_wrapper_evt').addClass('dsp-none');
    if ($('#header-search-evt').length > 0) {
        $('#header-search-evt').val('');
        // Clear search results state for popular searches
        $('.popular_searches_div-popular_searches .searchresultstate').html("");

        // Show popular searches if hidden
        $('.popular_searches_div-popular_searches .searchopenstate').removeClass("dsp-none").addClass("dsp-block");

        // Show default search results if hidden
        $('.search_result_div-default').removeClass("dsp-none").addClass("dsp-block");

        // Hide typing state search results
        $('.search_result_div-typing_state').addClass('dsp-none');

        // Hide search results state for popular searches
        $('.popular_searches_div-popular_searches .searchresultstate').removeClass("dsp-block").addClass("dsp-none");

        // Hide no results message if shown
        if ($('#header-search-evt').val().trim() === '') {
            $('.search_result_div-no_results').addClass('dsp-none').removeClass('dsp-block');
        } else {
            $('.search_result_div-no_results').removeClass('dsp-block').addClass('dsp-none');
        }
    }
}


document.addEventListener("DOMContentLoaded", function () {
    $('.search_input_div-icon').on('click', function (event) {
        var inputValue = $(this).next().val().trim();
        var resultPagePath = replaceDomain($('#resultPagePath').val().trim());
        if (inputValue) {
            window.location.href = `${resultPagePath}?result=${sanitizeInput(inputValue)}`; // Redirect to the result page
        }
    })

    // Search Result logic
    $('#header-search-evt').on('keyup', function (event) {
        var inputValue = $(this).val().trim();
        if (inputValue != '') {
            $('.search_result_div-typing_state').removeClass('dsp-none');
            if (event.key === 'Enter') {
                var resultPagePath = replaceDomain($('#resultPagePath').val().trim());
                if (inputValue.length >= 3) {
                    if (window.location.href.includes("wcmmode=disabled")) {
                        window.location.href = `${resultPagePath}.html?result=${sanitizeInput(inputValue)}`; // Redirect to the result page
                    } else {
                        window.location.href = `${resultPagePath}?result=${inputValue}`;
                    }
                }
                /*                 headerinternalSearch(inputValue, 'header search', ''); */
            } else {
                searchResultFn(inputValue);
            }
        } else {
            clearSearchResult();
        }
    });

    // Search Result logic
});