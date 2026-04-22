import { pwaiconClick } from "../../../analytics/js/data-layer";

window.addEventListener('appinstalled', () => {
    pwaiconClick("Install", "PWA Icon", "");
});