function createElementWithName(tagName, className = "", idName = "") {
    const myElement = document.createElement(tagName);

    if (className) {
        myElement.classList.add(className);
    }

    if (idName) {
        myElement.id = idName;
    }

    return myElement;
}

function checkAndRemoveElement(e1, e2) {
    if (document.querySelector(e1).contains(document.querySelector(e2))) {
        document.querySelector(e2).remove();
    }
}

export {createElementWithName, checkAndRemoveElement};