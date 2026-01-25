import { createElementWithName } from "./DOMHelpers";
import ronto from "./images/menu-food/Ronto-Wraps.jpg";
import hagra from "./images/menu-food/Hagro_biscuit.jpg";
import steakeggs from "./images/menu-food/steak-8852578_1280.jpg";
import romulan from "./images/menu-food/romulan-vodka.jpg";
import shadow from "./images/menu-food/shadowbrockertini.jpg";
import coffee from "./images/menu-food/coffee-843278_1280.jpg";

let menuItems = {};

menuItems[0] = {name: "Ronto Wrap", cost: "1200CC", imgSrc: ronto, desc: "Ronto meat served on a flat piece of bread topped with slaw and clutch sauce or emulsauce"};
menuItems[1] = {name: "Hagra Biscuit", cost: "800CC", imgSrc: hagra, desc: "Glutenous dough (your choice of blue, white or wholemeal) top with our thick secret ingredient nutrient rich paste"};
menuItems[2] = {name: "Steak and Eggs", cost: "1850CC", imgSrc: steakeggs, desc: "A popular local dish. Cow meat processed and cooked served with 3 fried chicken eggs and potatoes"};
menuItems[3] = {name: "Romulan Ale", cost: "1200CC", imgSrc: romulan, desc: "A premium version of the popular galaxy wide drink. Our brews have been aged for 55 years!"};
menuItems[4] = {name: "Shadowbrokertini", cost: "1800CC", imgSrc: shadow, desc: "Imported directly from Choras Den! This drink has a bold taste with sour undertones and a kick that you'll be feeling all week"};
menuItems[5] = {name: "Black Coffee", cost: "500CC", imgSrc: coffee, desc: "A popular local drink. A dark bitter drink drank by the local inhabitants of Earth to provide a short boost of energy"};


const buildMenu = function(element) {
    const divContent = createElementWithName("div", "", "content");
    const divContainerMenu = createElementWithName("div", "container-menu");

    for (let i = 0; i < 6; i++) {
        const divMenuItem = createElementWithName("div", "menu-item");
        const spnItem = createElementWithName("span");

        const pMTitle = createElementWithName("p", "m-title");
        pMTitle.textContent = menuItems[i].name;
        const pMCost = createElementWithName("p", "m-cost");
        pMCost.textContent = menuItems[i].cost;
        const imgMenu = createElementWithName("img");
        imgMenu.src = menuItems[i].imgSrc;
        const pMDesc = createElementWithName("p", "m-desc");
        pMDesc.textContent = menuItems[i].desc;

        spnItem.append(pMTitle, pMCost);
        divMenuItem.append(spnItem, imgMenu, pMDesc);
        divContainerMenu.appendChild(divMenuItem);
    }

    divContent.appendChild(divContainerMenu);
    element.appendChild(divContent);
}

export {buildMenu};