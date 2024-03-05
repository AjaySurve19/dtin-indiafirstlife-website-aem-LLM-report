import { renderdropdown,individualfundDetails} from "./render";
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
                highPerforming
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
