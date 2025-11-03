/*~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
 ~ Copyright 2020 Adobe Systems Incorporated
 ~
 ~ Licensed under the Apache License, Version 2.0 (the "License");
 ~ you may not use this file except in compliance with the License.
 ~ You may obtain a copy of the License at
 ~
 ~     http://www.apache.org/licenses/LICENSE-2.0
 ~
 ~ Unless required by applicable law or agreed to in writing, software
 ~ distributed under the License is distributed on an "AS IS" BASIS,
 ~ WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 ~ See the License for the specific language governing permissions and
 ~ limitations under the License.
 ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~*/

const path = require('path');
const { generateClibs } = require('./clib-generator.js')
const BUILD_DIR = path.join(__dirname, 'dist');
const CLIENTLIB_DIR = path.join(
  __dirname,
  '..',
  'ui.apps',
  'src',
  'main',
  'content',
  'jcr_root',
  'apps',
  'ifliwebsite',
  'clientlibs'
);

const libsBaseConfig = {
  allowProxy: true,
  serializationFormat: 'xml',
  cssProcessor: ['default:none', 'min:none'],
  jsProcessor: ['default:none', 'min:none']
};

const defaulResources = {
  cwd: 'clientlib-<clib-name>',
  files: ['**/*.*'],
  flatten: false,
  ignore: ['**/*.js', '**/*.css']
}

const libsBaseMin = {
  allowProxy: true,
  serializationFormat: 'xml',
};

