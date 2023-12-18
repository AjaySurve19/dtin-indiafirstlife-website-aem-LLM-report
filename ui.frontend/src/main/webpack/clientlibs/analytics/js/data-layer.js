var adobeDataLayer=window.adobeDataLayer||[]

//this function will fire on every page load and pass the relevant information to the function,
export function pageintialization(pageName,pageType,siteSection,siteSubSection,productId){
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
export function basicdetailContinue(proposerType,leadId,quoteId,dob,mobileNo,emailId,gender,insurerRelation,productId){
    window.adobeDataLayer.push({
        "event":"basicdetailContinue",
        "data":{
            "proposerType":proposerType,
            "leadId":leadId,
            "quoteId":quoteId,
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
export function insureddetailNext(insurerRelation,quoteId,productId){
    window.adobeDataLayer.push({
        "event":"insureddetailNext",
        "data":{
            "quoteId":quoteId,
            "insurerRelation":insurerRelation
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on next button on plan detail page
export function plandetailNext(premiumAmount,quoteId,frequency,coverageAmount,paymentTerm,policyTerm,productId){
    window.adobeDataLayer.push({
        "event":"plandetailNext",
        "data":{
            "premiumAmount":premiumAmount,
            "quoteId":quoteId,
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
export function planoptionnextClick(planName,quoteId,productId){
    window.adobeDataLayer.push({
        "event":"planoptionnextClick",
        "data":{
            "planName":planName,
            "quoteId":quoteId
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on next button on investment strategy page
export function investmentstrategyNext(quoteId,selectedStrategy,returnPercentage,productId){
    window.adobeDataLayer.push({
        "event":"investmentstrategyNext",
        "data":{
            "quoteId":quoteId,
            "selectedStrategy":selectedStrategy,
            "returnPercentage":returnPercentage
        },
        "product":{
            "productId":productId
        }
    })
}

//when user click on any cta 
export function ctaInteraction(ctaText,ctaTitle,componentName,productId){
    window.adobeDataLayer.push({
        "event":"ctaInteraction",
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

//when user click on  pay now on review page
export function reviewpaynowClick(quoteId,premiumAmount,frequency,paymentTerm,productId){
    window.adobeDataLayer.push({
        "event":"reviewpaynowClick",
        "data":{
            "quoteId":quoteId,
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
export function proceedtopaymentClick(quoteId,paymentOption,productId){
    window.adobeDataLayer.push({
        "event":"proceedtopaymentClick",
        "data":{
            "quoteId":quoteId,
            "paymentOption":paymentOption 
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire on payment success page load
export function paymentSuccess(quoteId,premiumAmount,paymentOption,status,orderId,policyNo,productId){
    window.adobeDataLayer.push({
        "event":"paymentSuccess",
        "data":{
            "quoteId":quoteId,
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
export function paymentFailed(quoteId,premiumAmount,paymentOption,status,productId){
    window.adobeDataLayer.push({
        "event":"paymentFailed",
        "data":{
            "quoteId":quoteId,
            "premiumAmount":premiumAmount,
            "paymentOption":paymentOption,
            "status":status
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when emandate/ enach process is initiated
export function emandateStarted(quoteId,policyNo,productId){
    window.adobeDataLayer.push({
        "event":"emandteStarted",
        "data":{
            "quoteId":quoteId,
            "policyNo":policyNo
        },
        "product":{
            "productId":productId
        }
    })
}

//this function will fire when emandate/ enach process is completed
export function emandateCompleted(quoteId,policyNo,productId,status){
    window.adobeDataLayer.push({
        "event":"emandateCompleted",
        "data":{
            "quoteId":quoteId,
            "policyNo":policyNo,
            "status":status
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
export function knowledgecenterInteraction(tabTitle,ctaText,ctaTitle,componentName,productId){
    window.adobeDataLayer.push({
        "event":"knowledgecenterInteraction",
        "data":{
            "ctaText":ctaText,
            "tabTitle":tabTitle,
            "ctaTitle":ctaTitle,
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