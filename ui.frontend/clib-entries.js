const SOURCE_ROOT = __dirname + '/src/main/webpack';

const adobeAnalyticsTracking = {
  analytics: SOURCE_ROOT + '/clientlibs/analytics/main.ts',
}

const commonComponents = {
  accordion: SOURCE_ROOT + '/clientlibs/common/components/accordion/main.ts',
  banner: SOURCE_ROOT + '/clientlibs/homepage/banner/main.ts',
  compassionateclaim: SOURCE_ROOT + '/clientlibs/homepage/compassionateclaim/main.ts',
  frequentlysearched: SOURCE_ROOT + '/clientlibs/homepage/frequently-searched/main.ts',
  whyindiasfirst: SOURCE_ROOT + '/clientlibs/homepage/why-india-first/main.ts',
  commonstyle: SOURCE_ROOT + '/clientlibs/common/common-style/main.ts',
  calcicard: SOURCE_ROOT + '/clientlibs/homepage/calcicard/main.ts',
  reallifestories: SOURCE_ROOT + '/clientlibs/homepage/real-life-stories/main.ts',
  contactcard: SOURCE_ROOT + '/clientlibs/homepage/contact-card/main.ts',
  insurancekitab: SOURCE_ROOT + '/clientlibs/homepage/insurance-kitab/main.ts',
  insuranceplan: SOURCE_ROOT + '/clientlibs/homepage/insurance-plan/main.ts',
  faqcomponent: SOURCE_ROOT + '/clientlibs/homepage/faqs/main.ts',
  knowledgecenter: SOURCE_ROOT + '/clientlibs/homepage/knowledgecenter/main.ts',
  whatisincometax: SOURCE_ROOT + '/clientlibs/homepage/what-is-incometax/main.ts',
  aboutusbanner: SOURCE_ROOT + '/clientlibs/about-us/banner/main.ts',
  textwithbg: SOURCE_ROOT + '/clientlibs/blog-details/text-with-bg-color/main.ts',
  contactinfo: SOURCE_ROOT + '/clientlibs/homepage/contact-info/main.ts',
  detailedunderstanding: SOURCE_ROOT + '/clientlibs/about-us/detailed-understanding/main.ts',
  awardnrecognision: SOURCE_ROOT + '/clientlibs/about-us/awardsnrecognision/main.ts',
  categorybanner: SOURCE_ROOT + '/clientlibs/product/category/category-banner/main.ts',
  companyinfo: SOURCE_ROOT + '/clientlibs/blog-details/company-info/main.ts',
  blogbanner: SOURCE_ROOT + '/clientlibs/blog-details/blog-banner/main.ts',
  sharelink: SOURCE_ROOT + '/clientlibs/blog-details/share-link-button/main.ts',
  taxtypetext: SOURCE_ROOT + '/clientlibs/blog-details/tax-type-box/main.ts',
  cardsdescribingpoints: SOURCE_ROOT + '/clientlibs/product/category/cards-describing-points/main.ts',
  categorybenefit: SOURCE_ROOT + '/clientlibs/product/category/category-benefit/main.ts',
  eligibilitycriteria: SOURCE_ROOT + '/clientlibs/product/category/eligibility-criteria/main.ts',
  exploreourtermplan: SOURCE_ROOT + '/clientlibs/product/category/explore-our-term-plan/main.ts',
  featuresterminsurance: SOURCE_ROOT + '/clientlibs/product/category/features-term-insurance/main.ts',
  termpolicywork: SOURCE_ROOT + '/clientlibs/product/category/term-policy-work/main.ts',
  pagebreadcrumb: SOURCE_ROOT + '/clientlibs/common/pages-breadcrumb/main.ts',
  footerbeware: SOURCE_ROOT + '/clientlibs/homepage/footer-beware/main.ts',
  header: SOURCE_ROOT + '/clientlibs/navigationifl/header/main.ts',
  keyfeatures: SOURCE_ROOT + '/clientlibs/product/details/key-features/main.ts',
  calcbanner: SOURCE_ROOT + '/clientlibs/tools-and-calculators/calc-banner/main.ts',
  //customnavservices: SOURCE_ROOT + '/clientlibs/navigation/custom-nav-services/main.ts',
  taxcalcbanner: SOURCE_ROOT + '/clientlibs/toolsandcalculators/tax-calc-banner/main.ts',
  incometax: SOURCE_ROOT + '/clientlibs/tools-and-calculators/income-tax/main.ts',
  allyouneedtoknow: SOURCE_ROOT + '/clientlibs/homepage/all-you-need-to-know/main.ts',
  proddeatailleftban: SOURCE_ROOT + '/clientlibs/product/details/prod-detailleft-ban/main.ts',
  claimbannerform: SOURCE_ROOT + '/clientlibs/claimpages/claim-banner-form/main.ts',
  stickyfooter: SOURCE_ROOT + '/clientlibs/navigationifl/sticky-footer/main.ts',
  registerclaim: SOURCE_ROOT + '/clientlibs/claimpages/registerclaim/main.ts',
  claimtab: SOURCE_ROOT + '/clientlibs/claimpages/claimtab/main.ts',
  videopopup: SOURCE_ROOT + '/clientlibs/common/components/video-popup/main.ts',
  trackclaim: SOURCE_ROOT + '/clientlibs/claimpages/track-claim/main.ts',
  claimformcards: SOURCE_ROOT + '/clientlibs/claimpages/claim-form-cards/main.ts',
  usefullinks: SOURCE_ROOT + '/clientlibs/customer-services/useful-links/main.ts',
  gotaqueryLettalk: SOURCE_ROOT + '/clientlibs/customer-services/got-a-query-Let-talk/main.ts',
  getcallback: SOURCE_ROOT + '/clientlibs/customer-services/getcallbackpage/getcallbackcmp/main.ts',
  feedbackform: SOURCE_ROOT + '/clientlibs/feedback/feeback-form/main.ts',
  getcallbacktab: SOURCE_ROOT + '/clientlibs/customer-services/getcallbackpage/getcallbacktabsection/main.ts',
  smsservices: SOURCE_ROOT + '/clientlibs/customer-services/sms-services/main.ts',
  popupthankyou: SOURCE_ROOT + '/clientlibs/customer-services/getcallbackpage/popupthankyou/main.ts',
  askexpert: SOURCE_ROOT + '/clientlibs/customer-service/ask-expert/main.ts',
  askexpertform: SOURCE_ROOT + '/clientlibs/customer-service/askexpert-form/main.ts',
  popup: SOURCE_ROOT + '/clientlibs/customer-service/popup/main.ts',
  branchlocator: SOURCE_ROOT + '/clientlibs/customer-service/branch-locator/main.ts',
  investorRelations: SOURCE_ROOT + '/clientlibs/investorRelations/main.ts',
  UnclaimedAmount: SOURCE_ROOT + '/clientlibs/UnclaimedAmount/main.ts',
  UnclaimedAmountPolicy: SOURCE_ROOT + '/clientlibs/UnclaimedAmountPolicy/main.ts',
  ceoprofile: SOURCE_ROOT + '/clientlibs/invetment/ceo-profile/main.ts',
  faqcards: SOURCE_ROOT + '/clientlibs/invetment/faq-cards/main.ts',
  careersCards: SOURCE_ROOT + '/clientlibs/aboutUs/careersCards/main.ts',
  discription: SOURCE_ROOT + '/clientlibs/invetment/discription/main.ts',
  careersGreatPlaceToWork: SOURCE_ROOT + '/clientlibs/aboutUs/careersGreatPlaceToWork/main.ts',
  funds: SOURCE_ROOT + '/clientlibs/fund-performance/funds/main.ts',
  policydownlaod: SOURCE_ROOT + '/clientlibs/fund-performance/policy-download/main.ts',
  downloadSurrenderForm: SOURCE_ROOT + '/clientlibs/customer-service/download-surrender-form/main.ts',
  iflloader: SOURCE_ROOT + '/clientlibs/common/components/clientlib-iflloader/main.ts',
  footerCustom: SOURCE_ROOT + '/clientlibs/navigationifl/footer-custom/main.ts',
  InsurancekiKitabcomp: SOURCE_ROOT + '/clientlibs/InsuranceKiKitab/Insurance-ki-Kitab-comp/main.ts',
  indexpage: SOURCE_ROOT + '/clientlibs/InsuranceKiKitab/index-page/main.ts',
  accidentaldeathbenefit: SOURCE_ROOT + '/clientlibs/InsuranceKiKitab/accidental-death-benefit/main.ts',
  searchResultPage: SOURCE_ROOT + '/clientlibs/searchResultPage/search-result-page/main.ts',
  viewCount: SOURCE_ROOT + '/clientlibs/view_count/main.ts',
  IncometaxforFY: SOURCE_ROOT + '/clientlibs/tools-and-calculators/Income-tax-for-FY/main.ts',
  viewCount: SOURCE_ROOT + '/clientlibs/view_count/main.ts',
  pmjjbyBannerForm: SOURCE_ROOT + '/clientlibs/customer-services/pmjjby-banner-form/main.ts',
  treasurecontent: SOURCE_ROOT + '/clientlibs/treasure-content/treasure-cont/main.ts',
  bmiCalulatorWorking: SOURCE_ROOT + '/clientlibs/tools-and-calculators/bmi-calculator-working/main.ts',
  healthProbsWithBeing: SOURCE_ROOT + '/clientlibs/tools-and-calculators/health-probs-with-being/main.ts',
  Insurancekikitabheader: SOURCE_ROOT + '/clientlibs/navigationifl/Insurance-ki-kitab-header/main.ts',
  planoptiondetails: SOURCE_ROOT + '/clientlibs/blogdetailcomponents/plan-option-details/main.ts',
  cardWithDirections: SOURCE_ROOT + '/clientlibs/blogdetailcomponents/cards-with-direction/main.ts',
  smartinvestplan: SOURCE_ROOT + '/clientlibs/blogdetailcomponents/smart-invest-plan/main.ts',
  treasurefeaturestories: SOURCE_ROOT + '/clientlibs/treasure-content/treasure-featured-stories/main.ts',
  bmichart: SOURCE_ROOT + '/clientlibs/bmicalculater/bmichart/main.ts',
  visualizeYourPlan: SOURCE_ROOT + '/clientlibs/blogdetailcomponents/visualize-your-plans/main.ts',
  treasurescibanner: SOURCE_ROOT + '/clientlibs/treasure-content/treasure-scibanner/main.ts',
  loanAgainstPolicyForm: SOURCE_ROOT + '/clientlibs/loan-against-policy/loan-against-policy-form/main.ts',
  loanAgainstPolicyData: SOURCE_ROOT + '/clientlibs/loan-against-policy/loan-against-policy-data/main.ts',
  childplancalculator: SOURCE_ROOT + '/clientlibs/homepage/child-plan-calculator/main.ts',
  quickpaycomponent: SOURCE_ROOT + '/clientlibs/quickpay-component/main.ts',
  quickpayoption: SOURCE_ROOT + '/clientlibs/quickpay-option/main.ts',
  commonCoi: SOURCE_ROOT + '/clientlibs/customer-services/commoncoi/main.ts',
  fundperformanceDrop: SOURCE_ROOT + '/clientlibs/fund-performance/fund-perform-drop-table/main.ts',
  chatpoopupcore: SOURCE_ROOT + '/clientlibs/homepage/chat-popop-core/main.ts',
  tenders: SOURCE_ROOT + '/clientlibs/tenders/main.ts',
  giftplanfooter: SOURCE_ROOT + '/clientlibs/gift-campaign/gift-plan-footer/main.ts',
  giftplanfaq: SOURCE_ROOT + '/clientlibs/gift-campaign/giftplan-faq/main.ts',
  giftplanbanner: SOURCE_ROOT + '/clientlibs/gift-campaign/gift-plan-banner/main.ts',
  giftplanform: SOURCE_ROOT + '/clientlibs/gift-campaign/giftplanform/main.ts',
  giftplanthankyou: SOURCE_ROOT + '/clientlibs/gift-campaign/giftplan-thankyou/main.ts',
  Investmentstrategies: SOURCE_ROOT + '/clientlibs/gift-campaign/Investment-strategies/main.ts',
  globalequityfund: SOURCE_ROOT + '/clientlibs/gift-campaign/global-equity-fund/main.ts',
  employeelogin: SOURCE_ROOT + '/clientlibs/employee-login/main.ts',
  taregetinvestigationpopup: SOURCE_ROOT + '/clientlibs/customer-service/ti-popup/main.ts',
  commoncoiHospicare: SOURCE_ROOT + '/clientlibs/customer-services/commoncoi-hospicare/main.ts',
  giftcitygraphcomp: SOURCE_ROOT + '/clientlibs/gift-city/gift-city-graph-comp/main.ts',
  qrcodecomp: SOURCE_ROOT + '/clientlibs/qrcode/qrcode-comp/main.ts',
  giftcitythankyou: SOURCE_ROOT + '/clientlibs/gift-city/gift-city-thankyou/main.ts',
  incometaxcampaign: SOURCE_ROOT + '/clientlibs/incometax-campaign/main.ts',
  sipcalcicomp: SOURCE_ROOT + '/clientlibs/sip-calci/main.ts',
  iflnewsletterform: SOURCE_ROOT + '/clientlibs/ifl-newsletter-form/main.ts',
  equityPopup: SOURCE_ROOT + '/clientlibs/customer-service/equity-popup/main.ts',
  redirectioncards: SOURCE_ROOT + '/clientlibs/redirection-card/main.ts',
  pwapopup:  SOURCE_ROOT +  '/clientlibs/customer-service/pwa-popup/main.ts',
  popupbanner:  SOURCE_ROOT +  '/clientlibs/customer-service/popup-banner/main.ts',
}

