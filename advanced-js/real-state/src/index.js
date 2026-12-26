import { propertiesArr as props } from '../res/data/data.js'
import { placeholder_obj as placeholder } from '../res/data/placeholderObj.js';

const contEl = document.querySelector('.container');

const getDomString = (properties=placeholder) => {
    return properties.map( (prop) => {
        
        const {
            location, 
            currency,
            price,
            description,
            rooms,
            image,
            area
        } = prop

        return `<section class="card">
                    <img src="${image}" alt="property-image">
                    <div class="card-right">
                        <h2>${location}</h2>
                        <h3>${currency} ${price}</h3>
                        <p>${description}</p>
                        <h3>${area} m&sup2</h3>
                    </div> 
                </section>`
    }).join('\n')
}

function renderHTML(domEl, domStr) {
    domEl.innerHTML = domStr;
}

const domStr = getDomString(props)
renderHTML(contEl, domStr)