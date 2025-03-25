
import { slickcardsinit, viewAllBtn, checkreturns,otherfundsSlick} from "./fundscript";
import { fundsapiquery, fundfactsheetsapi,productsapi,charttokenization} from "./api"

var fundetails = null;
/**Group by function of object on bais of particular key */
export function groupBy(array, key) {
    return array.reduce((result, obj) => {
        // Group by the specified key
        (result[obj[key]] = result[obj[key]] || []).push(obj);

        // Add all objects to the 'all' key
        if ($('[data-dropdown-key=' + key + ']').length > 0) {
            if ($('[data-dropdown-key=' + key + ']').attr("data-all-option") != undefined) {
                let keyName = $('[data-dropdown-key=' + key + ']').attr("data-all-option").trim();
                if (!result[keyName]) {
                    result[keyName] = [];
                }
                result[keyName].push(obj);
            }
        }

        return result;
    }, {});
}

/**Dropdown : Identifies length of dropdown and populates the relational dropdown */
export function renderdropdown(event, dropitem,response) { 
    
    if (response != undefined) {
        response = response;
        fundetails = response;
    } else { 
        response = fundetails;
    }
    if (document.querySelector(".ifl-fund-performance .fund-detail-main").style.display == 'block') { 
        document.querySelector(".ifl-fund-performance .fund-detail-main").style.display = 'none';
    }
    document.querySelector(".ifl-fund-performance .funddetails-cards").innerHTML = '';
    document.querySelector(".ifl-fund-performance .funddetails-cards").innerHTML+='<div class="funds fund-cat pdtb-32-mb-16"><div class="title"><p>Funds</p></div><div class="fund-cards fundslick-mob"></div>'
    if (document.querySelectorAll(".ifl-fund-performance .fundoptiondrp").length > 1) { 
        let selectedtarget = event.target.closest(".input_wrapper-drop").getAttribute("data-dropdown-key");
        if (event.target.closest(".input_wrapper-drop").nextElementSibling != null) {
            let nextelement = event.target.closest(".input_wrapper-drop").nextElementSibling.getAttribute("data-dropdown-key");
            let groupedData = "";
            if (event.target.closest(".input_wrapper-drop").previousElementSibling != null) {
                groupedData = groupBy(response, event.target.closest(".input_wrapper-drop").previousElementSibling.getAttribute("data-dropdown-key"));
                groupedData=groupBy(groupedData[event.target.closest(".input_wrapper-drop").previousElementSibling.querySelector("p").innerText],selectedtarget)
            } else {
                groupedData=groupBy(response, selectedtarget);
            }
            let currentdrop = event.target.closest("a")
            if (currentdrop == null) {
                currentdrop = event.target.querySelector("a").innerHTML;
            } else {
                currentdrop = event.target.innerHTML;
            }
            const nextdrop = groupBy(groupedData[currentdrop], nextelement);
            let selectobj = groupedData[currentdrop];
           
            event.target.closest(".input_wrapper-drop").nextElementSibling.querySelector(".fundoptiondrp .dropdown_wrap .selectedText").innerHTML = event.target.closest(".input_wrapper-drop").nextElementSibling.querySelector(".input_label").innerHTML;
            dropdownhtml(Object.keys(nextdrop), event.target.closest(".input_wrapper-drop").nextElementSibling, nextelement);
            if (selectedtarget == "cust_type") {
                renderfundcat(selectobj);
            } else {
                selectobj=removeDuplicates(selectobj,nextelement);
                for (var i = 0; i < selectobj.length; i++) {
                    renderfundcardshtml(selectobj[i]);
                }
            }
            viewAllBtn();
            checkreturns();
            slickcardsinit();
            document.querySelector(".ifl-fund-performance .funddetails-cards .title p").innerHTML = currentdrop;
            event.target.closest(".input_wrapper-drop").nextElementSibling.querySelector(".dropdown_wrap .dropdown-content").addEventListener("click", function (event) {
                renderdropdown(event, dropitem,response);
            });
        } else { 
            let currentdrop = "";
            let firstselected = event.target.closest(".input_wrapper-drop").previousElementSibling.querySelector(".selectedText").innerHTML;
            let selcteddata;
            if (firstselected != event.target.closest(".input_wrapper-drop").previousElementSibling.querySelector(".input_label").innerHTML) {
                const groupedData = groupBy(response, event.target.closest(".input_wrapper-drop").previousElementSibling.getAttribute("data-dropdown-key"));
                selcteddata = groupBy(groupedData[firstselected], selectedtarget);
                currentdrop = event.target.closest("a");
                selcteddata = selcteddata;
                if (currentdrop == null) {
                    currentdrop = event.target.querySelector("a").innerHTML
                    selcteddata = selcteddata[event.target.querySelector("a").innerHTML];
                } else {
                    currentdrop = event.target.innerHTML;
                    selcteddata = selcteddata[event.target.innerHTML];
                }
            } else { 
                
                currentdrop = event.target.closest("a")
                if (currentdrop == null) {
                    currentdrop = event.target.querySelector("a").innerHTML
                } else {
                    currentdrop = event.target.innerHTML;
                }
                selcteddata = groupBy(response, selectedtarget);
                selcteddata=selcteddata[currentdrop];
            }
           
            // for (var i = 0; i < selcteddata.length;i++) { 
            //     renderfundcardshtml(selcteddata[0]);
            // }
            renderfundcardshtml(selcteddata[0]);
            viewAllBtn();
            checkreturns();
            slickcardsinit();
            //productslick()
            document.querySelector(".ifl-fund-performance .funddetails-cards .title p").innerHTML = currentdrop;
        }
    }
}