const learnOverviewComponents = {
  learnOverviewBanner: SOURCE_ROOT + '/clientlibs/learnOverview/learnOverviewBanner/main.ts',
  learnOverviewCards: SOURCE_ROOT + '/clientlibs/learnOverview/learnOverviewCards/main.ts',
  learnoviewbanner: SOURCE_ROOT + '/clientlibs/learnOverview/learnoviewbanner/main.ts',
  learnoviewbannerfilter: SOURCE_ROOT + '/clientlibs/learnOverview/learnOverViewFilter/main.ts',
  notfound: SOURCE_ROOT + '/clientlibs/not-found/main.ts',
  learnoviewbannerfilterorange: SOURCE_ROOT + '/clientlibs/learnOverview/learnOverViewFilterOrange/main.ts',
  learnosearchcmp: SOURCE_ROOT + '/clientlibs/learnOverview/learnosearchcmp/main.ts',

}
const esgPageComponents = {
  pointercards: SOURCE_ROOT + '/clientlibs/esg-page/pointer-cards/main.ts',
  stakeholdermanagementteaser: SOURCE_ROOT + '/clientlibs/esg-page/stakeholder-management-teaser/main.ts',
  teaserflexcards: SOURCE_ROOT + '/clientlibs/esg-page/teaser-flex-cards/main.ts',
  downloadreport: SOURCE_ROOT + '/clientlibs/esg-page/download-report/main.ts',
  esgbanner: SOURCE_ROOT + '/clientlibs/esg-page/esg-banner/main.ts',
}

