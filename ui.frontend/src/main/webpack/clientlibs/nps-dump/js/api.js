export function npsUploadApi(npscsv) {
    return new Promise(function (resolve, reject) {
        // Ensure npscsv is a File object and check if it's empty
        if (!npscsv || !(npscsv instanceof File)) {
            reject("The provided file is not valid.");
            return;
        }

        // Create a new FormData object to append the file
        let formData = new FormData();

        // Append the file to the FormData object
        formData.append("csv", npscsv, npscsv.name); // Include the filename

        // Append other form fields (if any)
        formData.append("rootPath", "/content/dam/ifliwebsite/in/en/nps-comments-content-fragment");
        formData.append("contentFragmentModel", "/conf/ifliwebsite/settings/dam/cfm/models/nps-comments-model");
        formData.append("propertyName", "Full Name");
        formData.append("requestVariations", "false");

        // Prepare the request headers
        const headers = {
            "Authorization": "Basic YWRtaW46YWRtaW4=",
            "Cookie": "cq-authoring-mode=TOUCH"
        };

        // Assuming `apiConfig.npsCsvUpload` contains the correct URL for the API
        let apiUrl = apiConfig.npsCsvUpload;

        // Use XMLHttpRequest to send the FormData with the file
        var xhr = new XMLHttpRequest();
        xhr.open("POST", apiUrl, true);
        xhr.setRequestHeader("Authorization", headers.Authorization);
        xhr.setRequestHeader("Cookie", headers.Cookie);

        // Handle the response
        xhr.onload = function () {
            if (xhr.status === 200) {
                const response = JSON.parse(xhr.responseText);
                if (!response.errorMessage) {
                    console.log(response);
                    if(document.querySelector(".main-form-wrapper .success-message").classList.contains("dsp-none")){
                        document.querySelector(".main-form-wrapper .success-message").innerText = response.response.trim();
                        document.querySelector(".main-form-wrapper .success-message").classList.remove("dsp-none");
                    }
                    if (document.querySelector('.iflloader-section') != "") {
                        if (document.querySelector('.iflloader-section').style.display == 'block') {
                            document.querySelector('.iflloader-section').style.display = "none";
                        }
                    }
                    resolve(response); // Resolve with response data
                } else {
                    console.error("Error in response:", response.errorMessage);
                    if (document.querySelector('.iflloader-section') != "") {
                        if (document.querySelector('.iflloader-section').style.display == 'block') {
                            document.querySelector('.iflloader-section').style.display = "none";
                        }
                    }
                    reject(response); // Reject with error message
                }
            } else {
                console.error("Request failed with status:", xhr.status);
                if (document.querySelector('.iflloader-section') != "") {
                    if (document.querySelector('.iflloader-section').style.display == 'block') {
                        document.querySelector('.iflloader-section').style.display = "none";
                    }
                }
                reject(xhr.status); // Reject with status code if the request fails
            }
        };

        // Handle any errors during the request
        xhr.onerror = function () {
            console.error("Request failed");
            if (document.querySelector('.iflloader-section') != "") {
                if (document.querySelector('.iflloader-section').style.display == 'block') {
                    document.querySelector('.iflloader-section').style.display = "none";
                }
            }
            reject(new Error("Request failed"));
        };

        // Send the FormData with the file
        xhr.send(formData);
    });
}