/**Dropdown Html */
function dropdownhtml(params, drop, key) {
    drop.querySelector(".dropdown_wrap .dropdown-content").innerHTML = '';
    params.forEach((currentValue, index) => {
        if (currentValue.includes('All')) {
            let dropitems = '<li><a data-droptype=' + key + ' data-productname="' + currentValue + '" data-all-option="'+currentValue+'">' + currentValue + '</a></li>';
            drop.querySelector(".dropdown_wrap .dropdown-content").innerHTML += dropitems;
        }
    });
    params.forEach((currentValue, index) => {
        if (!currentValue.includes('All')) {
            let dropitems = '<li><a data-droptype=' + key + ' data-productname="' + currentValue + '">' + currentValue + '</a></li>';
            drop.querySelector(".dropdown_wrap .dropdown-content").innerHTML += dropitems;
        }
    });
}

/**Render the Cards of basis of the selected dropdown */
function renderfundcardshtml(response,drop,key) { 
    
    let innerHTML = '';
    innerHTML +='<div class="cards" data-fundType="'+fundetails.fundcategorization+'" data-productname="'+response.productuin+'" data-fundcode="'+response.fundcode+'" data-fundname="'+response.fundname+'" data-asset="'+response.assetallocation+'" data-sfin="'+response.sfinnumber+'"">'
    innerHTML +='<div class="cards-wrap">'
    innerHTML +='<div class="card-title">'
    innerHTML +='<p data-sly-test="'+response.fundname+'">'+response.fundname+'</p>'
    innerHTML +='<span data-sly-test="'+response.sfinnumber+'">(SFIN:'+response.sfinnumber+')</span>'
    innerHTML +='</div>'
    innerHTML += '<div class="risklevel">'
    if (response.riskcategory == "High Risk") {
        innerHTML += '<p class="high-risk risk-factor">' + response.riskcategory + '</p>'
    } else if (response.riskcategory == "Medium Risk") { 
        innerHTML += '<p class="medium-risk risk-factor">' + response.riskcategory + '</p>'
    } else if (response.riskcategory == "Low Risk") { 
        innerHTML += '<p class="v-low risk-factor">' + response.riskcategory + '</p>'
    } else if (response.riskcategory == "Very High Risk") { 
        innerHTML += '<p class="very-high risk-factor">' + response.riskcategory + '</p>'
    }else { 
        innerHTML += '<p class="high-risk risk-factor">' + response.riskcategory + '</p>'
    }
    
    if (response.highperforming != null) { 
        innerHTML +='<span class="perform-level" data-sly-test="'+response.highperforming+'">'+response.highperforming+'</span>'
    }
    innerHTML +='</div>'
    innerHTML +='<div class="fund-data">'
    innerHTML +='<div class="limit-data active">'
    innerHTML +='<ul>'
    innerHTML +='<li data-sly-test="'+response.inceptiondate+'"><p>Inception Date</p><span>'+response.inceptiondate+'</span></li>'
    // innerHTML += '<li><p>As of Date</p><span>'
    // innerHTML +=response.asOfDate==null?"NA":response.asOfDate
    // innerHTML +='</span></li>'
    innerHTML += '<li data-sly-test="' + response.fundnav + '"><p>NAV'
    if (response.asOfDate != null) { 
        innerHTML += '('+response.asOfDate+')'
    }
    innerHTML += '</p > <span>'
    innerHTML += response.fundnav==null?"NA":response.fundnav
    innerHTML +='</span></li>'
    innerHTML +='<li data-sly-test="'+response.fundsize+'"><p>Fund Size</p><span>'+response.fundsize+'</span></li>'
    innerHTML +='<li data-sly-test="'+response.fundmanager+'"><p>Fund Manager</p><span>'+response.fundmanager+'</span></li>'
    if (response.numberOfYearsRetur != '') {
        innerHTML += '<li><div><p>'
        innerHTML += response.numberOfYearsRetur == null ? "" : response.numberOfYearsRetur
        innerHTML += '</p><span>'
        innerHTML += response.returnsPercentage == null ? "" : response.returnsPercentage+' %'
        innerHTML += '</span></div></li>'
    }
    innerHTML +='</ul>'
    innerHTML +='</div>'
    innerHTML +='<div class="detailed-data"><div class="main-title"><h2>Returns</h2></div>'
    innerHTML +='<table style="width: 100%;">'
    innerHTML +='<tbody>'
    innerHTML += '<tr><th>Period</th><th>' + response.fundname + ' <span>(Returns in %)</span></th></tr>'
    if (response.irrOneMonth != '' && response.irrOneMonth != '0') {
        innerHTML += '<tr><td><p>1 Month</p></td><td class="green">'+response.irrOneMonth+'</td></tr>'
    }
    if (response.irrThreeMonths != '' && response.irrThreeMonths != '0') {
        innerHTML += '<tr><td><p>3 Months</p></td><td class="green">'+response.irrThreeMonths+'</td></tr>'
    }
    if (response.irrSixMonths != '' && response.irrSixMonths != '0') {
        innerHTML += '<tr><td><p>6 Months</p></td><td class="green">'+response.irrSixMonths+'</td></tr>'
    }
    if (response.irrOneYears != '' && response.irrOneYears != '0') {
        innerHTML += '<tr><td><p>1 Year</p></td><td class="green">'+response.irrOneYears+'</td></tr>'
    }
    if (response.irrTwoYears != '' && response.irrTwoYears != '0') {
        innerHTML += '<tr><td><p>2 Years</p></td><td class="green">'+response.irrTwoYears+'</td></tr>'
    }
    if (response.irrFiveYears != '' && response.irrFiveYears != '0') {
        innerHTML += '<tr><td><p>5 Years</p></td><td class="green">'+response.irrFiveYears+'</td></tr>'
    }
    if (response.irrSevenYears != '' && response.irrSevenYears != '0') {
        innerHTML += '<tr><td><p>7 Years</p></td><td class="green">'+response.irrSevenYears+'</td></tr>'
    }
    if (response.irrTenYears != '' && response.irrTenYears != '0') {
        innerHTML += '<tr><td><p>10 Years</p></td><td class="green">'+response.irrTenYears+'</td></tr>'
    }
    if (response.irrInception != '' && response.irrInception != '0') {
        innerHTML += '<tr><td><p>Since Inception</p></td><td class="green">'+response.irrInception+'</td></tr>'
    }
    innerHTML +='</tbody>'
    innerHTML +='</table>'
    innerHTML +='</div>'
    innerHTML +='</div>'
    innerHTML += '<div class="view-morebtn"> <button class="view-btn">View More</button>'
    if (document.querySelector(".funds .ifl-fund-performance").getAttribute("data-checkflag") == true) {
        innerHTML += '    <button class="return-btn" > Check Returns</button>'
    }
    innerHTML += ' </div> '
    innerHTML +='</div>'
    innerHTML += '</div>'
    
    document.querySelector(".ifl-fund-performance .funddetails-cards .fund-cards").innerHTML += innerHTML;

}