const aboutUsComponent = {
  aboutUsTabs: SOURCE_ROOT + '/clientlibs/aboutUs/aboutUsTabs/main.ts',
  downloadperiod: SOURCE_ROOT + '/clientlibs/aboutUs/downloadperiod/main.ts',
  downloadPeriodTabs: SOURCE_ROOT + '/clientlibs/aboutUs/downloadPeriodTabs/main.ts',
  leftRightComponent: SOURCE_ROOT + '/clientlibs/aboutUs/leftRightComponent/main.ts',
  commonButton: SOURCE_ROOT + '/clientlibs/aboutUs/commonButton/main.ts',
  commonText: SOURCE_ROOT + '/clientlibs/aboutUs/commonText/main.ts',
  boardsComponent: SOURCE_ROOT + '/clientlibs/aboutUs/boardsComponent/main.ts',
  awardsCardComponent: SOURCE_ROOT + '/clientlibs/aboutUs/awardsCardComponent/main.ts',
  whyChooseComponent: SOURCE_ROOT + '/clientlibs/aboutUs/whyChooseComponent/main.ts',
  iconWithText: SOURCE_ROOT + '/clientlibs/aboutUs/iconWithText/main.ts',
  halfImageHalfContent: SOURCE_ROOT + '/clientlibs/aboutUs/halfImageHalfContent/main.ts',
  otppopup: SOURCE_ROOT + '/clientlibs/otppopup/main.ts',
  nps: SOURCE_ROOT + '/clientlibs/nps/main.ts',
  npsdump: SOURCE_ROOT + '/clientlibs/nps-dump/main.ts',
  policyReceipt: SOURCE_ROOT + '/clientlibs/policy-receipt/main.ts',
}

