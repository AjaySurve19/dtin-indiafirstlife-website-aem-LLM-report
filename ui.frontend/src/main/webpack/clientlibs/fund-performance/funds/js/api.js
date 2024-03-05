import { renderdropdown, individualfundDetails } from "./render";
import { funddropdown } from "./fundfactsheet";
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
            funddropdown(resp); 
        } 
    }).catch(function (err) {
        reject(err)
    })

}