/**Individual Fund Details Cards Checks the product and fund selected and fetch data */
export function individualfundDetails(carddetails,response) {
    document.querySelector(".ifl-fund-performance .individualcard .otherfunds .fund-cards").innerHTML = '';
    document.querySelector(".ifl-fund-performance .individualcard .factsheet-card-wrap").innerHTML = '';
    let selecteddropdown;
    if (carddetails.target.closest(".cards") != null) {
        let selectcardobj = {
            "productname": carddetails.target.closest(".cards").getAttribute("data-productname"),
            "fundname": carddetails.target.closest(".cards").getAttribute("data-fundname")
        }
        if (response != null) {
            fundetails = response;
        }
        if (fundetails != null) {
            selecteddropdown = fundetails;
            var selectedfund = null;
            document.querySelector(".ifl-fund-performance .fund-detail-main .individualcard .orangecard").innerHTML = '';
            selecteddropdown.forEach(function (obj) {
                if (hasSpecificValues(obj, selectcardobj.productname, selectcardobj.fundname)) {
                    selectedfund = obj.fundname;
                    individualfundDetailshtml(obj)
                }
            });
            fundfactsheetsapi((selectcardobj.fundname).replaceAll(" ", "-"));
            productsapi(selectcardobj.fundname);
            otherrelatedfunds(selecteddropdown, selectcardobj.productname, selectcardobj.fundname, selectedfund);
            charttokenization(document.querySelector(".chart-table .filters li.active").getAttribute("data-tabkey"));
        } else {
            fundsapiquery(carddetails);
        }
    }
}

