async function updateData() {

    try {

        const response = await fetch("/data");
        const data = await response.json();


        // Temperatur anzeigen
        document.getElementById("currentTemperature").textContent =
            data.temp === null ? "--" : data.temp;


        // Luftfeuchtigkeit anzeigen
        document.getElementById("humidityValue").textContent =
            data.hum === null ? "--" : data.hum;


        // Aktuellen Modus anzeigen
        updateModeDisplay(data.mode);


        // Richtigen Button markieren
        updateModeButtons(data.mode);

    } catch (error) {

        console.log("Keine Verbindung zum ESP32");

    }
}



async function setMode(value) {

    try {

        const response =
            await fetch("/mode?value=" + value);


        if (response.ok) {

            // Nach dem Umschalten neue Daten vom ESP holen
            updateData();

        } else {

            console.log("Modus konnte nicht geändert werden");

        }

    } catch (error) {

        console.log("Keine Verbindung zum ESP32");

    }

}



function updateModeDisplay(mode) {

    const modeText =
        document.getElementById("modeStatus");


    if (mode === "off") {

        modeText.textContent = "Aus";

    } else if (mode === "cooling") {

        modeText.textContent = "Kühlen";

    } else if (mode === "heating") {

        modeText.textContent = "Heizen";

    }

}



function updateModeButtons(mode) {

    document
        .getElementById("modeOff")
        .classList.remove("active");

    document
        .getElementById("modeCooling")
        .classList.remove("active");

    document
        .getElementById("modeHeating")
        .classList.remove("active");


    if (mode === "off") {

        document
            .getElementById("modeOff")
            .classList.add("active");

    }

    if (mode === "cooling") {

        document
            .getElementById("modeCooling")
            .classList.add("active");

    }

    if (mode === "heating") {

        document
            .getElementById("modeHeating")
            .classList.add("active");

    }

}



// Beim Öffnen sofort Daten laden
updateData();


// Danach alle 2 Sekunden aktualisieren
setInterval(updateData, 2000);