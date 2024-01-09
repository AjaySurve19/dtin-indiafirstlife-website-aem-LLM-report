import { rendercityDropdown } from "./render";
import { rendercards } from "./render";
import { initMap } from "./map-init"
var branchlist;
/***Graphql Query to Fetch all the Nranch Details */
export function branchapi() {
    var requestBody = {
        query: `
        {
            branchLocatorList {
              items {
                _path
                state
                city
                lat
                lng
                branch_id
                branch_code
                branch_name
                branch_closing_time
                branch_opening_time
                address_first_line {
                  plaintext
                }
                address_second_line {
                  plaintext
                }
                pin
                work_timings
                primary_contact_no
                other_contact_no
              }
            }
          }
          
      `,
        variables: {}
    }

    callgraphqlAPI(requestBody).then(function (response) {
        branchlist = response;
        rendercityDropdown(response);
        rendercards(response);
        initMap(response);
    }).catch(function (e) {
        console.log(e)
    })
}
