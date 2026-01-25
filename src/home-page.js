import { createElementWithName } from "./DOMHelpers";
import dinerImage from "./images/diner-display.png";

const buildTitle = function(element) {
    const titleContainer = createElementWithName("div", "title-container");
    const title = createElementWithName("div", "title")

    const restrauntName = createElementWithName("p", "", "restrauntName");
    const restrauntSlogan = createElementWithName("p", "", "restrauntSlogan");
    restrauntName.textContent = "Judy's Cosmic Diner";
    restrauntSlogan.textContent = "Zipping By or Strolling Through, Stop By Judy's If You're A Foodie!";

    title.append(restrauntName, restrauntSlogan);
    titleContainer.appendChild(title);
    element.appendChild(titleContainer);
}

const buildHomePage = function(element) {
    const divContent = createElementWithName("div", "", "content");
    const divContainerHP = createElementWithName("div", "container-HP");

    const divDesc = createElementWithName("div", "desc");
    const pBlurb = createElementWithName("p", "", "blurb");
    const pLocaltionBlurb = createElementWithName("p", "", "localtionBlurb");
    pBlurb.textContent = "The premier express-way diner of the Sol system. Judy's kitchen is open on all days of the cosmic calender. Come relax with a Blorraf Shake and a variety of Dumnthist or if you're feeling adventuous try the local classics such black coffee and pancakes. Then let your hair down in our comfy leather booths (or one of our Oloon baths). So let Judy show you what this corner of the Galaxy has to offer!";
    pLocaltionBlurb.innerHTML = "<br>Located 3.14 skips from Ada-Majoris. Orbiting the moon Triton of Neptune. Roughly 30AU from the local star.";

    const divPhotos = createElementWithName("div", "photos");
    const imgPhoto = createElementWithName("img");
    imgPhoto.src = dinerImage;
    imgPhoto.alt = "Space diner collage";

    const divReviews = createElementWithName("div", "reviews");
    const pReview = createElementWithName("p", "", "review");

    divDesc.append(pBlurb, pLocaltionBlurb);
    divPhotos.appendChild(imgPhoto);
    divReviews.appendChild(pReview);
    divContainerHP.append(divDesc, divPhotos, divReviews);
    divContent.appendChild(divContainerHP);

    buildTitle(element);
    element.appendChild(divContent);

    //-------------------------------cycle reviews-------------------------------//

    let i = 0;
    const arrReview = [];
    arrReview[0] = "5/5 Best classic dining experince this side of the galaxy <br>- Galactic Culinary Institute";
    arrReview[1] = "5 Moons. Spiritally refreshing. Phisically relaxing. A place to forget your worries <br>- Grog & Co.";
    arrReview[2] = "6/7 Forks. The Earth (local planet) dishes are exotic, yet wildly addictive. A must try for all! <br>- Edith Eats You Magazine"
    arrReview[3] = "Platinum Pan Recipient <br>- One of only 4000 restraunts this quadrant to recieve this reward";
    
    pReview.innerHTML = arrReview[0];
    
    setInterval(changeReview, 5000);

    function changeReview() {
        pReview.classList.replace("show", "hide");

        setTimeout(() => {
            pReview.innerHTML = arrReview[i];
            pReview.classList.replace("hide", "show");
        }, 1000);

        i++;
        
        if (i >= arrReview.length) {i = 0;};
    }
}

export {buildHomePage};