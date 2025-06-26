import { giftCityToken } from "../../../trackapplication/trackyourlife/js/gift-city-api";
import { giftCityPolicyDetailsApi } from "./api";

function clickEvtTabs(){
    $(".policy-details-tabs .policy-tab .policy-tab__items").on("click", function (event) {
        $(`.policy-tab__container-wrapper .policy-tab__container`).css("display", "none");
        $(".policy-details-tabs .policy-tab .policy-tab__items").removeClass("active");
        $(event.currentTarget).addClass("active");
        $(`.policy-tab__container-wrapper .policy-tab__container[data-tab-container="${event.currentTarget.dataset.tabItem}"]`).css("display", "block");
    });
}
function clickAccordianEvent(mainContainer){
    $(mainContainer).find(".my-policies-details-accordian-title").on("click", function (event) {
        /* $(".my-policy-container .my-policies-details-accordian-title").removeClass("active");
        $(".my-policy-container .my-policies-details-accordian-data").addClass("dsp-none"); */
        $(event.currentTarget).toggleClass("active");
        $(event.currentTarget).next().toggleClass("dsp-none");
    });
}

function getTotalFundsValue(fundDetails,keyName) {
    return fundDetails.reduce((total, fund) => total + fund[keyName], 0);
}

document.addEventListener("DOMContentLoaded", function () {
    if (sessionStorage.getItem("giftCityPolicyLocatorData")) {
        giftCityToken().then(function (access_token) {
            if (document.querySelector('.iflloader-section') != "") {
                document.querySelector('.iflloader-section').style.display = "none";
            }
            $("#policydetails").css("display", "flex");
            let policyLocatorData = JSON.parse(sessionStorage.getItem("giftCityPolicyLocatorData"));
            renderPolicyTabs(policyLocatorData);
            policyLocatorData.TranxResponse["Policy Details"].forEach(function (userData,index) {
                let email = userData.EMAIL;
                let policyNo = userData.POLICYNUMBER;
                setTimeout(function () {
                    giftCityPolicyDetailsApi(access_token, email, policyNo).then(function (resp) {
                        console.log(resp);
                        renderPolicyDetailsHtml(resp,index);
                        $(".greetings-section #greetings-name").text(resp.TranxResponse['Proposer'][0]['Policy Holder Name']);
                    });
                }, 2000*index);
            });
        });
    }
    else {
        console.log("No data found");
    }
});

function renderPolicyTabs(data) {
    var tabLink = document.querySelector('.policy-tab');
    var container = document.querySelector('.policy-tab__container-wrapper');

    // Clear existing content
    tabLink.innerHTML = '';
    container.innerHTML = '';

    // Loop and create tab items
    data.TranxResponse["Policy Details"].forEach(function (policy, index) {
        var tab = document.createElement('a');
        tab.classList.add('policy-tab__items');
        if (index === 0) tab.classList.add('active'); // Make first one active
        tab.dataset.tabItem = index + 1;
        tab.textContent = policy.POLICYNUMBER.trim();
        tabLink.appendChild(tab);
    });

    data.TranxResponse["Policy Details"].forEach(function (policy, index) {
        var tab = document.createElement('div');
        tab.classList.add('policy-tab__container');
        if (index !== 0) tab.style.display = 'none'; // Make first one active
        tab.dataset.tabContainer = index + 1;
        var policyCont = document.createElement('div');
        policyCont.classList.add('my-policy-container');
        tab.append(policyCont);
        var policyCont2 = document.createElement('div');
        policyCont2.classList.add('ifl-cp-after-login-container');
        policyCont2.classList.add('my-policy-fff-bg');
        policyCont.append(policyCont2);
        container.appendChild(tab);
    });
    
    clickEvtTabs();
}

