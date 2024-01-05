import {renderddropdown} from "./render.js"

/**API To fetch Data on basis of the folder path author  */
export function apipdfDetail() {
    return new Promise(function (resolve, reject) {

        var folderpath = document.querySelector(".invester-relation .folderpath").value;
        callGetAPI(apiConfig.apipdfDetail + "?path=" + folderpath, {}).then(function (resp) {
            renderddropdown(resp);
        }).catch(function (err) {
            reject(err)
        })
    })
}