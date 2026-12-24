
// 1. Select HTML elements
const category = document.getElementById("category");
const inputValue = document.getElementById("inputValue");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const result = document.getElementById("result");
const resultText = document.getElementById("resultText");
const convertButton = document.getElementById("convertButton");
const swapButton = document.getElementById("swapButton");
const errorMessage = document.getElementById("errorMessage");

// 2. Define available units
const units = {
    length: {
        km: 1000,
        m: 1,
        cm: 0.01,
        mm: 0.001,
        mile: 1609.344
    },

    mass: {
        kg: 1,
        g: 0.001,
        mg: 0.000001,
        lb: 0.45359237,
        ton: 1000
    },

    temperature: {
        Celsius: "C",
        Fahrenheit: "F",
        Kelvin: "K"
    }
};

// 3. Fill unit dropdowns
function updateUnits() {
    const selectedCategory = category.value;
    const availableUnits = Object.keys(units[selectedCategory]);

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    availableUnits.forEach(function(unit) {
        const option1 = document.createElement("option");
        option1.value = unit;
        option1.textContent = unit;

        const option2 = document.createElement("option");
        option2.value = unit;
        option2.textContent = unit;

        fromUnit.appendChild(option1);
        toUnit.appendChild(option2);
    });

    if (availableUnits.length > 1) {
        toUnit.selectedIndex = 1;
    }

    clearResult();
}

// 4. Convert length and mass
function convertStandard(value, from, to, selectedCategory) {
    const baseValue = value * units[selectedCategory][from];

    return baseValue / units[selectedCategory][to];
}

// 5. Convert temperature
function convertTemperature(value, from, to) {
    let celsius;

    // Convert to Celsius first
    if (from === "Celsius") {
        celsius = value;
    } else if (from === "Fahrenheit") {
        celsius = (value - 32) * 5 / 9;
    } else {
        celsius = value - 273.15;
    }

    // Convert Celsius to destination unit
    if (to === "Celsius") {
        return celsius;
    } else if (to === "Fahrenheit") {
        return (celsius * 9 / 5) + 32;
    } else {
        return celsius + 273.15;
    }
}

// 6. Perform conversion
function convert() {
    const value = inputValue.value.trim();
    const selectedCategory = category.value;
    const from = fromUnit.value;
    const to = toUnit.value;

    errorMessage.textContent = "";
    result.value = "";

    if (value === "" || !Number.isFinite(Number(value))) {
        showError("Please enter a valid number.");
        return;
    }

    const number = Number(value);

    if (
        selectedCategory === "temperature" &&
        from === "Kelvin" && number < 0
    ) {
        showError("Kelvin cannot be negative.");
        return;
    }

    if (
        selectedCategory === "temperature" &&
        from === "Celsius" && number < -273.15
    ) {
        showError("Temperature cannot be below absolute zero.");
        return;
    }

    if (
        selectedCategory === "temperature" &&
        from === "Fahrenheit" && number < -459.67
    ) {
        showError("Temperature cannot be below absolute zero.");
        return;
    }

    let convertedValue;

    if (selectedCategory === "temperature") {
        convertedValue = convertTemperature(number, from, to);
    } else {
        convertedValue = convertStandard(
            number,
            from,
            to,
            selectedCategory
        );
    }

    const roundedResult = Number(convertedValue.toPrecision(10));

    result.value = roundedResult;
    resultText.textContent =
        `${number} ${from} = ${roundedResult} ${to}`;
}

// 7. Display errors
function showError(message) {
    errorMessage.textContent = message;
    resultText.textContent = "Unable to convert";
    result.value = "";
}

// 8. Clear previous result
function clearResult() {
    result.value = "";
    resultText.textContent = "Your result will appear here";
    errorMessage.textContent = "";
}

// 9. Invert units
function swapUnits() {
    const temporaryUnit = fromUnit.value;

    fromUnit.value = toUnit.value;
    toUnit.value = temporaryUnit;

    if (inputValue.value.trim() !== "") {
        convert();
    } else {
        clearResult();
    }
}

// 10. Event listeners
category.addEventListener("change", function() {
    updateUnits();
});

convertButton.addEventListener("click", convert);

swapButton.addEventListener("click", swapUnits);

inputValue.addEventListener("input", function() {
    if (inputValue.value.trim() === "") {
        clearResult();
    } else {
        convert();
    }
});

fromUnit.addEventListener("change", function() {
    if (inputValue.value.trim() !== "") {
        convert();
    }
});

toUnit.addEventListener("change", function() {
    if (inputValue.value.trim() !== "") {
        convert();
    }
});

// 11. Initialize the converter
updateUnits();