/**Individual Fund Details Cards HTML */
function individualfundDetailshtml(obj) { 
    var organecard = '';
    organecard+='<div class="card-title"><p data-fundetails="fundname" data-fundname="'+obj.fundname+'" data-fundcode="'+obj.fundcode+'" data-fundType="'+obj.fundcategorization+'">'+obj.fundname+'</p></div>'
    organecard+='<ul class="fund-detail-data">'
    organecard+='<li><p>Fund Name</p><span data-fundetails="fundname">'+obj.fundname+'</span></li>'
    organecard += '<li><p>NAV</p><span data-fundetails="fundnav">'
    organecard +=obj.fundnav==null ?"NA":obj.fundnav
    organecard +='</span></li>'
    organecard += '<li><p>As of Date</p><span data-fundetails="fundname">'
    organecard +=obj.asOfDate==null ?"NA":obj.asOfDate
    organecard +='</span></li>'
    organecard+='<li><p>SFIN number</p><span data-fundetails="sfinnumber">'+obj.sfinnumber+'</span></li>'
    organecard+='<li><p>Risk Category</p><span data-fundetails="riskcategory">'+obj.riskcategory+'</span></li>'
    organecard+='<li><p>Fund Manager</p><span data-fundetails="fundmanager">'+obj.fundmanager+'</span></li>'
    organecard+='<li><p>Asset Allocation</p><span data-fundetails="assetallocation">'+obj.assetallocation+'</span></li>'
    organecard+='<li><p>Fund Size</p><span data-fundetails="fundsize">'+obj.fundsize+'</span></li>'
    organecard+='</ul>'
    document.querySelector(".ifl-fund-performance .fund-detail-main .individualcard .orangecard").innerHTML += organecard;
    var fundcard = ''
    fundcard+='<ul class="factsheet-card">'
    fundcard+='<li> <p>Fund Name</p><span>'+obj.fundname+'</span> </li> '
    fundcard+='<li> <p>NAV</p><span>'+obj.fundnav+'</span> </li> '
    fundcard+='<li> <p>As of Date</p><span>'+obj.asOfDate+'</span> </li>'
    fundcard+='<li> <p>SFIN number</p><span>'+obj.sfinnumber+'</span> </li> '
    fundcard+='<li><a href="#" data-fundpdf="">Download</a></li> '
    fundcard+='</ul>'
    document.querySelector(".ifl-fund-performance .individualcard .factsheet-card-wrap").innerHTML = fundcard;
}
/**Get an objetc that matches specific  productuin and fundName*/
function hasSpecificValues(obj, productName, fundName) {
    return obj.productuin === productName && obj.fundname === fundName;
}

