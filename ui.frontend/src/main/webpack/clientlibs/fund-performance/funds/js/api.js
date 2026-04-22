import { renderdropdown, individualfundDetails, groupBy } from "./render";
import { funddropdown } from "./fundfactsheet";
import { productshtml } from "./productsuggestion";
import { chartgenerate} from "./apexscript"
// import { inputfieldInteraction } from "../../../analytics/js/data-layer";
import { downloadDocument, filterAppy } from "../../../analytics/js/data-layer";

var fundetails = null;
/**Graphql  api to fetch the Data from fundPerformance content Fragment*/
export function fundsapiquery(event, dropitem) {
  // let lang='_locale: "'+document.getElementsByTagName('html')[0].getAttribute('lang')+'"';
  let lang='_locale: "en"';
  var requestBody = {
    query: `
        {
            fundPerformanceList(
              ${lang}
            ){
              items{
                productuin,
                productname,
                productuinno,
                productuinno,
                productcode,
                fundcategorization,
                fundname,
                fundcode,
                inceptiondate,
                fundnav,
                strategy,
                riskcategory,
                sfinnumber,
                assetallocation,
                fundsize,
                fundmanager,
                benchmark,
                highperforming,
                asOfDate,
                numberOfYearsRetur,
                returnsPercentage,
                cust_type,
                irrInception,
                irrTenYears,
                irrSevenYears
                irrFiveYears
                irrTwoYears,
                irrOneYears,
                irrSixMonths,
                irrThreeMonths,
                irrOneMonth
              }
            }
          }
          
      `,
    variables: {}
  }

  callgraphqlAPI(requestBody).then(function (response) {
    fundetails = response.data.fundPerformanceList.items;
    if (dropitem != null && dropitem != undefined) {
      renderdropdown(event, dropitem, fundetails)
    }
    individualfundDetails(event, fundetails);
  }).catch(function (e) {
    console.error(e)
  })

}
export function dropdownitems(response) {
  document.querySelectorAll(".ifl-fund-performance .input_wrapper-drop").forEach(function (drop) {
    let dropitem = drop.getAttribute("data-dropdown-key").trim();
    drop.querySelector(".dropdown_wrap .dropdown-content").addEventListener("click", function (event) {
      var fieldName = event.target.closest('.input_wrapper').querySelector(".input_label").innerText.trim();
      var componentName = 'fund performance';
      // inputfieldInteraction(fieldName, componentName, '');
      filterAppy(event.target.closest("li").innerText.trim() ,fieldName, componentName, '');
      if (fundetails == null) {
        fundsapiquery(event, dropitem);
      } else {
        renderdropdown(event, dropitem, response)
      }
    });
  });
}

export function fundfactsheetsapi(fundname) {
  var fundfact = document.querySelector(".ifl-fund-performance .fund-detail-main .individualcard .fund-factsheet").getAttribute("data-fundfactpdf");
  callGetAPI(apiConfig.apipdfDetail + "?path=" + fundfact + "/" + fundname.toLowerCase(), {}).then(function (resp) {
    if (document.querySelectorAll(".ifl-fund-performance .fund-detail-main .individualcard .fund-factsheet .input_wrapper[data-dropdown-key]").length != 0) {
      if (resp.responseJson.hasOwnProperty("message")) {
        document.querySelector(".fund-factsheet").style.display = "none"
      } else {
        if (document.querySelector(".fund-factsheet").style.display == 'none') {
          document.querySelector(".fund-factsheet").style.display = "block"
        }
        document.querySelector(".factsheet-card [data-fundpdf]").href = resp.responseJson[0].url + ".coredownload.inline.pdf";
        funddropdown(resp);
      }
    }
    document.querySelector(".factsheet-card [data-fundpdf]").addEventListener("click",function(e){
      downloadDocument(e.currentTarget.closest(".factsheet-card").querySelector("li span").innerText.trim(),"","",window.location.href.split("/").pop().split(".")[0].split("#")[0],"")
    })
  }).catch(function (err) {
    reject(err)
  })

}

export function productsapi(fundname) {
  var requestBody = {
    query: `
        {
            fundPerformanceList(
              filter:{fundname:{
                
                _expressions:[{
                  value:"${fundname}"
                }]
              }}
            ){
              items{
                fundname,
                productname
              }
            }
          }
      `,
    variables: {}
  }

  callgraphqlAPI(requestBody).then(function (response) {
    var products = response.data.fundPerformanceList.items;
    var productname = groupBy(products, "productname");
    var productstring = "";
    productname = Object.keys(productname);
    for (var i = 0; i < productname.length; i++) {
      productstring += '{value:"' + productname[i] + '", _operator: CONTAINS}';
      if (i < (productname.length - 1)) {
        productstring += ","
      }
    }
    productsDetailsApi(productstring);
  }).catch(function (e) {
    console.error(e)
  })

}

