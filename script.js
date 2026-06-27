const filters = {
    brightness: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%",
    },
    contrast: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%",
    },
    exposure: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%",
    },
    saturation: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%",
    },
    hueRotation: {
        value: 100,
        min: 0,
        max: 360,
        unit: "deg",

    },
    blur: {
        value: 0,
        min: 0,
        max: 200,
        unit: "px",
    },
    grayscale: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%",

    },
    sepia: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%",
    },
    opacity: {
        value: 100,
        min: 0,
        max: 100,
        unit: "%",
    },
    invert: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%",
    },
}


let filterContainer = document.querySelector(".filters");

// function for creating filters by js 

function createFilterElement(name, unit = "%", value, min, max){
    const div = document.createElement("div");
    div.classList.add("filter");

    const input = document.createElement("input");
    input.min = min;
    input.max = max;
    input.value = value;
    input.id = name;
    input.type = "range";

    const p = document.createElement("p");
    p.textContent = name;

    div.appendChild(input);
    div.appendChild(p);


    return div;
}

// object.key> filters object ke ander jitni keys hugi wo ek array me dega. 
// or hum array ke upar foreach laga denge. 

Object.keys(filters).forEach(key=>{

    // keys will be printed in the console 
    // console.log(key);

    // keys values will be printed in the console 
    // console.log(filters [key]);

    // both key and value will be printed in the console 
    // console.log(key, filters[key]);

    // ye object ki keys ki jitni values hai usko createelement wale function m bhejenge 

    const filterElement = createFilterElement(
        key,
        filters[key].unit,
        filters[key].value,
        filters[key].min,
        filters[key].max
    );
        // console.log(filterElement);

        // filterContainer.appendChild(filterElement);
        filterContainer.appendChild(filterElement);
});