/**Other Related Funds */
function otherrelatedfunds(fundsobj,productname,fundname,currentfund) { 
    
    if ($(".ifl-fund-performance .individualcard .otherfunds .fundslick").hasClass('slick-initialized')) { 
        $(".ifl-fund-performance .individualcard .otherfunds .fundslick").slick("unslick");
    }
   
    document.querySelector(".ifl-fund-performance .individualcard .otherfunds .fund-cards").innerHTML = '';
    let otherfunds=groupBy(fundsobj,'fundcategorization')
    otherfunds = groupBy(otherfunds[document.querySelector(".ifl-fund-performance .fund-detail-main .individualcard .orangecard p").getAttribute("data-fundType")],'fundname');
    let otherfundsobj = [];
    for (const key in otherfunds) {
        if (Object.prototype.hasOwnProperty.call(otherfunds, key)) {
            if (otherfunds[key][0].fundname!=fundname) {
                otherfundsobj.push(otherfunds[key][0]);
            }
        }
      }
    // if (otherfunds[document.querySelector(".ifl-fund-performance .fund-detail-main .individualcard .orangecard p").getAttribute("data-fundType")].length > 0 && otherfunds[document.querySelector(".ifl-fund-performance .fund-detail-main .individualcard .orangecard p").getAttribute("data-fundType")]!=null) { 
    //     otherfunds[document.querySelector(".ifl-fund-performance .fund-detail-main .individualcard .orangecard p").getAttribute("data-fundType")].forEach(function (obj) {
    //         if (obj.productuin != productname && obj.fundName != fundname) {
    //             otherfundsobj.push(obj);
    //         }
            
    //     });
        
    // }
    if (otherfundsobj.length > 0) {
        otherfundsobj.forEach(function (obj) { otherrelatedfundshtml(obj); })
        document.querySelector(".ifl-fund-performance .individualcard .otherfunds .title p").innerHTML = "Other " + document.querySelector(".ifl-fund-performance .fund-detail-main .individualcard .orangecard p").getAttribute("data-fundType") + " Funds";
    } else { 
        var allothers = groupBy(fundsobj,'fundcategorization');
        allothers[document.querySelector(".ifl-fund-performance .fund-detail-main .individualcard .orangecard p").getAttribute("data-fundType")].forEach(function (obj) {
            if (obj.productuin != productname && obj.fundName != fundname) {
                otherrelatedfundshtml(obj);
            }            
        });
        if (allothers[document.querySelector(".ifl-fund-performance .fund-detail-main .individualcard .orangecard p").getAttribute("data-fundType")].length > 3) { 
            slickcardsinit();
        }
        
    }
    if (otherfundsobj.length >= 3) { 
        slickcardsinit();
    }
   
    viewAllBtn();
    checkreturns();
    //productslick();
    if (window.matchMedia("(max-width: 767px)").matches) { 
        if (document.querySelectorAll(".ifl-fund-performance .individualcard .otherfunds .fund-cards .cards").length == 1 ) {
            document.querySelector(".ifl-fund-performance .individualcard .otherfunds .fund-cards").classList.remove("fundslick")
        }else{
            otherfundsSlick();
        }
       
    } else {
        if (document.querySelectorAll(".ifl-fund-performance .individualcard .otherfunds .fund-cards .cards").length <= 3) {
            document.querySelector(".ifl-fund-performance .individualcard .otherfunds .fund-cards").classList.remove("fundslick")
        }else{
            otherfundsSlick();
        }
    }   
}

