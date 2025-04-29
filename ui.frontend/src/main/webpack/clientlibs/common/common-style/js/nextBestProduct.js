function modifyUrl(url, productBaseUrl) {
    // Separate the URL into base URL and query string
    const [queryString] = url.split('?');

    // If there's no query string, just return the base URL
    if (!queryString) return url;

    // Convert query string into an object
    const params = new URLSearchParams(queryString);

    // Extract additional parameters to append (those that are not 'identifier')
    const additionalParams = {};
    for (const [key, value] of params.entries()) {
        if (key !== 'identifier') {
            additionalParams[key] = value;
        }
    }

    // Remove the 'identifier' parameter if it exists
    params.delete('identifier');

    // Check if 'identifier' was 'CP' in the original query string
    if (params.get('identifier') === 'CP') {
        // Append the extracted additional parameters
        for (const [key, value] of Object.entries(additionalParams)) {
            params.set(key, value);
        }
    }

    // Rebuild the query string with the modified parameters
    const newQueryString = params.toString();

    // Return the final URL with the base URL and new query string
    return newQueryString ? `${productBaseUrl}?${newQueryString}` : productBaseUrl;
}

document.addEventListener('DOMContentLoaded', function () {

    // Loop through each '.nextBest-product .cmp-teaser__action-link' element
    $('.nextBest-product .cmp-teaser__action-link').each(function () {
        // Check if the text of the link is "get quote"
        if ($(this).text().toLowerCase() === "get quote") {
            // Get the current URL and modify it
            let currentUrl = window.location.href;
            let productLink = $(this).attr('href');
            const productBaseUrl = new URL(productLink).origin + new URL(productLink).pathname;

            // Modify the URL with the query parameters from the current URL
            let updatedUrl = modifyUrl(currentUrl, productBaseUrl);

            // Set the 'href' attribute of the link to the updated URL
            $(this).attr('href', updatedUrl);
        }
    });

});
