import { pwaiconClick } from "../../../analytics/js/data-layer";

window.addEventListener('appinstalled', () => {
    console.log('PWA installed successfully');
    pwaiconClick("Install", "PWA Icon", "");
});