const podcastComponent = {
  podcastDetails: SOURCE_ROOT + '/clientlibs/podcast/podcastDetails/main.ts',
  podcastListing: SOURCE_ROOT + '/clientlibs/podcast/podcastlisting/main.ts'
}

const customerServiceComponent = {
  quickPay: SOURCE_ROOT + '/clientlibs/customer-service/quick-pay/main.ts'
}
const blogdetailscomponent = {
  customblogbanner: SOURCE_ROOT + '/clientlibs/blogdetailcomponents/customblogbanner/main.ts',
  newsletterinfo: SOURCE_ROOT + '/clientlibs/blogdetailcomponents/newsletter-info/main.ts',
  blogquote: SOURCE_ROOT + '/clientlibs/blogdetailcomponents/blogdetailsquote/main.ts',
  blogRevamp : SOURCE_ROOT + '/clientlibs/blogdetailcomponents/blog-revamp/main.ts',


}
const trackapplication = {
  trackyourlife: SOURCE_ROOT + '/clientlibs/trackapplication/trackyourlife/main.ts',
  trackapplicationstatus: SOURCE_ROOT + '/clientlibs/trackapplication/trackapplicatonstatus/main.ts',
  uploaddocuments: SOURCE_ROOT + '/clientlibs/trackapplication/uploaddocuments/main.ts',
  applicationprogress: SOURCE_ROOT + '/clientlibs/trackapplication/applicationprogress/main.ts',


}

