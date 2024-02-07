import {renderddropdown} from "./render.js"

/**API To fetch Data on basis of the folder path author  */
export function apipdfDetail() {
    return new Promise(function (resolve, reject) {

        var folderpath = document.querySelector(".download_period-wrapper .folderpath").value;
        callGetAPI(apiConfig.apipdfDetail + "?path=" + folderpath, {}).then(function (resp) {
            if (document.querySelectorAll(".download_period-wrapper .input_wrapper[data-dropdown-key]").length != 0) {
                renderddropdown(resp);
            }
        }).catch(function (err) {
            reject(err)
        })
    })
}