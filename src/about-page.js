import { createElementWithName } from "./DOMHelpers";


const buildAbout = function(element) {
    const divContent = createElementWithName("div", "", "content");
    const divContainerAbout = createElementWithName("div", "container-about");

    const divAbout = createElementWithName("div", "about");
    const pAboutBlurb = createElementWithName("p", "", "aboutBlurb");

    const divDivider = createElementWithName("div", "divider");
    
    const divContact = createElementWithName("div", "contact");
    const pFindUs = createElementWithName("p");
    const divlocale = createElementWithName("div");
    const pContactOrbit = createElementWithName("p", "", "contactOrbit");
    const pContactSystem = createElementWithName("p", "", "contactSystem");
    const pContactQuadrant = createElementWithName("p", "", "contactQuadrant");
    const pBlankSpace = createElementWithName("p");
    const pContactPhone = createElementWithName("p", "", "contactPhone");
    const pContactHolo = createElementWithName("p", "", "contactHolo");

    pAboutBlurb.innerHTML = 
    `
    Founded in AC411205 by Judy Lawson, this station was originally a small mining survellance port.
    After being abandoned for 10 years, Judy bought it and spent the next 7 years repairing it with her
    family and turning it into the diner you see today! We wish you enjoy your experince and hope to see
    you at Judy's whenever your passing by.<br><br>- Love Judy and the Gang!
    `;
    
    pFindUs.textContent = "Find Us At:";
    pContactOrbit.textContent = "IES-Station Orbiting Triton (Moon of Neptune)";
    pContactSystem.textContent = "Sol System";
    pContactQuadrant.textContent = "3rd Quadrant";

    pBlankSpace.innerHTML = "&nbsp;";
    pContactPhone.textContent = "Phone: ZP090912939";
    pContactHolo.textContent = "HoloID: 611-245+11eu";

    divlocale.append(pContactOrbit, pContactSystem, pContactQuadrant);
    divContact.append(pFindUs, divlocale, pBlankSpace, pContactPhone, pContactHolo);
    divAbout.appendChild(pAboutBlurb);
    divContainerAbout.append(divAbout, divDivider, divContact);

    divContent.appendChild(divContainerAbout);
    element.appendChild(divContent);
}

export {buildAbout};