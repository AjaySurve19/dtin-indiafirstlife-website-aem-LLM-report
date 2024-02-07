

export function renderPolicyDetails(response){
    console.log(response);
    document.querySelector('.unclaimed-amount-policy-container .unclaimed-policy-teaser-heading .cmp-teaser__pretitle').textContent += response.PolicyNumber;
    document.querySelector('.unclaimed-amount-policy .application-number p').textContent = response.ApplicationNumber;
    document.querySelector('.unclaimed-amount-policy .life-assured-name p').textContent = response.LifeInsuredFirstName + " " + response.LifeInsuredLastName;
    document.querySelector('.unclaimed-amount-policy .policy-details-adds p').textContent = response.AddressLine1 + " " + response.AddressLine2 + " " + response.AddressLine3 + " " + response.AddressLine4 + " - " + response.PinCode;
}