function renderPolicyDetailsHtml(jsonres,index) {

    /* policyInfo Html */
    var policyInfo = jsonres?.TranxResponse["Policy Information"][0];
    var mainContainer = document.querySelector(`[data-tab-container="${index+1}"] .my-policy-container .ifl-cp-after-login-container`);
    var policyDetailshtml ;

    var mainHeading = 
    `<div class="heading-filter-wrapper dsp-flex">
        <p class="policy-heading">Policy Summary</p>
    </div>`;

    mainContainer.innerHTML += mainHeading;

    var policyWrapperContainer = document.createElement('div');
    policyWrapperContainer.classList.add('my-policies-wrapper-container');
    policyWrapperContainer.classList.add('check-dbl-btn');
    var showBorderWrapper = document.createElement('div');
    showBorderWrapper.classList.add('my-policies-wrapper');
    showBorderWrapper.classList.add('ulip');
    showBorderWrapper.classList.add('in');
    showBorderWrapper.classList.add('force');
    showBorderWrapper.classList.add('iden_20502248');
    showBorderWrapper.classList.add('show-border');
    var commonMyPolicySection = document.createElement('div');
    commonMyPolicySection.classList.add('common-my-policies-section');
    commonMyPolicySection.id = "all-policies";
    var detailsStatusSection = document.createElement('div');
    detailsStatusSection.classList.add('my-policies-details-status-section');

    var activeTag = `<div class="right-content-active-status-section dsp-block">
        <div class="right-content-active-status center">
            <div class="active-img-content">
                <img class="img-wh img-contain"
                    src="/content/dam/ifliwebsite/icons/active-icon.svg"
                    alt="active-icon">
            </div>
            <p class="active-content-title">Active</p>
        </div>
    </div>`;
    commonMyPolicySection.innerHTML += activeTag;
    
    var policyStatusTitle = 
    `<div class="policies-title-status-content">
        <p class="left-content-title">${policyInfo['Plan Name']}</p>
    </div>`;

    detailsStatusSection.innerHTML += policyStatusTitle;

    /* NEED to add data from api */
    var policyStatusDetails = 
    `<div class="my-policies-details-section">
        <div class="policies-details-first-section dsp-flex w-100 wrap">
            <div class="policies-details-content" style="display: block;">
                <p class="policies-details-title">Policy Number</p>
                <p class="policies-details-para">${policyInfo['Policy Number'] ? policyInfo['Policy Number'] : 'NA'}</p>
            </div>
            <div class="policies-details-content" style="display: block;">
                <p class="policies-details-title">Sum Assured</p>
                <p class="policies-details-para"> $${policyInfo['Sum Assured'] ? Math.round(policyInfo['Sum Assured']) : 'NA'}</p>
            </div>
            <div class="policies-details-content " style="display: block;">
                <label class="policies-details-title">Next Due Premium Amount
                </label>
                <p class="policies-details-para">$${policyInfo['Next Due Premium'] ? policyInfo['Next Due Premium'] : 'NA'}</p>
            </div>
            <div class="policies-details-content " style="display: block;">
                <label class="policies-details-title">Next Premium Payment Date
                </label>
                <p class="policies-details-para">${policyInfo['Next Premium Payment Date'] ? policyInfo['Next Premium Payment Date'] : 'NA'}</p>
            </div>
            <div class="policies-details-content " style="display: block;">
                <label class="policies-details-title">Total Premium Amount
                </label>
                <p class="policies-details-para"> $${policyInfo['Premium Amount'] ? policyInfo['Premium Amount'] : 'NA'}</p>
            </div>
            <div class="policies-details-content" style="display: block;">
                <p class="policies-details-title">Due Date</p>
                <p class="policies-details-para">${policyInfo['Due Date'] ? policyInfo['Due Date'] : 'NA'}</p>
            </div>
            <div class="policies-details-content" style="display: block;">
                <p class="policies-details-title">Payment Frequency</p>
                <p class="policies-details-para">${policyInfo['Payment Frequency']}</p>
            </div>
            <div class="policies-details-content" style="display: block;">
                <p class="policies-details-title">Premium Term</p>
                <p class="policies-details-para">${policyInfo['Premium Term']} Years</p>
            </div>
            <div class="policies-details-content" style="display: block;">
                <p class="policies-details-title">Policy Term</p>
                <p class="policies-details-para">${policyInfo['Policy Term']} Years</p>
            </div>
            <div class="policies-details-content" style="display: block;">
                <p class="policies-details-title">Maturity Date</p>
                <p class="policies-details-para">${policyInfo['Maturity Date'] ? policyInfo['Maturity Date'] : 'NA'}</p>
            </div>
        </div>
    </div>`;

    detailsStatusSection.innerHTML += policyStatusDetails;

    var accordianSection = document.createElement('div');
    accordianSection.classList.add("my-policies-details-accordian-section");
    var accordianWrapper = document.createElement('div');
    accordianWrapper.classList.add("my-policies-details-accordian-wrappper");


    if (policyInfo) {
        policyDetailshtml   = `<div class="my-policies-details-accordian-content-wrappper">
        <p class="my-policies-details-accordian-title dsp-flex center just-between" data-layer="true"> Policy Information </p>
        <div class="my-policies-details-accordian-data dsp-none">
            <div class="policy-info-section dsp-flex wrap">
                <div class="policy-info-content">
                    <p class="policy-info-title">Policy Number:</p>
                    <p class="policy-info-para pl-number-evt">${policyInfo['Policy Number']}</p>
                </div>
                <div class="policy-info-content">
                    <p class="policy-info-title">Issue Date:</p>
                    <p class="policy-info-para issue-date-evt">${policyInfo['Issue Date']}</p>
                </div>
                <div class="policy-info-content">
                    <p class="policy-info-title">Policy Status:</p>
                    <p class="policy-info-para pl-status-evt">${policyInfo['Policy Status']}</p>
                </div>
                <div class="policy-info-content">
                    <p class="policy-info-title">Sum Assured:</p>
                    <p class="policy-info-para sum-assured-evt">$${policyInfo['Sum Assured'] ? Math.round(policyInfo['Sum Assured']) : 'NA'}</p>
                </div>
                <div class="policy-info-content">
                    <p class="policy-info-title">Policy Term:</p>
                    <p class="policy-info-para pl-term-evt">${policyInfo['Policy Term']} Years</p>
                </div>
                <div class="policy-info-content">
                    <p class="policy-info-title">Premium Term:</p>
                    <p class="policy-info-para premium-term-evt">${policyInfo['Premium Term']} Years</p>
                </div>
                <div class="policy-info-content">
                    <p class="policy-info-title">Payment Frequency:</p>
                    <p class="policy-info-para premium-freq-evt">${policyInfo['Payment Frequency']}</p>
                </div>
                <div class="policy-info-content">
                    <p class="policy-info-title">Premium Amount:</p>
                    <p class="policy-info-para premium-amt-evt">$${policyInfo['Premium Amount']}</p>
                </div>
                <div class="policy-info-content">
                    <p class="policy-info-title">Total Paid:</p>
                    <p class="policy-info-para tatal-premium-paid-evt">$${policyInfo['Total Paid']}
                    </p>
                </div>
                <div class="policy-info-content">
                    <p class="policy-info-title">Policy Nick Name:</p>
                    <p class="policy-info-para tatal-premium-paid-evt">NA
                    </p>
                </div>
                <div class="policy-info-content">
                    <p class="policy-info-title">Rider Name:</p>
                    <p class="policy-info-para tatal-premium-paid-evt">NA
                    </p>
                </div>
                <div class="policy-info-content">
                    <p class="policy-info-title">Rider Sum Assured:</p>
                    <p class="policy-info-para tatal-premium-paid-evt">NA
                    </p>
                </div>             
            </div>
        </div>
    </div>`;

    accordianWrapper.innerHTML += policyDetailshtml;
    // console.log(policyDetailshtml);
    }

    /* lifeAssure Html */
    var lifeAssure = jsonres?.TranxResponse["Life Assured"][0];
    if(lifeAssure){
        var lifeAssurehtml = `<div class="my-policies-details-accordian-content-wrappper">
            <p class="my-policies-details-accordian-title dsp-flex center just-between" data-layer="true"> Life Assured </p>
            <div class="my-policies-details-accordian-data dsp-none">
                <div class="policy-info-section dsp-flex wrap">
                    <div class="policy-info-content">
                        <p class="policy-info-title">Name</p>
                        <p class="policy-info-para no-life-assured-evt">${lifeAssure['Name']}</p>
                    </div>
                    <div class="policy-info-content">
                        <p class="policy-info-title">Email ID</p>
                        <p class="policy-info-para email-id-evt">
                            ${lifeAssure['Email ID']}
                        </p>
                    </div>
                    <div class="policy-info-content">
                        <p class="policy-info-title">DOB</p>
                        <p class="policy-info-para dob-evt"> ${lifeAssure['DOB']}</p>
                    </div>
                    <div class="policy-info-content">
                        <p class="policy-info-title">Country code/Mobile number</p>
                        <p class="policy-info-para mobile-number-evt"> ${lifeAssure['Country Code/Mobile Number']}</p>
                    </div>
                </div>
            </div>
        </div>`
        accordianWrapper.innerHTML += lifeAssurehtml;
        // console.log(lifeAssurehtml);
    }

    

    /* paymentInfo Html */
    var paymentInfo = jsonres?.TranxResponse['Payment Info'][0];
    if(paymentInfo){
        var paymentInfohtml = `<div class="my-policies-details-accordian-content-wrappper">
            <p class="my-policies-details-accordian-title dsp-flex center just-between" data-layer="true">Payment Information</p>
            <div class="my-policies-details-accordian-data dsp-none">
                <div class="policy-info-section dsp-flex wrap">
                    <div class="policy-info-content">
                        <p class="policy-info-title">Premium Amount Date</p>
                        <p class="policy-info-para no-life-assured-evt">${paymentInfo['Premium Amount Date']}</p>
                    </div>
                    <div class="policy-info-content">
                        <p class="policy-info-title">Payment Method</p>
                        <p class="policy-info-para no-life-assured-evt">NA</p>
                    </div>
                    <div class="policy-info-content">
                        <p class="policy-info-title">Account Number</p>
                        <p class="policy-info-para no-life-assured-evt">NA</p>
                    </div>
                    <div class="policy-info-content">
                        <p class="policy-info-title">Bank Name</p>
                        <p class="policy-info-para no-life-assured-evt">NA</p>
                    </div>
                    
                </div>
            </div>
        </div>`;
        
        // console.log(paymentInfohtml);
    }


    var proposalDetails = jsonres?.TranxResponse['Proposer'][0];
    if(proposalDetails){
    var proposalDetailsHtml = `<div class="my-policies-details-accordian-content-wrappper">
                        <p class="my-policies-details-accordian-title dsp-flex center just-between" data-layer="true"> Proposer Details </p>
                        <div class="my-policies-details-accordian-data dsp-none">
                <div class="policy-info-section dsp-flex wrap">
                    <div class="policy-info-content">
                        <p class="policy-info-title">Policy Holder Name</p>
                        <p class="policy-info-para not-pl-holder-evt">
                        ${proposalDetails['Policy Holder Name']}
                        </p>
                    </div>
                    <div class="policy-info-content">
                        <p class="policy-info-title">Proposer Name:</p>
                        <p class="policy-info-para proposer-name-evt">
                        ${proposalDetails['Proposer Name']}
                        </p>
                    </div>
                    <div class="policy-info-content">
                        <p class="policy-info-title">Passport number:</p>
                        <p class="policy-info-para pan-number-evt">${proposalDetails['Pasport Number/PAN Number']}</p>
                    </div>
                    <div class="policy-info-content">
                        <p class="policy-info-title">Education</p>
                        <p class="policy-info-para education-evt">${proposalDetails['Education']}</p>
                    </div>
                    <div class="policy-info-content">
                        <p class="policy-info-title">DOB</p>
                        <p class="policy-info-para dob-evt">${proposalDetails['DOB']}</p>
                    </div>
                    <div class="policy-info-content">
                        <p class="policy-info-title">Country code/Mobile number</p>
                        <p class="policy-info-para mobile-number-evt">${proposalDetails['Country Code/Mobile Number']}</p>
                    </div>
                    <div class="policy-info-content">
                        <p class="policy-info-title">Email ID</p>
                        <p class="policy-info-para email-id-evt">
                        ${proposalDetails['EMAILID']}
                        </p>
                    </div>
                </div>
            </div>
            </div>`;

            accordianWrapper.innerHTML += proposalDetailsHtml;
            /* accordianWrapper.innerHTML += paymentInfohtml; */
            // console.log(proposalDetailsHtml);
    }

    /* nomineeDetails Html */
    var nomineeDetails = jsonres?.TranxResponse['Nominee Details'];
    if(nomineeDetails){
    var nomineehtml = "";
    nomineeDetails.forEach((nominee, index) => {
        nomineehtml += `<div class="nomieeWrapper">
                <h3>${nominee['Role']}</h3>
                <div class="policy-info-section dsp-flex wrap">
                    <div class="policy-info-content">
                        <p class="policy-info-title">Name:</p>
                        <p class="policy-info-para pl-name-evt">${nominee['Name']}</p>
                    </div>
                    <div class="policy-info-content">
                        <p class="policy-info-title">Relationship:</p>
                        <p class="policy-info-para pl-relationship-evt">${nominee['Relationship']}
                        </p>
                    </div>
                    <div class="policy-info-content">
                        <p class="policy-info-title">Allocation</p>
                        <p class="policy-info-para pl-allocation-evt">${nominee['Allocation']}%</p>
                    </div>
                    <div class="policy-info-content">
                        <p class="policy-info-title">Date of Birth:</p>
                        <p class="policy-info-para dob-evt">${nominee['Date of Birth']}</p>
                    </div>
                    <div class="policy-info-content">
                        <p class="policy-info-title">Mobile Number :</p>
                        <p class="policy-info-para pl-allocation-evt"> ${nominee['Mobile Number']}</p>
                    </div>
                </div>
                
            </div>`
    });
    var nomineeDetailsHtml = `<div class="my-policies-details-accordian-content-wrappper">
                                <p class="my-policies-details-accordian-title dsp-flex center just-between" data-layer="true"> Nominee Details </p>
                                <div class="my-policies-details-accordian-data  dsp-none">${nomineehtml}</div>
                            </div>`;
    
    // // console.log(nomineeDetailsHtml);
    }

     /* fundDetails Html */
    var fundDetails = jsonres?.TranxResponse['Fund Details'];
    var totalInvested = Math.round(getTotalFundsValue(fundDetails,"Total Invested"));
    var totalFundValue = Math.round(getTotalFundsValue(fundDetails,"Current Fund Value"));
    var valueDiff = totalFundValue - totalInvested;
    if(valueDiff > 0){
        valueDiff = `+${valueDiff}`;
    }
    if(fundDetails){
    var fundhtml = "";
    var fundsCommonSection = `<div class="funds-common-section">
                            <div class="parent">
                              <div class="policy-info-contentt dsp-flex">
                                <p class="policy-title">Total Invested</p>
                                <p class="policy-para total-fund-alloc-evt">${totalInvested}</p>
                              </div>
                            </div>
                            <div class="parent">
                              <div class="policy-info-contentt dsp-flex">
                                <p class="policy-title">Current Fund Value</p>
                                <p class="policy-para total-fund-alloc-evt">${totalFundValue}</p>
                              </div>
                            </div>
                            <div class="parent">
                              <div class="policy-info-contentt dsp-flex">
                                <p class="policy-title">Total Profit and Loss</p>
                                <p class="policy-para total-fund-alloc-evt">${valueDiff}</p>
                              </div>
                            </div>
                          </div>`;
    fundDetails.forEach((fundData, index) => {
        fundhtml += `
        <div class="policy-info-section dsp-flex wrap">
                <div class="policy-info-content">
                    <p class="policy-info-title">Fund Name:</p>
                    <p class="policy-info-para total-fund-alloc-evt">${fundData['Fund Name']}</p>
                </div>
                <div class="policy-info-content">
                    <p class="policy-info-title">No. Of Units</p>
                    <p class="policy-info-para total-fund-alloc-evt">${Math.round(fundData['No of Units'])}</p>
                </div>
                <div class="policy-info-content">
                    <p class="policy-info-title">Fund Value</p>
                    <p class="policy-info-para total-fund-alloc-evt">${fundData['Current Fund Value'] ? Math.round(fundData['Current Fund Value']) : 'NA'}</p>
                </div>
                <div class="policy-info-content">
                    <p class="policy-info-title">Fund Allocation:</p>
                    <p class="policy-info-para total-fund-alloc-evt">${fundData['Fund Allocation']}%</p>
                </div>

            </div>`
    });
    var fundDetailsHtml = `<div class="my-policies-details-accordian-content-wrappper">
                                <p class="my-policies-details-accordian-title dsp-flex center just-between" data-layer="true"> Fund Details/Fund Value Subscription </p>
                                    <div class="my-policies-details-accordian-data dsp-none">${fundsCommonSection} ${fundhtml}</div>
                            </div>`;
    // // console.log(fundDetailsHtml);
    accordianWrapper.innerHTML += fundDetailsHtml;
    accordianWrapper.innerHTML += nomineeDetailsHtml;
}



    accordianSection.append(accordianWrapper);
    detailsStatusSection.append(accordianSection);
    commonMyPolicySection.append(detailsStatusSection);
    showBorderWrapper.append(commonMyPolicySection);
    policyWrapperContainer.append(showBorderWrapper);
    mainContainer.append(policyWrapperContainer);
    clickAccordianEvent(mainContainer);
}