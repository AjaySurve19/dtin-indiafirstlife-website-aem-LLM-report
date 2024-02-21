import {renderddropdown} from "./render.js"
import {renderAllcards} from "./render.js"
/**API To fetch Data on basis of the folder path author  */
export function apipdfDetail() {
    return new Promise(function (resolve, reject) {

        var folderpath = document.querySelectorAll(".invester-relation .folderpath");
        folderpath.forEach(function (element) {
            callGetAPI(apiConfig.apipdfDetail + "?path=" + element.value, {}).then(function (resp) {
                if (document.querySelectorAll(".invester-relation .medi-addr[data-dropdown-key]").length != 0) {
                    renderddropdown(resp,element.value);
                } else {
                    renderAllcards(resp,element.value);
                }
            }).catch(function (err) {
                reject(err)
            })
        }
        )
    })
}