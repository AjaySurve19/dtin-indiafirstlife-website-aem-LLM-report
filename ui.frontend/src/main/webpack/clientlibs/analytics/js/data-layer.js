var adobeDataLayer=window.adobeDataLayer||[]

//this function will fire on every page load and pass the relevant information to the function,
export function pageintialization(pageName,pageType,siteSection,siteSubSection,productId,loginStatus,userId){
window.adobeDataLayer.push({
    "event": "pageInitialization",
        "page": {
            "name": pageName, // for home page it will be Home
            "siteSection": siteSection, //Root Name of the inner page & for Home page it will be Home
            "pageType":pageType, //home page, Product Page or Other Page
            "siteSubSection":siteSubSection, //sub section page name
            "pageURL":location.href, // will take it automaticly
            "pathName":location.pathname // will take it automaticly
        },
        "user":{
            "loginStatus":loginStatus,//pass 'loggedin' if user is logged in else pass 'non loggedin'
            "userId":userId //pass the user id if the user is logged in else pass 'anonymous user'
        },
        "product":{
            "productId":productId
        } 
});
}

//when user click on any cta on header part
export function headerctaClick(ctaText,componentName,productId){
    window.adobeDataLayer.push({
        "event":"headerctaClick",
        "data":{
            "ctaText":ctaText,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//when user apply for any filter
export function filterAppy(filterValue,ctaTitle,componentName,productId){
    window.adobeDataLayer.push({
        "event":"filterApply",
        "data":{
            "filterValue":filterValue,
            "ctaTitle":ctaTitle,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//when user interacted with any input field, this call should be fire on tab change after entering/ selecting the entire input value. If user selects the text box again but does not update any value call should not fire
export function inputfieldInteraction(fieldName,componentName,productId){
    window.adobeDataLayer.push({
        "event":"inputfieldInteraction",
        "data":{
            "fieldName":fieldName,
            "componentName":componentName
        },
        "product":{
            "productId":productId
        }
    })
}

//This function will fire when user click on continue button on basic detail page
export function basicdetailContinue(proposerType,leadId,applicationId,dob,mobileNo,emailId,gender,insurerRelation,productId){
    window.adobeDataLayer.push({
        "event":"basicdetailContinue",
        "data":{
            "proposerType":proposerType,
            "leadId":leadId,
            "applicationId":applicationId,
            "dob":dob,
            "mobileNo":mobileNo,
            "emailId":emailId,
            "gender":gender,
            "insurerRelation":insurerRelation   
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on back button
export function backbuttonClick(ctaText,stageName,productId){
    window.adobeDataLayer.push({
        "event":"backbuttonClick",
        "data":{
            "ctaText":ctaText,
            "stageName":stageName   
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on next button on insured detail page
export function insureddetailNext(insurerRelation,applicationId,productId){
    window.adobeDataLayer.push({
        "event":"insureddetailNext",
        "data":{
            "applicationId":applicationId,
            "insurerRelation":insurerRelation
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on next button on plan detail page
export function plandetailNext(premiumAmount,applicationId,frequency,coverageAmount,paymentTerm,policyTerm,productId){
    window.adobeDataLayer.push({
        "event":"plandetailNext",
        "data":{
            "premiumAmount":premiumAmount,
            "applicationId":applicationId,
            "frequency":frequency,
            "coverageAmount":coverageAmount,
            "paymentTerm":paymentTerm,
            "policyTerm":policyTerm
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on select button on select plan option page
export function selectPlan(planName,productId){
    window.adobeDataLayer.push({
        "event":"selectPlan",
        "data":{
            "planName":planName
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on next button on select plan page
export function planoptionnextClick(planName,applicationId,productId){
    window.adobeDataLayer.push({
        "event":"planoptionnextClick",
        "data":{
            "planName":planName,
            "applicationId":applicationId
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on next button on investment strategy page
export function investmentstrategyNext(applicationId,selectedStrategy,returnPercentage,productId){
    window.adobeDataLayer.push({
        "event":"investmentstrategyNext",
        "data":{
            "applicationId":applicationId,
            "selectedStrategy":selectedStrategy,
            "returnPercentage":returnPercentage
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on any cta 
export function ctaInteraction(ctaText,ctaTitle,componentName,applicationId,productId){
    window.adobeDataLayer.push({
        "event":"ctaInteraction",
        "data":{
            "ctaText":ctaText,
            "ctaTitle":ctaTitle,
            "applicationId":applicationId,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on  pay now on review page
export function reviewpaynowClick(applicationId,premiumAmount,frequency,paymentTerm,productId){
    window.adobeDataLayer.push({
        "event":"reviewpaynowClick",
        "data":{
            "applicationId":applicationId,
            "premiumAmount":premiumAmount,
            "frequency":frequency,
            "paymentTerm":paymentTerm  
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on  proceed to payment after selecting any investment option
export function proceedtopaymentClick(applicationId,paymentOption,productId){
    window.adobeDataLayer.push({
        "event":"proceedtopaymentClick",
        "data":{
            "applicationId":applicationId,
            "paymentOption":paymentOption 
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on  pay later
export function paylaterClick(applicationId,productId){
    window.adobeDataLayer.push({
        "event":"paylaterClick",
        "data":{
            "applicationId":applicationId
        },
        "product":{
            "productId":productId
        }
    })
}

//when user selectes any method to fill the proposal form
export function fillproposalForm(applicationId,fillingMehtod,productId){
    window.adobeDataLayer.push({
        "event":"fillproposalForm",
        "data":{
            "applicationId":applicationId,
            "fillingMehtod":fillingMehtod
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on fetech details after endering details on get pan details page
export function getpandetailsNext(applicationId,productId){
    window.adobeDataLayer.push({
        "event":"getpandetailsNext",
        "data":{
            "applicationId":applicationId
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on proceed button after endering details on get aadhaar details page
export function getaadhaardetailsNext(applicationId,productId){
    window.adobeDataLayer.push({
        "event":"getaadhaardetailsNext",
        "data":{
            "applicationId":applicationId
        },
        "product":{
            "productId":productId
        }
    })
}

//API Error 
export function apiError(apiName, errorMessge, applicationId,productId){
    window.adobeDataLayer.push({
        "event":"apiError",
        "data":{
            "apiName":apiName,
            "errorMessage":errorMessge,
            "applicationId":applicationId
        },
        "product":{
            "productId":productId
        }
    })
}

//on otp verification
export function verifyOTP(mobileNo,status, componentName, applicationId,productId){
    window.adobeDataLayer.push({
        "event":"verifyOTP",
        "data":{
            "mobileNo":mobileNo,
            "status":status,
            "applicationId":applicationId,
            "componentName":componentName
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire on payment success page load
export function paymentSuccess(applicationId,premiumAmount,paymentOption,status,orderId,policyNo,productId){
    window.adobeDataLayer.push({
        "event":"paymentSuccess",
        "data":{
            "applicationId":applicationId,
            "premiumAmount":premiumAmount,
            "paymentOption":paymentOption,
            "status":status,
            "orderId":orderId,
            "policyNo":policyNo
        },
        "product":{
            "productId":productId
        }
    })
}


//this function will fire on payment failure page load
export function paymentFailed(applicationId,premiumAmount,paymentOption,failureReason,status,productId){
    window.adobeDataLayer.push({
        "event":"paymentFailed",
        "data":{
            "applicationId":applicationId,
            "premiumAmount":premiumAmount,
            "paymentOption":paymentOption,
            "failureReason":failureReason,
            "status":status
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when emandate/ enach process is initiated
export function emandateStarted(applicationId,policyNo,productId){
    window.adobeDataLayer.push({
        "event":"emandteStarted",
        "data":{
            "applicationId":applicationId,
            "policyNo":policyNo
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when emandate/ enach process is completed
export function emandateCompleted(applicationId,policyNo,productId,status){
    window.adobeDataLayer.push({
        "event":"emandateCompleted",
        "data":{
            "applicationId":applicationId,
            "policyNo":policyNo,
            "status":status
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on continue button after filling insured details
export function insureddetailsContinue(applicationId,mobileNo,emailId,dob,pinCode,maritalStatus,nationality,residentialStatus,productId){
    window.adobeDataLayer.push({
        "event":"insureddetailsContinue",
        "data":{
            "applicationId":applicationId,
            "mobileNo":mobileNo,
            "emailId":emailId,
            "dob":dob,
            "pinCode":pinCode,
            "maritalStatus":maritalStatus,
            "nationality":nationality,
            "residentialStatus":residentialStatus
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on continue button after filling additional insured details
export function additionalinsureddetailsContinue(applicationId,relationshipwithInsured,mobileNo,emailId,dob,pinCode,maritalStatus,nationality,residentialStatus,productId){
    window.adobeDataLayer.push({
        "event":"additionalinsureddetailsContinue",
        "data":{
            "applicationId":applicationId,
            "relationshipwithInsured":relationshipwithInsured,
            "mobileNo":mobileNo,
            "emailId":emailId,
            "dob":dob,
            "pinCode":pinCode,
            "maritalStatus":maritalStatus,
            "nationality":nationality,
            "residentialStatus":residentialStatus
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on continue button after filling employment details
export function employmentdetailsContinue(insurerRelation,applicationId,occupation,industryType,orgType,educationQualifucation,annualIncome,politicalyExposed,productId){
    window.adobeDataLayer.push({
        "event":"employmentdetailsContinue",
        "data":{
            "insurerRelation":insurerRelation,
            "applicationId":applicationId,
            "occupation":occupation,
            "industryType":industryType,
            "orgType":orgType,
            "educationQualifucation":educationQualifucation,
            "annualIncome":annualIncome,
            "politicalyExposed":politicalyExposed
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on continue button after adding nominee
export function nomineedetailsContinue(applicationId,noofNominees,relationshipwithInsured,productId){
    window.adobeDataLayer.push({
        "event":"nomineedetailsContinue",
        "data":{
            "applicationId":applicationId,
            "noofNominees":noofNominees,
            "relationshipwithInsured":relationshipwithInsured
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on continue button on different steps of bank and other details
export function bankdetailsContinue(applicationId,stageName,productId){
    window.adobeDataLayer.push({
        "event":"bankdetailsContinue",
        "data":{
            "applicationId":applicationId,
            "stageName":stageName
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on continue button on different steps of health and lifestyle details
export function healthdetailsContinue(applicationId,stageName,productId){
    window.adobeDataLayer.push({
        "event":"healthdetailsContinue",
        "data":{
            "applicationId":applicationId,
            "stageName":stageName
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on continue button on review detail page
export function reviewdetailsContinue(applicationId,productId){
    window.adobeDataLayer.push({
        "event":"reviewdetailsContinue",
        "data":{
            "applicationId":applicationId
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on continue button on upload document page
export function uploaddocumentContinue(insurerRelation,applicationId,productId){
    window.adobeDataLayer.push({
        "event":"uploaddocumentContinue",
        "data":{
            "insurerRelation":insurerRelation,
            "applicationId":applicationId
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user the thank you page loaded after document uploads
export function documentuploadthankyoupageLoad(applicationId,policyNo,planName,productId){
    window.adobeDataLayer.push({
        "event":"documentuploadthankyoupageLoad",
        "data":{
            "applicationId":applicationId,
            "policyNo":policyNo,
            "planName":planName
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on proceed button to resume his application after entering required details
export function resumeapplicationProceed(applicationId,mobileNo,resumeType,productId){
    window.adobeDataLayer.push({
        "event":"resumeapplicationProceed",
        "data":{
            "applicationId":applicationId,
            "mobileNo":mobileNo,
            "resumeType":resumeType
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on chatbot icon
export function chatbotInitiate(applicationId,productId){
    window.adobeDataLayer.push({
        "event":"chatbotInitiate",
        "data":{
            "applicationId":applicationId
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on any cta on ask an expert popup
export function askanexpertctaClick(ctaText,mobileNo,gender,applicationId,productId,componentName){
    window.adobeDataLayer.push({
        "event":"askanexpertctaClick",
        "data":{
            "ctaText":ctaText,
            "mobileNo":mobileNo,
            "gender":gender,
            "applicationId":applicationId,
            "componentName":componentName
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on book a call after entering date and time
export function bookaCall(date,timeSlot,applicationId,productId){
    window.adobeDataLayer.push({
        "event":"bookaCall",
        "data":{
            "date":date,
            "timeSlot":timeSlot,
            "applicationId":applicationId
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on feedback submit button
export function feedbackSubmit(noofStars,applicationId,productId){
    window.adobeDataLayer.push({
        "event":"feedbackSubmit",
        "data":{
            "noofStars":noofStars,
            "applicationId":applicationId
        },
        "product":{
            "productId":productId
        }
    })
}

//when user clicked on any cta on help popup
export function helppopupctaClick(ctaText,ctaTitle,componentName,productId){
    window.adobeDataLayer.push({
        "event":"helppopupctaClick",
        "data":{
            "ctaText":ctaText,
            "ctaTitle":ctaTitle,
            "componentName":componentName
        },
        "product":{
            "productId":productId
        }
    })
}



//.............................Home Page....................
//when user click on search icon
export function searchInitiate(componentName,productId){
    window.adobeDataLayer.push({
        "event":"searchInitiate",
        "data":{
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//when user selects any language
export function selectLanguage(selectedLanguage,componentName,productId){
    window.adobeDataLayer.push({
        "event":"selectLanguage",
        "data":{
            "selectedLanguage":selectedLanguage,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//when user selects any value from login or logout
export function loginlogoutSelect(selectedValue,componentName,productId){
    window.adobeDataLayer.push({
        "event":"loginlogoutSelect",
        "data":{
            "selectedValue":selectedValue,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//when user selects any menu item
export function menuInteraction(leveloneMenu,leveltwoMenu,componentName,productId){
    window.adobeDataLayer.push({
        "event":"menuInteraction",
        "data":{
            "leveloneMenu":leveloneMenu,
            "leveltwoMenu":leveltwoMenu,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on any banner item
export function bannerInteraction(bannerText,bannerTitle,bannerPosition,componentName,productId){
    window.adobeDataLayer.push({
        "event":"bannerInteraction",
        "data":{
            "bannerText":bannerText,
            "bannerTitle":bannerTitle,
            "bannerPosition":bannerPosition,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on calculate premium
export function calculatepremiumClick(planName,planType,componentName,productId){
    window.adobeDataLayer.push({
        "event":"calculatepremiumClick",
        "data":{
            "planName":planName,
            "planType":planType,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on learn more cta 
export function learnmoreClick(planName,planType,componentName,productId){
    window.adobeDataLayer.push({
        "event":"learnmoreClick",
        "data":{
            "planName":planName,
            "planType":planType,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on any side widget
export function widgetInteraction(ctaText,ctaTitle,componentName,productId){
    window.adobeDataLayer.push({
        "event":"widgetInteraction",
        "data":{
            "ctaText":ctaText,
            "ctaTitle":ctaTitle,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//when user expand any faq item
export function faqClick(faqTitle,ctaTitle,componentName,productId){
    window.adobeDataLayer.push({
        "event":"faqClick",
        "data":{
            "faqTitle":faqTitle,
            "ctaTitle":ctaTitle,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on any tab
export function tabInteraction(tabTitle,ctaTitle,componentName,productId){
    window.adobeDataLayer.push({
        "event":"tabInteraction",
        "data":{
            "tabTitle":tabTitle,
            "ctaTitle":ctaTitle,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on read more/ view or any cta under knowledge center
export function knowledgecenterInteraction(tabTitle,ctaText,blogTitle,planType,componentName,productId){
    window.adobeDataLayer.push({
        "event":"knowledgecenterInteraction",
        "data":{
            "ctaText":ctaText,
            "tabTitle":tabTitle,
            "blogTitle":blogTitle,
            "planType":planType,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on any social media icon
export function socialmediaiconClick(iconName,ctaTitle,componentName,productId){
    window.adobeDataLayer.push({
        "event":"socialmediaiconClick",
        "data":{
            "iconName":iconName,
            "ctaTitle":ctaTitle,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on any submenu item
export function submenuClick(menuText,componentName,productId){
    window.adobeDataLayer.push({
        "event":"submenuClick",
        "data":{
            "menuText":menuText,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//when user perform any internal searches
export function internalSearch(searchTerm,componentName,productId){
    window.adobeDataLayer.push({
        "event":"internalSearch",
        "data":{
            "searchTerm":searchTerm,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on share icon
export function shareInitiate(ctaTitle,componentName,productId){
    window.adobeDataLayer.push({
        "event":"shareInitiate",
        "data":{
            "ctaTitle":ctaTitle,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on any pfd card
export function pdfcardClick(pdfTitle,tabTitle,componentName,productId){
    window.adobeDataLayer.push({
        "event":"pdfcardClick",
        "data":{
            "pdfTitle":pdfTitle,
            "tabTitle":tabTitle,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on continue button on track claim form
export function trackclaimContinue(lifeassuredType,masterpolicyNo, trackBasis, trackbasisNo,dob,componentName,productId){
    window.adobeDataLayer.push({
        "event":"trackclaimContinue",
        "data":{
            "lifeassuredType":lifeassuredType,
            "masterpolicyNo":masterpolicyNo,
            "trackBasis":trackBasis,
            "trackbasisNo":trackbasisNo,
            "dob":dob,
            "componentName":componentName  
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on any podcast
export function podcastClick(ctaText,podcastName,ctaTitle,componentName,productId){
    window.adobeDataLayer.push({
        "event":"podcastClick",
        "data":{
            "ctaText":ctaText,
            "podcastName":podcastName,
            "ctaTitle":ctaTitle,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//when user play any podcast
export function podcastPlay(ctaText,podcastName,ctaTitle,componentName,productId){
    window.adobeDataLayer.push({
        "event":"podcastPlay",
        "data":{
            "ctaText":ctaText,
            "podcastName":podcastName,
            "ctaTitle":ctaTitle,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}


//when user selects for any branch
export function branchLocator(state,city,productId){
    window.adobeDataLayer.push({
        "event":"branchLocator",
        "data":{
            "state":state,
            "city":city   
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on any document to download it
export function downloadDocument(documentTitle,selectedMonth,selectedYear,componentName,productId){
    window.adobeDataLayer.push({
        "event":"downloadDocument",
        "data":{
            "documentTitle":documentTitle,
            "selectedMonth":selectedMonth,
            "selectedYear":selectedYear,
            "componentName":componentName  
        },
        "product":{
            "productId":productId
        }
    })
}

//---------------------------------------------------Guaranteed Pension Plan-------------------------------------------------
//This function will fire when user click on continue button on basic detail page
export function gpenbasicdetailContinue(leadId,applicationId,dob,mobileNo,emailId,gender,sharingpersonalDetail,productId){
    window.adobeDataLayer.push({
        "event":"gpenbasicdetailContinue",
        "data":{
            "leadId":leadId,
            "applicationId":applicationId,
            "dob":dob,
            "mobileNo":mobileNo,
            "emailId":emailId,
            "gender":gender,
            "sharingpersonalDetail":sharingpersonalDetail 
        },
        "product":{
            "productId":productId
        }
    })
}

//This function will fire when user click on submit button on add basic detail popup
export function gpenbasicdetailSubmit(leadId,applicationId,dob,mobileNo,emailId,gender,productId){
    window.adobeDataLayer.push({
        "event":"gpenbasicdetailSubmit",
        "data":{
            "leadId":leadId,
            "applicationId":applicationId,
            "dob":dob,
            "mobileNo":mobileNo,
            "emailId":emailId,
            "gender":gender  
        },
        "product":{
            "productId":productId
        }
    })
}

// This function will fire when user click on apply button on previous quotes
export function gpenpreviousquoteApply(applicationId,planName,quoteId,productId){
    window.adobeDataLayer.push({
        "event":"gpenpreviousquoteApply",
        "data":{
            "applicationId":applicationId,
            "planName":planName,
            "quoteId":quoteId 
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on add to add second joint life
export function gpenaddsecondjointLife(applicationId,relationshipwithInsured,mobileNo,emailId,dob,gender,productId){
    window.adobeDataLayer.push({
        "event":"gpenaddsecondjointLife",
        "data":{
            "applicationId":applicationId,
            "relationshipwithInsured":relationshipwithInsured,
            "mobileNo":mobileNo,
            "emailId":emailId,
            "dob":dob,
            "gender":gender
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on next button on plan details page
export function gpenplandetailNext(investAmount,applicationId,premiumAmount,frequency,paymentTerm,annuityFrequency,category,planName,quoteId,annuity,productId){
    window.adobeDataLayer.push({
        "event":"gpenplandetailNext",
        "data":{
            "applicationId":applicationId,
            "investAmount":investAmount,
            "frequency":frequency,
            "paymentTerm":paymentTerm,
            "annuityFrequency":annuityFrequency,
            "category":category,
            "planName":planName,
            "quoteId":quoteId,
            "premiumAmount":premiumAmount,
            "annuity":annuity
        },
        "product":{
            "productId":productId
        }
    })
}

//This function will fire when user click on next button on additional detail page
export function gpenadditionaldetailNext(applicationId,pinCode,occupation,annualIncome,iflStaff,employer,employerCode,premiumAmount,annuity,annuityFrequency,productId){
    window.adobeDataLayer.push({
        "event":"gpenadditionaldetailNext",
        "data":{
            "applicationId":applicationId,
            "pinCode":pinCode,
            "occupation":occupation,
            "annualIncome":annualIncome,
            "iflStaff":iflStaff,
            "employer":employer,
            "employerCode":employerCode,
            "premiumAmount":premiumAmount,
            "annuity":annuity,
            "annuityFrequency":annuityFrequency
        },
        "product":{
            "productId":productId
        }
    })
}

//This function will fire when user click on pay now 
export function gpenpreviewpaynowClick(applicationId,planName,noofinsuredMembers,premiumAmount,frequency,amountPaid,amountReceived,annuity,annuityFrequency,productId){
    window.adobeDataLayer.push({
        "event":"gpenpreviewpaynowClick",
        "data":{
            "applicationId":applicationId,
            "planName":planName,
            "noofinsuredMembers":noofinsuredMembers,
            "premiumAmount":premiumAmount,
            "frequency":frequency,
            "amountPaid":amountPaid,
            "amountReceived":amountReceived,
            "annuity":annuity,
            "annuityFrequency":annuityFrequency
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on continue button to continue with previous quote
export function continuewithpreviousQuote(ctaText,ctaTitle,componentName,applicationId,productId){
    window.adobeDataLayer.push({
        "event":"continuewithpreviousQuote",
        "data":{
            "ctaText":ctaText,
            "ctaTitle":ctaTitle,
            "applicationId":applicationId,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//-------------------------------------------Guranteed Protection Plan------------------------
//This function will fire when user click on continue button on basic detail page
export function gppbasicdetailContinue(leadId,applicationId,dob,mobileNo,emailId,gender,smokeConsumption,sharingpersonalDetail,productId){
    window.adobeDataLayer.push({
        "event":"gppbasicdetailContinue",
        "data":{
            "leadId":leadId,
            "applicationId":applicationId,
            "dob":dob,
            "mobileNo":mobileNo,
            "emailId":emailId,
            "gender":gender,
            "smokeConsumption":smokeConsumption,
            "sharingpersonalDetail":sharingpersonalDetail 
        },
        "product":{
            "productId":productId
        }
    })
}

//This function will fire when user click on submit button on add basic detail popup
export function gppbasicdetailSubmit(leadId,applicationId,dob,mobileNo,emailId,gender,smokeConsumption,productId){
    window.adobeDataLayer.push({
        "event":"gppbasicdetailSubmit",
        "data":{
            "leadId":leadId,
            "applicationId":applicationId,
            "dob":dob,
            "mobileNo":mobileNo,
            "emailId":emailId,
            "gender":gender,
            "smokeConsumption":smokeConsumption  
        },
        "product":{
            "productId":productId
        }
    })
}

//This function will fire when user click on add button on any addon
export function selectAddon(applicationId,addonName,componentName,productId){
    window.adobeDataLayer.push({
        "event":"selectAddon",
        "data":{
            "applicationId":applicationId,
            "addonName":addonName,
            "componentName":componentName
        },
        "product":{
            "productId":productId
        }
    })
}

//This function will fire when user click on next button on 
export function gpppreviousquoteApply(applicationId,planName,quoteId,productId){
    window.adobeDataLayer.push({
        "event":"gpppreviousquoteApply",
        "data":{
            "applicationId":applicationId,
            "planName":planName,
            "quoteId":quoteId 
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on next button on plan details page
export function gppplandetailNext(coverageAmount,applicationId,policyTerm,paymentTerm,frequency,planName,addonName,quoteId,premiumAmount,productId){
    window.adobeDataLayer.push({
        "event":"gppplandetailNext",
        "data":{
            "applicationId":applicationId,
            "coverageAmount":coverageAmount,
            "policyTerm":policyTerm,
            "frequency":frequency,
            "paymentTerm":paymentTerm,
            "planName":planName,
            "addonName":addonName,
            "quoteId":quoteId,
            "premiumAmount":premiumAmount
        },
        "product":{
            "productId":productId
        }
    })
}

//This function will fire when user click on next button on additional detail page
export function gppadditionaldetailNext(applicationId,pinCode,occupation,annualIncome,iflStaff,employer,employerCode,premiumAmount,frequency,productId){
    window.adobeDataLayer.push({
        "event":"gppadditionaldetailNext",
        "data":{
            "applicationId":applicationId,
            "pinCode":pinCode,
            "occupation":occupation,
            "annualIncome":annualIncome,
            "iflStaff":iflStaff,
            "employer":employer,
            "employerCode":employerCode,
            "premiumAmount":premiumAmount,
            "frequency":frequency
        },
        "product":{
            "productId":productId
        }
    })
}

//This function will fire when user click on pay now 
export function gpppreviewpaynowClick(applicationId,planName,noofinsuredMembers,premiumAmount,frequency,payoutOption,productId){
    window.adobeDataLayer.push({
        "event":"gpppreviewpaynowClick",
        "data":{
            "applicationId":applicationId,
            "planName":planName,
            "noofinsuredMembers":noofinsuredMembers,
            "premiumAmount":premiumAmount,
            "frequency":frequency,
            "payoutOption":payoutOption
        },
        "product":{
            "productId":productId
        }
    })
}

//------------------------------------------calculator pages---------------------------------------------
//This function will fire when user slided any slider on calculator component
export function calculatorSlider(calculatorName,tabTitle,sliderTitle,componentName,productId){
    window.adobeDataLayer.push({
        "event":"calculatorSlider",
        "data":{
            "calculatorName":calculatorName,
            "tabTitle":tabTitle,
            "componentName":componentName,
            "sliderTitle":sliderTitle
        },
        "product":{
            "productId":productId
        }
    })
}

//This function will fire when user click on download report
export function downloadReport(ctaText,calculatorName,gender,annualIncome,componentName,productId){
    window.adobeDataLayer.push({
        "event":"downloadReport",
        "data":{
            "ctaText":ctaText,
            "calculatorName":calculatorName,
            "gender":gender,
            "annualIncome":annualIncome,
            "componentName":componentName
        },
        "product":{
            "productId":productId
        }
    })
}

//This function will fire when user click on continue after entering policy no and dob on paid up calculator page
export function policyperformanceContinue(policyNo,dob,componentName,productId){
    window.adobeDataLayer.push({
        "event":"policyperformanceContinue",
        "data":{
            "policyNo":policyNo,
            "dob":dob,
            "componentName":componentName
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on any cta on fund allocation calculator page
export function facInteraction(ctaText,ctaTitle,componentName,productId){
    window.adobeDataLayer.push({
        "event":"facInteraction",
        "data":{
            "ctaText":ctaText,
            "ctaTitle":ctaTitle,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on invest now cta on fund allocation calculator
export function facinvestNow(ctaText,ctaTitle,fundName,componentName,productId){
    window.adobeDataLayer.push({
        "event":"facinvestNow",
        "data":{
            "ctaText":ctaText,
            "ctaTitle":ctaTitle,
            "fundName":fundName,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on download cta on esg
export function esgDownload(documentTitle,documentType,componentName,productId){
    window.adobeDataLayer.push({
        "event":"esgDownload",
        "data":{
            "documentTitle":documentTitle,
            "documentType":documentType,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on fetch details cta on feedback form
export function feedbackfetchDetails(fetchType,dob,policyNo,componentName,productId){
    window.adobeDataLayer.push({
        "event":"feedbackfetchDetails",
        "data":{
            "fetchType":fetchType,
            "dob":dob,
            "policyNo":policyNo,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on fetch details cta on get a callback form
export function getacallbackctaClick(ctaText,fetchType,dob,policyNo,userType,componentName,productId){
    window.adobeDataLayer.push({
        "event":"getacallbackctaClick",
        "data":{
            "ctaText":ctaText,
            "fetchType":fetchType,
            "dob":dob,
            "policyNo":policyNo,
            "userType":userType,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on calculate now cta on Cost of Delay Calculator
export function cdccalculateNow(savingAmount,componentName,productId){
    window.adobeDataLayer.push({
        "event":"cdccalculateNow",
        "data":{
            "savingAmount":savingAmount,
            "componentName":componentName   
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on calculate button on ULIP calculator
export function ulipcalculatectaClick(investAmount,frequency,componentName,productId){
    window.adobeDataLayer.push({
        "event":"ulipcalculatectaClick",
        "data":{
            "investAmount":investAmount,
            "frequency":frequency,
            "componentName":componentName  
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on apply now on any plan on ulip calculator page
export function planaaplyNow(planName,ctaTitle,riskType,calculatorName,componentName,productId){
    window.adobeDataLayer.push({
        "event":"planapplyNow",
        "data":{
            "planName":planName,
            "ctaTitle":ctaTitle,
            "riskType":riskType,
            "calculatorName":calculatorName,
            "componentName":componentName  
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on calculate button on HRA calculator
export function hracalculateClick(componentName,productId){
    window.adobeDataLayer.push({
        "event":"hracalculateClick",
        "data":{
            "componentName":componentName  
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on calculate button on ULIP calculator
export function poccalculatectaClick(investAmount,frequency,componentName,productId){
    window.adobeDataLayer.push({
        "event":"poccalculatectaClick",
        "data":{
            "investAmount":investAmount,
            "frequency":frequency,
            "componentName":componentName  
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on calculate/ calculate now button on child calculator
export function childcalculatorctaClick(ctaText,dob,componentName,productId){
    window.adobeDataLayer.push({
        "event":"childcalcCalculate",
        "data":{
            "ctaText":ctaText,
            "dob":dob,
            "componentName":componentName  
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user click on calculate/ calculate now button on future wealth creation calculator
export function fwccalculatorctaClick(ctaText,dob,componentName,productId){
    window.adobeDataLayer.push({
        "event":"fwccalculatorctaClick",
        "data":{
            "ctaText":ctaText,
            "dob":dob,
            "componentName":componentName  
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on news letter subscription
export function newsletterSubscription(ctaTitle,componentName,productId){
    window.adobeDataLayer.push({
        "event":"newsletterSubscription",
        "data":{
            "ctaTitle":ctaTitle,
            "componentName":componentName  
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on continue button on different stages of plan journey
export function planstepContinue(planName,stageName,componentName,productId){
    window.adobeDataLayer.push({
        "event":"planstepContinue",
        "data":{
            "planName":planName,
            "stageName":stageName,
            "componentName":componentName  
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on previous button on different stages of plan journey
export function plansteppreviousClick(planName,stageName,componentName,productId){
    window.adobeDataLayer.push({
        "event":"plansteppreviousClick",
        "data":{
            "planName":planName,
            "stageName":stageName,
            "componentName":componentName  
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on continue button on plan journey lead form
export function planstepleadCreated(planName,stageName,leadId,leadSource,mobileNo,emailId,gender,optformarketlinkedPlan,suggestedProduct,componentName,productId){
    window.adobeDataLayer.push({
        "event":"planstepleadCreated",
        "data":{
            "planName":planName,
            "stageName":stageName,
            "leadId":leadId,
            "leadSource":leadSource,
            "mobileNo":mobileNo,
            "emailId":emailId,
            "gender":gender,
            "optformarketlinkedPlan":optformarketlinkedPlan,
            "suggestedProduct":suggestedProduct,
            "componentName":componentName  
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on any document to download it
export function cffdownloadDocument(documentTitle,selectedGroup,selectedPeriod,componentName,productId){
    window.adobeDataLayer.push({
        "event":"cffdownloadDocument",
        "data":{
            "documentTitle":documentTitle,
            "selectedGroup":selectedGroup,
            "selectedPeriod":selectedPeriod,
            "componentName":componentName  
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on any document to download it
export function vippolicyacdownloadDocument(documentTitle,selectedProduct,componentName,productId){
    window.adobeDataLayer.push({
        "event":"vippolicyacdownloadDocument",
        "data":{
            "documentTitle":documentTitle,
            "selectedProduct":selectedProduct,
            "componentName":componentName  
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on any document to download it
export function cprdownloadDocument(documentTitle,selectedProduct,selectedCategory,componentName,productId){
    window.adobeDataLayer.push({
        "event":"cprdownloadDocument",
        "data":{
            "documentTitle":documentTitle,
            "selectedProduct":selectedProduct,
            "selectedCategory":selectedCategory,
            "componentName":componentName  
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on proceed of track application

export function trackapplicationProceed(ctaText,trackingType,applicationId,mobileNo,emailId,componentName,productId){
    window.adobeDataLayer.push({
        "event":"trackapplicationProceed",
        "data":{
            "ctaText":ctaText,
            "trackingType":trackingType,
            "applicationId":applicationId,
            "mobileNo":mobileNo,
            "emailId":emailId,
            "componentName":componentName  
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on send otp
export function sendotpClick(policyNo,dob,mobileNo,componentName,productId){
    window.adobeDataLayer.push({
        "event":"sendotpClick",
        "data":{
            "policyNo":policyNo,
            "dob":dob,
            "mobileNo":mobileNo,
            "componentName":componentName  
        },
        "product":{
            "productId":productId
        }
    })
}

export function fundperformancesinceinceptionSelection(selectedProduct, selectedFund, riskCategory, inceptionPeriod, componentName, productId) {
    window.adobeDataLayer.push({
        "event": "fundperformancesinceinceptionSelection",
        "data": {
            "selectedProduct": selectedProduct,
            "selectedFund": selectedFund,
            "riskCategory": riskCategory,
            "inceptionPeriod": inceptionPeriod,
            "componentName": componentName
        },
        "product": {
            "productId": productId
        }
    })
}

export function giftcitycampaignsubmitNow(leadId,leadSource, mobileNo, emailId, dob, income, education, occupation, gender, componentName, productId) {
    window.adobeDataLayer.push({
        "event": "giftcitycampaignsubmitNow",
        "data": {
            "leadId": leadId,
            "leadSource":leadSource,
            "mobileNo": mobileNo,
            "emailId": emailId,
            "dob": dob,
            "income": income,
            "education": education,
            "occupation": occupation,
            "gender": gender,
            "componentName": componentName
        },
        "product": {
            "productId": productId
        }
    })
}

//this function will fire when user click on mic icon on search box
export function miciconClick(componentName,productId){
    window.adobeDataLayer.push({
        "event": "miciconClick",
            "data":{
                "componentName":componentName
            },
            "product":{
                "productId":productId
            }
    });
}

//this function will fire when user searches any product through voice after clicking on mic icon
export function speechtotextSearch(searchTerm,noofitemsCaptured,componentName,productId){
    window.adobeDataLayer.push({
        "event": "speechtotextSearch",
            "data":{
                "searchTerm":searchTerm,
                "noofitemsCaptured":noofitemsCaptured,
                "componentName":componentName
            },
            "product":{
                "productId":productId
            }
    });
}

//when user enter any search term and press enter
export function headerinternalSearch(searchTerm,componentName,productId){
    window.adobeDataLayer.push({
        "event":"headerinternalSearch",
        "data":{
            "searchTerm":searchTerm,
            "componentName":componentName  
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when user enters any search term and click on any suggested item
export function suggestedsearchClick(searchTerm,suggestedsearchTerm,componentName,productId){
    window.adobeDataLayer.push({
        "event": "suggestedsearchClick",
            "data":{
                "searchTerm":searchTerm,
                "suggestedsearchTerm":suggestedsearchTerm,
                "componentName":componentName
            },
            "product":{
                "productId":productId
            }
    });
}

//this function will fire when user click on any trending search item
export function searchboxbannerClick(bannerTitle,bannerPosition,componentName,productId){
    window.adobeDataLayer.push({
        "event": "searchboxbannerClick",
            "data":{
                "bannerTitle":bannerTitle,
                "bannerPosition":bannerPosition,
                "componentName":componentName
            },
            "product":{
                "productId":productId
            }
    });
}

//this function will fire when user click on proceed button of pay premium

export function paypremiumproceedClick(policyNo,dob,componentName,mobileNo,emailId,productId){
    window.adobeDataLayer.push({
        "event":"paypremiumproceedClick",
        "data":{
            "policyNo":policyNo,
            "dob":dob,
            "mobileNo":mobileNo,
            "emailId":emailId,
            "componentName":componentName  
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on submit now cta on gift city campaign page
export function giftcitysubmitNow(leadId,leadSource,mobileNo,emailId,dob,education,occupation,gender,componentName,productId){
	window.adobeDataLayer.push({
    	"event":"giftcitysubmitNow",
    	"data":{
        	"leadId":leadId,
            "leadSource":leadSource,
        	"mobileNo":mobileNo,
        	"emailId":emailId,
        	"dob":dob,
        	"education":education,
        	"occupation":occupation,
        	"gender":gender,
        	"componentName":componentName
    	},
    	"product":{
        	"productId":productId
    	}
	})
}

//this function will fire when user click on login button

export function loginbuttonClick(policyNo,dob,mobileNo,customerType,applicationId,componentName){
    window.adobeDataLayer.push({
        "event":"loginbuttonClick",
        "data":{
            "policyNo":policyNo,
            "dob":dob,
            "customerType":customerType,
            "mobileNo":mobileNo,
            "applicationId":applicationId,
            "componentName":componentName
        }
    })
}

//this function will fire when user click on submit button of loan against policy

export function lapSubmit(policyNo,emailId,mobileNo,eligibleloanAmount,requiredloanAmount,componentName){
    window.adobeDataLayer.push({
        "event":"lapSubmit",
        "data":{
            "policyNo":policyNo,
            "mobileNo":mobileNo,
            "eligibleloanAmount":eligibleloanAmount,
            "requiredloanAmount":requiredloanAmount,
            "emailId":emailId,
            "componentName":componentName
        }
    })
}

export function pwaiconClick(ctaText,componentName,productId){
    window.adobeDataLayer.push({
        "event":"pwaiconClick",
        "data":{
            "ctaText":ctaText,
            "componentName":componentName
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on play now
export function quizplaynowctaClick(ctaText,ctaTitle,componentName,productId){
    window.adobeDataLayer.push({
        "event":"quizplaynowctaClick",
        "data":{
            "ctaText":ctaText,
            "ctaTitle":ctaTitle,
            "componentName":componentName  
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on start now india in a minute popup
export function quizStart(ctaText,ctaTitle,componentName,productId){
    window.adobeDataLayer.push({
        "event":"quizStart",
        "data":{
            "ctaText":ctaText,
            "ctaTitle":ctaTitle,
            "componentName":componentName  
        },
        "product":{
            "productId":productId
        }
    })
}

//when user successfully submit the india in a minute quiz
export function quizComplete(componentName,productId){
    window.adobeDataLayer.push({
        "event":"quizComplete",
        "data":{
            "componentName":componentName  
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on submit on quiz form
export function quizformSubmit(optedOption,coverageAmount,planName,expectedReturn,componentName,productId){
    window.adobeDataLayer.push({
        "event":"quizformSubmit",
        "data":{
            "optedOption":optedOption,
            "coverageAmount":coverageAmount,
            "planName":planName,
            "expectedReturn":expectedReturn,
            "componentName":componentName  
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on video to initiate it
export function playvideoInitiate(videoName,componentName,productId){
    window.adobeDataLayer.push({
        "event":"playvideoInitiate",
        "data":{
            "videoName":videoName,
            "componentName":componentName  
        },
        "product":{
            "productId":productId
        }
    })
}

//category and support page form buttons 

export function generatequotestepOne(planName,dob,gender,resident,componentName,productId){
    window.adobeDataLayer.push({
        "event":"generatequotestepOne",
        "data":{
            "planName":planName,
            "dob":dob,
            "gender":gender,
            "resident":resident,
            "componentName":componentName  
        },
        "product":{
            "productId":productId
        }
    })
}

export function generatequotestepTwo(planName,mobileNo,emailId,pinCode,occupation,annualIncome,optingforlimitedPeriod,leadId,leadSource,componentName,productId){
    window.adobeDataLayer.push({
        "event":"generatequotestepTwo",
        "data":{
            "planName":planName,            
            "mobileNo":mobileNo,
            "emailId":emailId,
            "pinCode":pinCode,
            "occupation":occupation,
            "annualIncome":annualIncome,
            "optingforlimitedPeriod":optingforlimitedPeriod,
            "leadId":leadId,
            "leadSource":leadSource,
            "componentName":componentName  
        },
        "product":{
            "productId":productId
        }
    })
}

