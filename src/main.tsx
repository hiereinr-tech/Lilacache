import "./style.css";
import { initLilacacheApp } from "./diary";

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLilacacheApp);
} else {
    initLilacacheApp();
}
