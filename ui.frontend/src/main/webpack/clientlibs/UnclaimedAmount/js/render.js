
export function renderPolicyDetails(response){
    document.querySelector('.unclaimed-amount-policy-container .unclaimed-policy-teaser-heading .cmp-teaser__pretitle').textContent = 'Unclaimed Amount for Policy Number: ' + response.policyNumber;
    document.querySelector('.unclaimed-amount-policy .application-number p').textContent = response.applicationNo;
    document.querySelector('.unclaimed-amount-policy .life-assured-name p').textContent = response.customerName;
    document.querySelector('.unclaimed-amount-policy .policy-details-adds p').textContent = response.customerAddress;
    document.querySelector('.unclaimed-amount-policy .unclaimed-amunt-policy .policy-text').textContent = 'Rs. ' + response.amount;
}