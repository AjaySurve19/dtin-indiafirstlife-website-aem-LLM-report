document.addEventListener('DOMContentLoaded', function () {

    const amountin = document.querySelector('#incomeip[data-validation="onlynumeric"]');

    if (amountin) {
      amountin.addEventListener('input', function (event) {
        formatAndValidateAmountInput(event.currentTarget);
      });
    }

});

function formatAndValidateAmountInput(input) {
    // Remove all non-numeric characters
    let value = input.value.replace(/[^\d]/g, '');

    // Remove leading zeros
    value = value.replace(/^0+/, '');

    // Convert the value to a number and format it with INR commas
    value = Number(value).toLocaleString('en-IN');
    if (value == '0') {
        value = '';
    }
    // Update the input value
    input.value = value;
}