const campaign = {
  investPlan: SOURCE_ROOT + '/clientlibs/campaign/campaignHero/investPlan/main.ts',
  campaignForm: SOURCE_ROOT + '/clientlibs/campaign/campaignHero/campaignForm/main.ts',
  campaigndisclaimer: SOURCE_ROOT + '/clientlibs/campaign/campaign-disclaimer/main.ts',
  campaignfooter: SOURCE_ROOT + '/clientlibs/campaign/campaign-footer/main.ts',
  campaignplantable: SOURCE_ROOT + '/clientlibs/campaign/campaign-plan-table/main.ts',
  campaignplan: SOURCE_ROOT + '/clientlibs/campaign/campaign-plan/main.ts',
  campaignHeader: SOURCE_ROOT + '/clientlibs/navigationifl/campaignHeader/main.ts',
  wisePlan: SOURCE_ROOT + '/clientlibs/campaign/campaignHero/wisePlan/main.ts',
}

const languages = {
  hindicommon: SOURCE_ROOT + '/clientlibs/clientlib-hindi/common-hindi/main.ts',
  gujraticommon: SOURCE_ROOT + '/clientlibs/clientlib-gujrati/common-gujrati/main.ts',
  telugucommon: SOURCE_ROOT + '/clientlibs/clientlib-telugu/common-telugu/main.ts',
}

const sitemapComponent = {
  sitemap: SOURCE_ROOT + '/clientlibs/sitemap/main.ts',
}
const quizpopup = {
  quizpopupmain: SOURCE_ROOT + '/clientlibs/quiz-popup/quiz-main-popup/main.ts',
}

