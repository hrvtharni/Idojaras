document.getElementById('search-btn').addEventListener('click', osziIdojaras);

document.getElementById('city-input').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        osziIdojaras();
    }
});

async function osziIdojaras() {
    const varos = document.getElementById('city-input').value.trim();
    if (!varos) return alert('Kérlek, írj be egy várost!');

    const tempKijelzo = document.getElementById('temperature');
    const infoKijelzo = document.getElementById('weather-info');
    const varosKijelzo = document.getElementById('city-name');

    tempKijelzo.innerText = "⏳";
    infoKijelzo.innerText = "Keresés...";

    try {
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(varos)}&count=1&language=hu&format=json`;
        const geoValasz = await fetch(geoUrl);
        const geoAdat = await geoValasz.json();

        if (!geoAdat.results || geoAdat.results.length === 0) {
            tempKijelzo.innerText = "--°C";
            infoKijelzo.innerText = "A település nem található.";
            return;
        }

        const { latitude, longitude, name } = geoAdat.results[0];
        varosKijelzo.innerText = name;

        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m&timezone=auto`;
        const weatherValasz = await fetch(weatherUrl);
        const weatherAdat = await weatherValasz.json();

        const aktualisHofok = Math.round(weatherAdat.current.temperature_2m);
        
        tempKijelzo.innerText = `${aktualisHofok}°C`;
        infoKijelzo.innerText = "Sikeresen lekérve a legfrissebb adatok alapján!";

    } catch (hiba) {
        console.error(hiba);
        tempKijelzo.innerText = "❌";
        infoKijelzo.innerText = "Hiba történt a letöltés során.";
    }
}

window.onload = osziIdojaras;