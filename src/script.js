import "./styles.css";
import { checkAndRemoveElement } from "./DOMHelpers";
import { buildHomePage } from "./home-page";
import { buildMenu } from "./menu-page";
import { buildAbout } from "./about-page";

const divGradientOverlay = document.querySelector(".gradient-overlay");
const btnHome = document.querySelector("#btnHome");
const btnMenu = document.querySelector("#btnMenu");
const btnAbout = document.querySelector("#btnAbout");

btnHome.addEventListener("click", () => {
    checkAndRemoveElement(".gradient-overlay", ".title-container");
    checkAndRemoveElement(".gradient-overlay", "#content");
    buildHomePage(divGradientOverlay);
});

btnMenu.addEventListener("click", () => {
    checkAndRemoveElement(".gradient-overlay", ".title-container");
    checkAndRemoveElement(".gradient-overlay", "#content");
    buildMenu(divGradientOverlay);
});

btnAbout.addEventListener("click", () => {
    checkAndRemoveElement(".gradient-overlay", ".title-container");
    checkAndRemoveElement(".gradient-overlay", "#content");
    buildAbout(divGradientOverlay);
});

buildHomePage(divGradientOverlay);