document.addEventListener('DOMContentLoaded', function () {
    let scriptAlreadyAppended = false;

    let smsButton = document.querySelectorAll('.gotquery-flex .sms-img');

    smsButton.forEach(function (smsEleButton) {
        smsEleButton.addEventListener('click', function () {
            // if (!scriptAlreadyAppended) {
            //     addScript({
            //         src: "https://bot.orimon.ai/deploy/index.js",
            //         customAvatar: "true",
            //         tenantId: "41c3f34c-fd27-450c-9d8d-0b38ecf50356"
            //     });
            //     scriptAlreadyAppended = true;
            // }
            chatscriptloadChat();
        });
    });
});

function addScript(attributes) {
    var s = document.createElement('script');
    for (var key in attributes) {
        if (attributes.hasOwnProperty(key)) {
            s.setAttribute(key, attributes[key]);
            console.log(s);
        }
    }
    document.body.appendChild(s);
}


function chatscriptloadChat() {
    let script = document.createElement("script");
    script.src = "https://bot.orimon.ai/deploy/index.js";
    script.setAttribute("tenantId", "41c3f34c-fd27-450c-9d8d-0b38ecf50356");
    script.setAttribute("customAvatar", "true");
    document.body.appendChild(script);
}