const categoryPages = {
  customerReviews: SOURCE_ROOT + '/clientlibs/categoryPages/customerReviews/main.ts',
  documentTable: SOURCE_ROOT + '/clientlibs/categoryPages/documentTable/main.ts',
  newInsurance:  SOURCE_ROOT + '/clientlibs/categoryPages/new-term-plan/main.ts',
  termInsuranceForm: SOURCE_ROOT + '/clientlibs/categoryPages/term-insurance-form/main.ts',
}

const supportPages = {
  supportPageCommon: SOURCE_ROOT + '/clientlibs/supportPages/supportPageCommon/main.ts',
  tabsWithImg : SOURCE_ROOT + '/clientlibs/supportPages/tabsWithImg/main.ts',
  protectTermInsu : SOURCE_ROOT + '/clientlibs/supportPages/protectTermInsu/main.ts',
}

const giftcity = {
  policyContainer : SOURCE_ROOT + '/clientlibs/giftcity/policy-container/main.ts',
}

const nomineeComponents = {
  nomineecommon: SOURCE_ROOT + '/clientlibs/nominee-page/nominee-common/main.ts',
  nomineeheader: SOURCE_ROOT + '/clientlibs/nominee-page/nominee-header/main.ts',
  nomineenavigator: SOURCE_ROOT + '/clientlibs/nominee-page/nominee-navigator/main.ts',
  nomineeblogbanner: SOURCE_ROOT + '/clientlibs/nominee-page/nominee-blog-banner/main.ts',
  nomineeallblogs: SOURCE_ROOT + '/clientlibs/nominee-page/nominee-all-blogs/main.ts',
  nomineevideoslider: SOURCE_ROOT + '/clientlibs/nominee-page/nominee-video-slider/main.ts',
  nomineebigimage: SOURCE_ROOT + '/clientlibs/nominee-page/nominee-big-image/main.ts',
  nomineeconversation: SOURCE_ROOT + '/clientlibs/nominee-page/nominee-conversation/main.ts',
  nomineeinfo: SOURCE_ROOT + '/clientlibs/nominee-page/nominee-info/main.ts',
  nomineeinfoslider: SOURCE_ROOT + '/clientlibs/nominee-page/nominee-info-slider/main.ts',
  nomineeSearch: SOURCE_ROOT + '/clientlibs/nominee-page/nominee-search/main.ts',
  nomineebanner: SOURCE_ROOT + '/clientlibs/nominee-page/nominee-banner/main.ts',
  nomineewealth: SOURCE_ROOT + '/clientlibs/nominee-page/nominee-wealth/main.ts',
}

const brandLaunch = {
  brandLaunchCommon: SOURCE_ROOT + '/clientlibs/brand-launch/brand-launch-common/main.ts',
  brandLaunchForm: SOURCE_ROOT + '/clientlibs/brand-launch/brand-launch-form/main.ts',
  brandLaunchSliderCard: SOURCE_ROOT + '/clientlibs/brand-launch/brand-launch-slider-card/main.ts',
  brandLaunchAnimation : SOURCE_ROOT + '/clientlibs/brand-launch/brand-launch-animation/main.ts',
  brandLaunchInfoCard: SOURCE_ROOT + '/clientlibs/brand-launch/brand-launch-info-card/main.ts',
  brandLaunchBanner: SOURCE_ROOT + '/clientlibs/brand-launch/brand-launch-banner/main.ts',
  brandLaunchEntryPopup: SOURCE_ROOT + '/clientlibs/brand-launch/brand-launch-entry-popup/main.ts',
}

const templateEntries = {
  site: SOURCE_ROOT + '/site/main.ts',
  ...adobeAnalyticsTracking,
  ...commonComponents,
  ...learnOverviewComponents,
  ...aboutUsComponent,
  ...podcastComponent,
  ...customerServiceComponent,
  ...blogdetailscomponent,
  ...sitemapComponent,
  ...trackapplication,
  ...campaign,
  ...languages,
  ...esgPageComponents,
  ...categoryPages,
  ...supportPages,
  ...giftcity,
  ...nomineeComponents,
  ...quizpopup,
  ...brandLaunch,
}

module.exports = { templateEntries };