
export function renderPolicyDetails(response) {
    // $('.unclaimed-amount-policy').html('')
    if (response?.fuzzScores && Array.isArray(response.fuzzScores)) {
        document.querySelector('.unclaimed-amount-policy-container .unclaimed-policy-teaser-heading .cmp-teaser__pretitle').textContent = 'Unclaimed Amount for Policy Number: ' + response.fuzzScores[0].websiteData.policyNumber;
        // If fuzzScores exists and is an array, loop through each element
        response.fuzzScores.forEach(function (ele) {
            // Assuming renderHTML is a function that renders the HTML for each websiteData
            $('.unclaimed-amount-policy').append(renderHTML(ele.websiteData));
        });
    } else if (response) {
        document.querySelector('.unclaimed-amount-policy-container .unclaimed-policy-teaser-heading .cmp-teaser__pretitle').textContent = 'Unclaimed Amount for Policy Number: ' + response.policyNumber;
        // If websiteData is an array, loop through it
        // response.forEach(function (ele) {
        //     $('.unclaimed-amount-policy').append(renderHTML(ele.websiteData));
        // });
        $('.unclaimed-amount-policy').append(renderHTML(response));
    }
    // document.querySelector('.unclaimed-amount-policy .application-number p').textContent = response.applicationNo;
    // document.querySelector('.unclaimed-amount-policy .life-assured-name p').textContent = response.customerName;
    // document.querySelector('.unclaimed-amount-policy .policy-details-adds p').textContent = response.customerAddress;
    // document.querySelector('.unclaimed-amount-policy .unclaimed-amunt-policy .policy-text').textContent = 'Rs. ' + response.amount;
}

function renderHTML(data) {
    return `<div class="policy-cont-custm">
    <div class="unclaimed-amunt-policy">
        <p class="policy-tittle">Unclaimed Amount</p>
        <p class="policy-text">Rs. ${data.amount}</p>
    </div>
    <div class="policy-details">
        <div class="policy-details-app">
            <div class="policy-cust-name application-number">
                <h6>Application Number</h6>
                <p>${data.applicationNo}</p>
            </div>
            <div class="policy-cust-name life-assured-name">
                <h6>Name of Policy Owner</h6>
                <p>${data.customerName}</p>
            </div>
        </div>
        <div class="policy-details-adds">
            <h5>Your Address</h5>
            <p>${data.customerAddress}</p>
        </div>
    </div>
</div>`
}