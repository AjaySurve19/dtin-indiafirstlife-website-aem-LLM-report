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
export function employmentdetailsContinue(applicationId,occupation,industryType,orgType,educationQualifucation,annualIncome,politicalyExposed,productId){
    window.adobeDataLayer.push({
        "event":"employmentdetailsContinue",
        "data":{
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
export function uploaddocumentContinue(applicationId,productId){
    window.adobeDataLayer.push({
        "event":"uploaddocumentContinue",
        "data":{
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