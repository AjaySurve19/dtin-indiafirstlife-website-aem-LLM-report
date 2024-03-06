import { renderdropdown, individualfundDetails,groupBy} from "./render";
import { funddropdown } from "./fundfactsheet";
import { productshtml } from "./productsuggestion";
var fundetails = null;
/**Graphql  api to fetch the Data from fundPerformance content Fragment*/
export function fundsapiquery(event,dropitem) { 
    var requestBody = {
        query: `
        {
            fundPerformanceList{
              items{
                _path,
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
                highPerforming,
                asOfDate,
                numberOfYearsRetur,
                returnsPercentage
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
        individualfundDetails(event,fundetails);
    }).catch(function (e) {
        console.log(e)
    })

}
export function dropdownitems(response) {
    document.querySelectorAll(".ifl-fund-performance .input_wrapper-drop").forEach(function (drop) {
        let dropitem = drop.getAttribute("data-dropdown-key").trim();
        drop.querySelector(".dropdown_wrap .dropdown-content").addEventListener("click", function (event) {
            if (fundetails == null) {
                fundsapiquery(event, dropitem);
            } else {
                renderdropdown(event, dropitem, response)
            }
        });
    });
}

export function fundfactsheetsapi(fundname){ 
    var fundfact = document.querySelector(".ifl-fund-performance .fund-detail-main .individualcard .fund-factsheet").getAttribute("data-fundfactpdf");
    callGetAPI(apiConfig.apipdfDetail + "?path=" +fundfact+"/"+fundname.toLowerCase(), {}).then(function (resp) {
      if (document.querySelectorAll(".ifl-fund-performance .fund-detail-main .individualcard .fund-factsheet .input_wrapper[data-dropdown-key]").length != 0) {
        if (resp.responseJson.hasOwnProperty("message")) { 
          document.querySelector(".fund-factsheet").style.display="none"
        } else {
          if (document.querySelector(".fund-factsheet").style.display == 'none') { 
            document.querySelector(".fund-factsheet").style.display="block"
          }
          document.querySelector(".factsheet-card [data-fundpdf]").href = resp.responseJson[0].url + ".coredownload.inline.pdf";
            funddropdown(resp); 
        }   
        } 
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
        for (var i = 0; i < productname.length; i++){
            productstring += '{value:"' + productname[i] + '", _operator: CONTAINS}';
            if (i < (productname.length-1)) { 
                productstring += ","
            }
        }
        productsDetailsApi(productstring);
    }).catch(function (e) {
        console.log(e)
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
        console.log(e)
    })
}