function otherrelatedfundshtml(response) { 
    let otherinnerHTML = '';
    otherinnerHTML +='<div class="cards" data-productname="'+response.productuin+'" data-fundcode="'+response.fundcode+'" data-fundname="'+response.fundname+'" data-asset="'+response.assetallocation+'" data-sfin="'+response.sfinnumber+'"">'
    otherinnerHTML +='<div class="cards-wrap">'
    otherinnerHTML +='<div class="card-title">'
    otherinnerHTML +='<p data-sly-test="'+response.fundname+'">'+response.fundname+'</p>'
    otherinnerHTML +='<span data-sly-test="'+response.sfinnumber+'">(SFIN:'+response.sfinnumber+')</span>'
    otherinnerHTML +='</div>'
    otherinnerHTML +='<div class="risklevel">'
    if (response.riskcategory == "High Risk") {
        otherinnerHTML += '<p class="high-risk risk-factor">' + response.riskcategory + '</p>'
    } else if (response.riskcategory == "Medium Risk") { 
        otherinnerHTML += '<p class="medium-risk risk-factor">' + response.riskcategory + '</p>'
    } else if (response.riskcategory == "Low Risk") { 
        otherinnerHTML += '<p class="v-low risk-factor">' + response.riskcategory + '</p>'
    } else if (response.riskcategory == "Very High Risk") { 
        otherinnerHTML += '<p class="very-high risk-factor">' + response.riskcategory + '</p>'
    }else { 
        otherinnerHTML += '<p class="high-risk risk-factor">' + response.riskcategory + '</p>'
    }
    if (response.highperforming != null) {
        otherinnerHTML +='<span class="perform-level" data-sly-test="'+response.highperforming+'">'+response.highperforming+'</span>'
    }
    otherinnerHTML +='</div>'
    otherinnerHTML +='<div class="fund-data">'
    otherinnerHTML +='<div class="limit-data active">'
    otherinnerHTML +='<ul>'
    otherinnerHTML +='<li data-sly-test="'+response.inceptiondate+'"><p>Inception Date</p><span>'+response.inceptiondate+'</span></li>'
    // otherinnerHTML += '<li><p>As of Date</p><span>'
    // otherinnerHTML +=  response.asOfDate==null ?"NA":response.asOfDate 
    // otherinnerHTML += '</span></li>'
    otherinnerHTML += '<li data-sly-test="' + response.fundnav + '"><p>NAV'
    if (response.asOfDate != null) { 
        otherinnerHTML += '('+response.asOfDate+')'
    }
    otherinnerHTML+='</p > <span>'
    otherinnerHTML += response.fundnav==null ?"NA":response.fundnav 
    otherinnerHTML +='</span></li>'
    otherinnerHTML +='<li data-sly-test="'+response.fundsize+'"><p>Fund Size</p><span>'+response.fundsize+'</span></li>'
    otherinnerHTML +='<li data-sly-test="'+response.fundmanager+'"><p>Fund Manager</p><span>'+response.fundmanager+'</span></li>'
    if (response.numberOfYearsRetur !=null) {
        otherinnerHTML += '<li><div><p>' + response.numberOfYearsRetur + '</p><span>'
        otherinnerHTML += response.returnsPercentage == null ? "NA" : response.returnsPercentage+' %'
        otherinnerHTML += '</span></div></li>'
    }
    otherinnerHTML +='</ul>'
    otherinnerHTML +='</div>'
    otherinnerHTML +='<div class="detailed-data"><div class="main-title"><h2>Returns</h2></div>'
    otherinnerHTML +='<table style="width: 100%;">'
    otherinnerHTML +='<tbody>'
    otherinnerHTML += '<tr><th>Period</th><th>' + response.fundname + ' <span>(Returns in %)</span></th></tr>'
    if (response.irrOneMonth != '' && response.irrOneMonth != '0') {
        otherinnerHTML += '<tr><td><p>1 Month</p></td><td class="green">'+response.irrOneMonth+'</td></tr>'
    }
    if (response.irrThreeMonths != '' && response.irrThreeMonths != '0') {
        otherinnerHTML += '<tr><td><p>3 Months</p></td><td class="green">'+response.irrThreeMonths+'</td></tr>'
    }
    if (response.irrSixMonths != '' && response.irrSixMonths != '0') {
        otherinnerHTML += '<tr><td><p>6 Months</p></td><td class="green">'+response.irrSixMonths+'</td></tr>'
    }
    if (response.irrOneYears != '' && response.irrOneYears != '0') {
        otherinnerHTML += '<tr><td><p>1 Year</p></td><td class="green">'+response.irrOneYears+'</td></tr>'
    }
    if (response.irrTwoYears != '' && response.irrTwoYears != '0') {
        otherinnerHTML += '<tr><td><p>2 Years</p></td><td class="green">'+response.irrTwoYears+'</td></tr>'
    }
    if (response.irrFiveYears != '' && response.irrFiveYears != '0') {
        otherinnerHTML += '<tr><td><p>5 Years</p></td><td class="green">'+response.irrFiveYears+'</td></tr>'
    }
    if (response.irrSevenYears != '' && response.irrSevenYears != '0') {
        otherinnerHTML += '<tr><td><p>7 Years</p></td><td class="green">'+response.irrSevenYears+'</td></tr>'
    }
    if (response.irrTenYears != '' && response.irrTenYears != '0') {
        otherinnerHTML += '<tr><td><p>10 Years</p></td><td class="green">'+response.irrTenYears+'</td></tr>'
    }
    if (response.irrInception != '' && response.irrInception != '0') {
        otherinnerHTML += '<tr><td><p>Since Inception</p></td><td class="green">'+response.irrInception+'</td></tr>'
    }
    otherinnerHTML +='</tbody>'
    otherinnerHTML +='</table>'
    otherinnerHTML +='</div>'
    otherinnerHTML +='</div>'
    otherinnerHTML += '<div class="view-morebtn"> <button class="view-btn">View More</button>'
    if (document.querySelector(".funds .ifl-fund-performance").getAttribute("data-checkflag") == true) {
        otherinnerHTML += '<button class="return-btn" > Check Returns</button> '
    }
    otherinnerHTML += '</div > '
    otherinnerHTML +='</div>'
    otherinnerHTML += '</div>'
    
    document.querySelector(".ifl-fund-performance .individualcard .otherfunds .fund-cards").innerHTML += otherinnerHTML;
}

