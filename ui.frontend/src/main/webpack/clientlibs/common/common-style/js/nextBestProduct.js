function modifyUrl(currentUrl, productBaseUrl) {
    // Parse the current URL
    const currentParams = new URL(currentUrl).searchParams;

    // Prepare a new URLSearchParams for building the final query
    const newParams = new URLSearchParams();

    // Copy all params except 'identifier'
    for (const [key, value] of currentParams.entries()) {
        if (key !== 'identifier') {
            newParams.set(key, value);
        }
    }

    // Return the final product URL with parameters (if any)
    const finalQuery = newParams.toString();
    return finalQuery ? `${productBaseUrl}?${finalQuery}` : productBaseUrl;
}

document.addEventListener('DOMContentLoaded', function () {
    $('.nextBest-product .cmp-teaser__action-link').each(function () {
        if ($(this).text().toLowerCase() === "get quote") {
            let currentUrl = window.location.href;
            let productLink = $(this).attr('href');
            let productBaseUrl = new URL(productLink, window.location.origin).origin + new URL(productLink, window.location.origin).pathname;

            let updatedUrl = modifyUrl(currentUrl, productBaseUrl);

            $(this).attr('href', updatedUrl);
        }
    });
});
