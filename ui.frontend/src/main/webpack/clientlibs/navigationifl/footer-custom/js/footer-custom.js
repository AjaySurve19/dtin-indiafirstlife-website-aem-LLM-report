// document.addEventListener('DOMContentLoaded', function () {
//     const rowContents = document.querySelectorAll('.row-content');

//     rowContents.forEach((content) => {
//         content.addEventListener('click', function () {
//             content.classList.toggle('show');
//         });
//     });
// });

var acc = document.getElementsByClassName("acrdn");
var i;

for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function () {
    this.classList.toggle("active");
    var panel = this.nextElementSibling;
    if (panel.style.display === "block") {
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
}

var prolv = document.getElementsByClassName("life-insu");
var i;

for (i = 0; i < prolv.length; i++) {
  prolv[i].addEventListener("click", function () {
    this.classList.toggle("active");
    var Products = this.nextElementSibling;
    if (Products.style.display === "block") {
      Products.style.display = "none";
    } else {
      Products.style.display = "block";
    }
  });
}

// document.addEventListener('DOMContentLoaded', function () {
//     const categories = [
//         {
//             title: 'Terms Insurance',
//             plans: [
//                 'Life Plan Online',
//                 'Guaranteed Protection Plan Online',
//                 'Saral Jeevan Bima Plan',
//                 '1 Crore Term Plan',
//                 '2 Crore Term Plan',
//                 '5 Crore Term Plan',
//                 '75 Crore Term Plan',
//                 '50 Crore Term Plan'
//             ]
//         },
//         // Add more categories as needed
//     ];

//     function createAccordionItem(title, plans) {
//         const accordionItem = document.createElement('li');
//         const accordionTitle = document.createElement('a');
//         accordionTitle.setAttribute('data-analytics', 'footer');
//         accordionTitle.href = '#';
//         accordionTitle.textContent = title;
//         accordionItem.appendChild(accordionTitle);

//         if (plans.length > 0) {
//             const planList = document.createElement('ul');
//             plans.forEach(plan => {
//                 const planItem = document.createElement('li');
//                 const planLink = document.createElement('a');
//                 planLink.setAttribute('data-analytics', 'footer');
//                 planLink.href = '#';
//                 planLink.textContent = plan;
//                 planItem.appendChild(planLink);
//                 planList.appendChild(planItem);
//             });
//             accordionItem.appendChild(planList);
//         }

//         return accordionItem;
//     }

//     function renderCategories() {
//         const termsInsuranceList = document.getElementById('termsInsuranceList');

//         categories.forEach(category => {
//             const accordionItem = createAccordionItem(category.title, category.plans);
//             termsInsuranceList.appendChild(accordionItem);
//         });
//     }

//     renderCategories();
// });