function renderfundcat(resp) {

    let catresp = resp;
    catresp = groupBy(resp,'fundcategorization')
    let cat = Object.keys(catresp)

    for (let j = 0; j < cat.length; j++) {
        if (cat[j] != '') {
            let innerHTML = '';
            innerHTML += '<div class="funds fund-cat pdtb-32-mb-16" data-fund-div="' + cat[j] + '">'
            innerHTML += ' <div class="title">'
            innerHTML += '    <p>' + cat[j] + ' Funds</p>'
            innerHTML += '</div>'
            let funds = removeDuplicates(catresp[cat[j]], 'fundname');
            if (funds.length > 3) {
                innerHTML += '<div class="fund-cards fundslick">'
            } else { 
                innerHTML += '<div class="fund-cards">'
            }
            for (let k = 0; k < funds.length; k++) {
                let response =funds[k];
                innerHTML += '<div class="cards" data-fundType="' + response.fundcategorization + '" data-productname="' + response.productuin + '" data-fundcode="' + response.fundcode + '" data-fundname="' + response.fundname + '" data-asset="' + response.assetallocation + '" data-sfin="' + response.sfinnumber + '"">'
                innerHTML += '<div class="cards-wrap">'
                innerHTML += '<div class="card-title">'
                innerHTML += '<p data-sly-test="' + response.fundname + '">' + response.fundname + '</p>'
                innerHTML += '<span data-sly-test="' + response.sfinnumber + '">(SFIN:' + response.sfinnumber + ')</span>'
                innerHTML += '</div>'
                innerHTML += '<div class="risklevel">'
                if (response.riskcategory == "High Risk") {
                    innerHTML += '<p class="high-risk risk-factor">' + response.riskcategory + '</p>'
                } else if (response.riskcategory == "Medium Risk") {
                    innerHTML += '<p class="medium-risk risk-factor">' + response.riskcategory + '</p>'
                } else if (response.riskcategory == "Low Risk") {
                    innerHTML += '<p class="v-low risk-factor">' + response.riskcategory + '</p>'
                } else if (response.riskcategory == "Very High Risk") {
                    innerHTML += '<p class="very-high risk-factor">' + response.riskcategory + '</p>'
                } else {
                    innerHTML += '<p class="high-risk risk-factor">' + response.riskcategory + '</p>'
                }
        
                if (response.highperforming != null) {
                    innerHTML += '<span class="perform-level" data-sly-test="' + response.highperforming + '">' + response.highperforming + '</span>'
                }
                innerHTML += '</div>'
                innerHTML += '<div class="fund-data">'
                innerHTML += '<div class="limit-data active">'
                innerHTML += '<ul>'
                innerHTML += '<li data-sly-test="' + response.inceptiondate + '"><p>Inception Date</p><span>' + response.inceptiondate + '</span></li>'
                innerHTML += '<li data-sly-test="' + response.fundnav + '"><p>NAV'
                if (response.asOfDate != null) {
                    innerHTML += '(' + response.asOfDate + ')'
                }
                innerHTML += '</p > <span>'
                innerHTML += response.fundnav == null ? "NA" : response.fundnav
                innerHTML += '</span></li>'
                innerHTML += '<li data-sly-test="' + response.fundsize + '"><p>Fund Size</p><span>' + response.fundsize + '</span></li>'
                innerHTML += '<li data-sly-test="' + response.fundmanager + '"><p>Fund Manager</p><span>' + response.fundmanager + '</span></li>'
                if (response.numberOfYearsRetur != '') {
                    innerHTML += '<li><div><p>'
                    innerHTML += response.numberOfYearsRetur == null ? "" : response.numberOfYearsRetur
                    innerHTML += '</p><span>'
                    innerHTML += response.returnsPercentage == null ? "" : response.returnsPercentage+' %'
                    innerHTML += '</span></div></li>'
                }
                innerHTML += '</ul>'
                innerHTML +='</ul>'
                innerHTML +='</div>'
                innerHTML +='<div class="detailed-data"><div class="main-title"><h2>Returns</h2></div>'
                innerHTML +='<table style="width: 100%;">'
                innerHTML +='<tbody>'
                innerHTML += '<tr><th>Period</th><th>' + response.fundname + ' <span>(Returns in %)</span></th></tr>'
                if (response.irrOneMonth != '' && response.irrOneMonth != '0') {
                    innerHTML += '<tr><td><p>1 Month</p></td><td class="green">'+response.irrOneMonth+'</td></tr>'
                }
                if (response.irrThreeMonths != '' && response.irrThreeMonths != '0') {
                    innerHTML += '<tr><td><p>3 Months</p></td><td class="green">'+response.irrThreeMonths+'</td></tr>'
                }
                if (response.irrSixMonths != '' && response.irrSixMonths != '0') {
                    innerHTML += '<tr><td><p>6 Months</p></td><td class="green">'+response.irrSixMonths+'</td></tr>'
                }
                if (response.irrOneYears != '' && response.irrOneYears != '0') {
                    innerHTML += '<tr><td><p>1 Year</p></td><td class="green">'+response.irrOneYears+'</td></tr>'
                }
                if (response.irrTwoYears != '' && response.irrTwoYears != '0') {
                    innerHTML += '<tr><td><p>2 Years</p></td><td class="green">'+response.irrTwoYears+'</td></tr>'
                }
                if (response.irrFiveYears != '' && response.irrFiveYears != '0') {
                    innerHTML += '<tr><td><p>5 Years</p></td><td class="green">'+response.irrFiveYears+'</td></tr>'
                }
                if (response.irrSevenYears != '' && response.irrSevenYears != '0') {
                    innerHTML += '<tr><td><p>7 Years</p></td><td class="green">'+response.irrSevenYears+'</td></tr>'
                }
                if (response.irrTenYears != '' && response.irrTenYears != '0') {
                    innerHTML += '<tr><td><p>10 Years</p></td><td class="green">'+response.irrTenYears+'</td></tr>'
                }
                if (response.irrInception != '' && response.irrInception != '0') {
                    innerHTML += '<tr><td><p>Since Inception</p></td><td class="green">'+response.irrInception+'</td></tr>'
                }
                innerHTML +='</tbody>'
                innerHTML +='</table>'
                innerHTML +='</div>'
                innerHTML +='</div>'
                innerHTML += '<div class="view-morebtn"> <button class="view-btn">View More</button>'
                if (document.querySelector(".funds .ifl-fund-performance").getAttribute("data-checkflag") == true) {
                    innerHTML += '    <button class="return-btn"> Check Returns</button> '
                }
                innerHTML += '</div>'
                innerHTML += '</div>'
                innerHTML += '</div>'
            }
            innerHTML += '</div>'
            innerHTML += '</div>'
            document.querySelector(".ifl-fund-performance .funddetails-cards").innerHTML += innerHTML;
        }
    }
    //slickcardsinit();
}

function removeDuplicates(arr, key) {
    return arr.reduce((acc, current) => {
        const x = acc.find(item => item[key] === current[key]);
        if (!x) {
            return acc.concat([current]);
        } else {
            return acc;
        }
    }, []);
}