export function productsDetailsApi(products) {

  var requestBody = {
    query: `
        {
            productConfiguratorList(
              filter:{
              productName:{
                 _logOp: OR,
                _expressions:[${products}
                ]
              }
              }
            ){
              items{
                _path,
                      productName,
                productDescription{
                  markdown
                },
                productImage {
                    html
                  },
                productBenefits{
                  html
                },
                porductDetailPageUrl{
                  html
                },
                productBuyNowUrlAndCtaText{
                  html
                }
              }
            }
          }
      `,
    variables: {}
  }
  callgraphqlAPI(requestBody).then(function (response) {
    if (response.data.productConfiguratorList.items.length > 0) {
      if (document.querySelector(".individualcard .poduct").style.display == 'none') {
        document.querySelector(".individualcard .poduct").style.display = "block";
      }
      productshtml(response.data.productConfiguratorList.items);
    } else {
      document.querySelector(".individualcard .poduct").style.display = "none";
    }

  }).catch(function (e) {
    console.error(e)
  })
}


export function charttokenization(requestobj) {


  let apiUrl = apiConfig.tokenbasedapi;
  //var data = "grant_type=client_credentials&client_id=ff82fdc39d4a4a36a31683ab5f60aedf&client_secret=YWIyOWE3YjMtZGFjYS00MmM3LWIyM2MtYjA5NmVmZmZhZjhl";
  var data = new FormData();
  data.append("siteidentifier", "WebsiteToken");
  var xhr = new XMLHttpRequest();

  xhr.addEventListener("readystatechange", function () {
    if (this.readyState === 4) {
      var access_token = JSON.parse(this.responseText).access_token;
      chartdata(access_token, requestobj);
    }
  });

  xhr.open("POST", apiUrl);
  //xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
  //xhr.setRequestHeader("Authorization", "Basic ZmY4MmZkYzM5ZDRhNGEzNmEzMTY4M2FiNWY2MGFlZGY6WVdJeU9XRTNZak10WkdGallTMDBNbU0zTFdJeU0yTXRZakE1Tm1WbVptWmhaamhs");

  xhr.send(data);

}

function chartdata(access_token, requestobj) {

  var req={};
  var inceptionflag = false;

  if (requestobj.hasOwnProperty("calender")) {
    delete requestobj.calender;
    req = requestobj;
  } else { 
    if (requestobj.toLowerCase().includes("inception")) {
      inceptionflag = true;
      req["StartDate"] = "";
      req["EndDate"] = "";
    } else { 
      req = calculateDates(requestobj);
    }
    
  }
 
  req['fundcode'] =document.querySelector(".ifl-fund-performance .individualcard [data-fundcode]").getAttribute("data-fundcode");
  req['inception'] = inceptionflag;
  
  var requestJson = {
    "requestJson": { "data": aes.encrypt(secretKey, JSON.stringify(req)) },
    "headerJson": {
      "Authorization": "Bearer " + access_token
    }
  }
  let apiUrl = apiConfig.fundhistory;
  // let apiUrl = "https://apig.indiafirstlife.com/website_data/getFundDetails";

  callPostAPI(apiUrl, requestJson).then(function (resp) {
  //   var resp = [
  //     { "EffectiveDate": '20240601', "UnitPrice": "28.5" },
  //     { "EffectiveDate": '20240626', "UnitPrice": "30" },
  //     { "EffectiveDate": '20230605', "UnitPrice": "28.75" },
  //     { "EffectiveDate": '20230608', "UnitPrice": "28.65" },
  //     { "EffectiveDate": '20230615', "UnitPrice": "29.55" },
  //     { "EffectiveDate": '20230618', "UnitPrice": "29.4"}
    // ]
    var resp = JSON.parse(aes.decrypt(secretKey, resp.responseJson.response));
    resp = resp['fundList'];
    chartgenerate(resp,document.querySelector(".ifl-fund-performance .individualcard [data-fundname]").getAttribute("data-fundname"));
    // if (resp.statusCode == 200 && resp.responseJson.header.responseMessage == 'SUCCESS' && !resp.responseJson.errorMessage) {
    //   var response = resp.responseJson.response;
    //   console.log(response)
    //   chartgenerate(response);
    // } else {
    //   console.log(response);
    // }
  }).catch(function (err) {
    console.error(err);
  });

}

function calculateDates(interval) {
  var endDate = new Date(); // Today's date
  var startDate = new Date();

  switch (interval) {
    case '1 year':
      startDate.setFullYear(endDate.getFullYear() - 1);
      break;
    case '2 years':
      startDate.setFullYear(endDate.getFullYear() - 2);
      break;
    case '3 years':
      startDate.setFullYear(endDate.getFullYear() - 3);
      break;
    case '5 years':
      startDate.setFullYear(endDate.getFullYear() - 5);
      break;
    case '6 months':
      startDate.setMonth(endDate.getMonth() - 6);
      break;
    case '3 months':
      startDate.setMonth(endDate.getMonth() - 3);
      break;
    case '1 months':
      startDate.setMonth(endDate.getMonth() - 1);
      break;
    default:
      startDate.setMonth(endDate.getMonth());
      break;
  }
  var formattedStartDate = startDate.getFullYear() +
    ('0' + (startDate.getMonth() + 1)).slice(-2) +
    ('0' + startDate.getDate()).slice(-2);
  var formattedEndDate = endDate.getFullYear() +
    ('0' + (endDate.getMonth() + 1)).slice(-2) +
    ('0' + endDate.getDate()).slice(-2);
  return { StartDate: formattedStartDate, EndDate: formattedEndDate };
}