const cliArray = [
  { name: 'dependencies' },
  { name: 'site', dependencies: ['ifliwebsite.dependencies'], resources: defaulResources },

  { name: 'base', dependencies: ['granite.csrf.standalone'], embed: ['core.wcm.components.accordion.v1', 'core.wcm.components.tabs.v1', 'core.wcm.components.carousel.v1', 'core.wcm.components.image.v2', 'core.wcm.components.breadcrumb.v2', 'core.wcm.components.search.v1', 'core.wcm.components.form.text.v2', 'core.wcm.components.pdfviewer.v1', 'core.wcm.components.commons.datalayer.v1', 'ifliwebsite.grid'], resources: defaulResources, libsBaseConfig: libsBaseMin },
  { name: 'analytics', module: 'analytics' },

  { name: 'accordion', module: 'components' },
  { name: 'banner', module: 'homepage' },
  { name: 'compassionateclaim', module: 'homepage' },
  { name: 'whyindiasfirst', module: 'homepage' },
  { name: 'frequentlysearched', module: 'homepage' },
  { name: 'calcicard', module: 'homepage' },
  { name: 'contactcard', module: 'homepage' },
  { name: 'commonstyle', module: 'common' },
  { name: 'insurancekitab', module: 'homepage' },
  { name: 'learnOverviewBanner', module: 'learnOverview' },
  { name: 'learnOverviewCards', module: 'learnOverview' },
  { name: 'insuranceplan', module: 'homepage' },
  { name: 'faqcomponent', module: 'homepage' },
  { name: 'reallifestories', module: 'homepage' },
  { name: 'aboutUsTabs', module: 'aboutus' },
  { name: 'downloadperiod', module: 'aboutus' },
  { name: 'downloadPeriodTabs', module: 'aboutus' },
  { name: 'knowledgecenter', module: 'homepage' },
  { name: 'whatisincometax', module: 'homepage' },
  { name: 'aboutusbanner', module: 'aboutus' },
  { name: 'textwithbg', module: 'blogdetails' },
  { name: 'contactinfo', module: 'homepage' },
  { name: 'detailedunderstanding', module: 'aboutus' },
  { name: 'awardnrecognision', module: 'aboutus' },
  { name: 'leftRightComponent', module: 'aboutus' },
  { name: 'commonButton', module: 'aboutus' },
  { name: 'commonText', module: 'aboutus' },
  { name: 'boardsComponent', module: 'aboutus' },
  { name: 'awardsCardComponent', module: 'aboutus' },
  { name: 'whyChooseComponent', module: 'aboutus' },
  { name: 'iconWithText', module: 'aboutus' },
  { name: 'categorybanner', module: 'product' },
  { name: 'companyinfo', module: 'blogdetails' },
  { name: 'blogbanner', module: 'blogdetails' },
  { name: 'sharelink', module: 'blogdetails' },
  { name: 'taxtypetext', module: 'blogdetails' },
  { name: 'cardsdescribingpoints', module: 'product' },
  { name: 'categorybenefit', module: 'product' },
  { name: 'learnoviewbanner', module: 'learnOverview' },
  { name: 'learnoviewbannerfilter', module: 'learnOverview' },
  { name: 'termpolicywork', module: 'product' },
  { name: 'keyfeatures', module: 'product' },
  { name: "eligibilitycriteria", module: "product" },
  { name: "exploreourtermplan", module: "product" },
  { name: "featuresterminsurance", module: "product" },
  { name: "pagebreadcrumb", module: "common" },
  { name: "footerbeware", module: "homepage", embed: ['ifliwebsite.stickyfooter'] },
  { name: "header", module: "navigationifl", embed: ['ifliwebsite.analytics'] },
  { name: "calcbanner", module: "toolsandcalculators" },
  // { name: "customnavservices", module: "navigation" },
  { name: "taxcalcbanner", module: "toolsandcalculators" },
  { name: "podcastDetails", module: "podcast" },
  { name: "podcastListing", module: "podcast" },
  { name: "incometax", module: "toolsandcalculators" },
  { name: "allyouneedtoknow", module: "homepage" },
  { name: "proddeatailleftban", module: "product" },
  { name: "claimbannerform", module: "claimpages" },
  { name: "stickyfooter", module: "navigationifl" },
  { name: "registerclaim", module: "claimpages" },
  { name: "claimtab", module: "claimpages" },

  { name: "videopopup", module: "common" },
  { name: "trackclaim", module: "claimpages" },
  { name: "claimformcards", module: "claimpages" },
  { name: "notfound", module: "homepage" },
  { name: "usefullinks", module: "customerservices" },
  { name: "gotaqueryLettalk", module: "customerservices" },
  { name: "quickPay", module: "customerService" },
  { name: "getcallback", module: "custpmer-services" },
  { name: "feedbackform", module: "feedback" },
  { name: "getcallbacktab", module: "customer-services" },
  { name: "smsservices", module: "customer-services" },
  { name: "popupthankyou", module: "customer-services" },
  { name: "askexpert", module: "customerService" },
  { name: "askexpertform", module: "customerService" },
  { name: "popup", module: "customerService" },
  { name: "branchlocator", module: "customerService" },
  { name: "investorRelations", module: "investorRelations" },
  { name: 'learnoviewbannerfilterorange', module: 'learnOverview' },
  { name: 'UnclaimedAmount', module: 'UnclaimedAmount' },
  { name: 'UnclaimedAmountPolicy', module: 'UnclaimedAmountPolicy' },
  { name: 'ceoprofile', module: 'Investment' },
  { name: 'faqcards', module: 'Investment' },
  { name: 'discription', module: 'Investment' },
  { name: 'careersCards', module: 'aboutus' },
  { name: 'careersGreatPlaceToWork', module: 'aboutus' },
  { name: 'funds', module: 'fundperformance' },
  { name: "policydownlaod", module: "fundperformance" },
  { name: 'customblogbanner', module: 'blogdetailscomponents' },
  { name: 'newsletterinfo', module: 'blogdetailscomponents' },
  { name: 'blogquote', module: 'blogdetailscomponents' },
  { name: 'downloadSurrenderForm', module: 'customerService' },
  { name: "iflloader", module: "common" },
  { name: 'footerCustom', module: 'navigationifl' },
  { name: 'halfImageHalfContent', module: 'aboutus' },
  { name: 'InsurancekiKitabcomp', module: 'InsurancekiKitab' },
  { name: 'indexpage', module: 'InsurancekiKitab' },
  { name: 'accidentaldeathbenefit', module: 'InsurancekiKitab' },
  { name: 'viewCount', module: 'viewCount' },
  { name: 'IncometaxforFY', module: 'toolsandcalculators' },
  { name: 'viewcount', module: 'viewcount' },
  { name: 'searchResultPage', module: 'searchResultPage' },
  { name: "pmjjbyBannerForm", module: "customer-services" },
  { name: "bmiCalulatorWorking", module: "toolsandcalculators" },
  { name: "healthProbsWithBeing", module: "toolsandcalculators" },
  { name: "bmichart", module: "bmicalculater" },
  { name: 'treasurecontent', module: 'treasure-content' },
  { name: 'Insurancekikitabheader', module: 'navigationifl' },
  { name: 'planoptiondetails', module: 'blogdetailscomponents' },
  { name: 'cardWithDirections', module: 'blogdetailscomponents' },
  { name: 'smartinvestplan', module: 'blogdetailscomponents' },
  { name: 'treasurefeaturestories', module: 'treasure-content' },
  { name: 'bmichart', module: 'why-choose-us' },
  { name: 'treasurescibanner', module: 'treasure-content' },
  { name: 'loanAgainstPolicyForm', module: 'loan-against-policy' },
  { name: 'loanAgainstPolicyData', module: 'loan-against-policy' },
  { name: 'otppopup', module: 'common' },
  { name: 'visualizeYourPlan', module: 'blogdetailscomponents' },
  { name: 'sitemap', module: 'sitemap' },
  { name: 'trackyourlife', module: 'trackapplication' },
  { name: 'trackapplicationstatus', module: 'trackapplication' },
  { name: 'childplancalculator', module: 'homepage' },
  { name: 'learnosearchcmp', module: 'learnOverview' },
  { name: 'uploaddocuments', module: 'trackapplication' },
  { name: 'applicationprogress', module: 'trackapplication' },
  { name: 'quickpaycomponent', module: 'quickpaycomponent' },
  { name: 'quickpayoption', module: 'quickpayoption' },
  { name: 'commonCoi', module: 'customer-services' },
  { name: 'fundperformanceDrop', module: 'fundperformance' },
  { name: 'chatpoopupcore', module: 'homepage' },
  { name: 'tenders', module: 'tenders' },
  { name: 'globalequityfund', module: 'giftcampaign' },
  { name: 'giftplanfooter', module: 'giftcampaign' },
  { name: 'giftplanfaq', module: 'giftcampaign' },
  { name: 'Investmentstrategies', module: 'giftcampaign' },
  { name: 'giftplanbanner', module: 'giftcampaign' },
  { name: 'giftplanform', module: 'giftcampaign' },
  { name: 'giftplanthankyou', module: 'giftcampaign' },
  { name: 'employeelogin', module: 'common' },
  { name: 'taregetinvestigationpopup', module: 'customerService' },
  { name: 'equityPopup', module: 'customerService'},
  { name: 'pwapopup', module: 'customerService'},

  { name: 'hindicommon', module: 'hindi' },
  { name: 'gujraticommon', module: 'gujrati' },
  { name: 'telugucommon', module: 'telugu' },


  { name: 'InvestPlan', module: 'campaign' },
  { name: 'campaignForm', module: 'campaign' },
  { name: 'campaigndisclaimer', module: 'campaign' },
  { name: 'campaignfooter', module: 'campaign' },
  { name: 'campaignplantable', module: 'campaign' },
  { name: 'campaignplan', module: 'campaign' },
  { name: 'campaignHeader', module: 'campaign' },
  { name: 'commoncoiHospicare', module: 'customer-services' },
  { name: 'wisePlan', module: 'campaign' },
  { name: 'giftcitygraphcomp', module: 'gift-city' },
  { name: 'giftcitythankyou', module: 'gift-city' },
  { name: 'qrcodecomp', module: 'qrcode' },
  { name: 'incometaxcampaign', module: 'incometaxcampaign' },
  { name: 'sipcalcicomp', module: 'sipcalcicomp' },  { name: 'iflnewsletterform', module: 'iflnewsletterform' },
  { name: 'esgbanner', module: 'esgPageComponents' },
  { name: 'downloadreport', module: 'esgPageComponents' },
  { name: 'teaserflexcards', module: 'esgPageComponents' },
  { name: 'stakeholdermanagementteaser', module: 'esgPageComponents' },
  { name: 'pointercards', module: 'esgPageComponents' },
  { name: 'nps', module: 'nps' },
  { name: 'npsdump', module: 'npsdump' },
  { name: 'policyReceipt', module: 'policy-receipt' },
  { name: 'customerReviews', module: 'term-insurance-revamp'},
  { name: 'termInsuranceForm', module: 'term-insurance-revamp'},
  { name: 'documentTable', module: 'term-insurance-revamp'},
  {name: 'newInsurance', module: 'term-insurance-revamp'},
  { name: 'policyContainer', module: 'gift-city'},
  { name: 'quizpopupmain', module: 'quizpopup' },

  { name: 'nomineecommon', module: 'nomineeComponents' },  
  { name: 'nomineeheader', module: 'nomineeComponents' },  
  { name: 'nomineenavigator', module: 'nomineeComponents' },  
  { name: 'nomineeblogbanner', module: 'nomineeComponents' },  
  { name: 'nomineeallblogs', module: 'nomineeComponents' },  
  { name: 'nomineevideoslider', module: 'nomineeComponents' },  
  { name: 'nomineebigimage', module: 'nomineeComponents' },  
  { name: 'nomineeconversation', module: 'nomineeComponents' },  
  { name: 'nomineeinfo', module: 'nomineeComponents' },  
  { name: 'nomineeinfoslider', module: 'nomineeComponents' },  
  { name: 'nomineebanner', module: 'nomineeComponents' },  
  { name: 'nomineewealth', module: 'nomineeComponents' },  
  { name: 'nomineecomponents', embed: ['ifliwebsite.nomineecommon','ifliwebsite.nomineeheader','ifliwebsite.nomineeblogbanner','ifliwebsite.nomineeallblogs','ifliwebsite.nomineenavigator','ifliwebsite.nomineevideoslider','ifliwebsite.nomineebigimage','ifliwebsite.nomineeconversation','ifliwebsite.nomineeinfo','ifliwebsite.nomineeinfoslider','ifliwebsite.nomineebanner','ifliwebsite.nomineewealth'], dependencies: ['iflwebsite.slick-old','iflwebsite.nominee-page-thirdparty','iflwebsite.aos']},  

  { name: 'brandLaunchCommon' , module: 'brandLaunch'},
  { name: 'brandLaunchForm' , module: 'brandLaunch'},
  { name: 'brandLaunchSliderCard' , module: 'brandLaunch'},

]

const libsArr = []
generateClibs(libsArr, libsBaseConfig, ...cliArray)

// Config for `aem-clientlib-generator`
module.exports = {
  context: BUILD_DIR,
  clientLibRoot: CLIENTLIB_DIR,
  libs: libsArr
};