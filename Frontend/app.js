function get(id) {
    return document.getElementById(id);
}

function safe(value) {
    const box = document.createElement("div");
    box.textContent = value ?? "";
    return box.innerHTML;
}

function message(id, text, type = "") {
    get(id).innerHTML = `<div class="message ${type}">${text}</div>`;
}

function loading(id, text) {
    message(id, `<span class="spinner"></span>${safe(text)}`);
}

async function api(url, options = {}) {
    const response = await fetch(url, options);
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
        throw new Error(data.detail || "Server error: " + response.status);
    }
    return data;
}

// --- Session State (Officer, Selected Farmer & Farmer Language) ---
let session = JSON.parse(localStorage.getItem("cropwise_session") || "null");
let lastPredictionContext = null;
let activeSlipContext = null;
let historyContexts = {};

function saveSession() {
    if (session) localStorage.setItem("cropwise_session", JSON.stringify(session));
    else localStorage.removeItem("cropwise_session");
}

function renderLanguagePills() {
    const container = get("language-pills");
    if (!container) return;
    const current = get("farmer-language").value || "en";
    container.innerHTML = LANGUAGES.map(lang => `
        <button type="button" class="lang-pill ${lang.code === current ? "active" : ""}" data-lang="${lang.code}">
            ${safe(lang.native)}
        </button>
    `).join("");
    container.querySelectorAll(".lang-pill").forEach(btn => {
        btn.addEventListener("click", () => setFarmerGateLanguage(btn.dataset.lang));
    });
}

function setFarmerGateLanguage(code) {
    const valid = getLanguageMeta(code).code;
    const select = get("farmer-language");
    if (select) select.value = valid;
    document.querySelectorAll("#language-pills .lang-pill").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.lang === valid);
    });
}

function fillSlipLanguageSelect() {
    const select = get("slip-language-select");
    if (!select) return;
    select.innerHTML = LANGUAGES.map(lang =>
        `<option value="${lang.code}">${safe(lang.native)}</option>`
    ).join("");
}

async function setSessionLanguage(code, persistToServer = true) {
    const valid = getLanguageMeta(code).code;
    if (!session) return;
    session.language = valid;
    saveSession();

    if (get("session-language")) get("session-language").value = valid;
    if (get("slip-language-select")) get("slip-language-select").value = valid;

    if (lastPredictionContext) renderSlipActionBar();
    if (activeSlipContext && !get("slip-modal").hidden) {
        renderSlipModal();
    }

    if (persistToServer && session.farmer_id) {
        try {
            await api(`/farmers/${session.farmer_id}/language`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ preferred_language: valid })
            });
        } catch (_err) {
            // Keep local selection even if network/DB update fails transiently
        }
    }
}

function updateAppUI() {
    if (session && session.officer_id && session.farmer_id) {
        session.language = getLanguageMeta(session.language || "en").code;
        saveSession();
        get("auth-screen").hidden = true;
        get("app-shell").hidden = false;
        get("active-session-label").textContent =
            `Officer: ${session.username} | Farmer: ${session.farmer_name}`;
        if (get("session-language")) get("session-language").value = session.language;
        get("predict-farmer-subtitle").textContent =
            `Predicting for Farmer: ${session.farmer_name}`;
        get("history-subtitle").textContent =
            `Saved crop recommendations for ${session.farmer_name}.`;
        loadLocations();
        showPage("home");
    } else if (session && session.officer_id) {
        get("auth-screen").hidden = false;
        get("app-shell").hidden = true;
        get("auth-step-login").hidden = true;
        get("auth-step-farmer").hidden = false;
        get("welcome-officer").textContent =
            `Signed in as Agricultural Officer (${session.username}). Select or add a farmer and choose their known language.`;
        renderLanguagePills();
        setFarmerGateLanguage(session.language || "en");
        loadFarmers();
    } else {
        get("auth-screen").hidden = false;
        get("app-shell").hidden = true;
        get("auth-step-login").hidden = false;
        get("auth-step-farmer").hidden = true;
    }
}

get("login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const role = get("login-role").value;
    const username = get("login-username").value.trim();
    const password = get("login-password").value.trim();

    try {
        const res = await api("/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ role, username, password })
        });
        session = {
            officer_id: res.officer_id,
            username: res.username,
            farmer_id: null,
            farmer_name: "",
            language: "en"
        };
        saveSession();
        get("login-message").innerHTML = "";
        updateAppUI();
    } catch (err) {
        message("login-message", safe(err.message), "error");
    }
});

async function loadFarmers() {
    const farmers = await api("/farmers?officer_id=" + session.officer_id);
    get("farmer-select").innerHTML = '<option value="">Choose a farmer</option>';
    farmers.forEach(f => {
        const lang = getLanguageMeta(f.preferred_language || "en").code;
        get("farmer-select").innerHTML += `<option value="${f.id}" data-lang="${safe(lang)}">${safe(f.name)}</option>`;
    });
}

get("farmer-select").addEventListener("change", () => {
    const select = get("farmer-select");
    const opt = select.options[select.selectedIndex];
    if (opt && opt.value) {
        setFarmerGateLanguage(opt.dataset.lang || "en");
    }
});

get("farmer-language").addEventListener("change", (e) => {
    setFarmerGateLanguage(e.target.value);
});

get("add-farmer").addEventListener("click", async () => {
    const name = get("farmer-name").value.trim();
    const preferred_language = get("farmer-language").value || "en";
    if (!name) return message("farmer-message", "Enter farmer name first.", "error");

    try {
        const farmer = await api("/farmers", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, officer_id: session.officer_id, preferred_language })
        });
        await loadFarmers();
        get("farmer-select").value = farmer.id;
        setFarmerGateLanguage(farmer.preferred_language || preferred_language);
        get("farmer-name").value = "";
        message("farmer-message", `Added ${safe(farmer.name)} (${safe(getLanguageMeta(preferred_language).native)}). Click Open CropWise below.`);
    } catch (err) {
        message("farmer-message", safe(err.message), "error");
    }
});

get("enter-site-btn").addEventListener("click", async () => {
    const select = get("farmer-select");
    if (!select.value) {
        return message("farmer-message", "Please select or add a farmer first.", "error");
    }
    const chosenLanguage = getLanguageMeta(get("farmer-language").value || "en").code;
    session.farmer_id = Number(select.value);
    session.farmer_name = select.options[select.selectedIndex].text;
    session.language = chosenLanguage;
    saveSession();
    try {
        await api(`/farmers/${session.farmer_id}/language`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ preferred_language: chosenLanguage })
        });
    } catch (_err) {
        // Proceed cleanly even if language update endpoint is unavailable
    }
    get("farmer-message").innerHTML = "";
    updateAppUI();
});

get("session-language").addEventListener("change", (e) => {
    setSessionLanguage(e.target.value);
});

function switchFarmer() {
    session.farmer_id = null;
    session.farmer_name = "";
    session.language = "en";
    lastPredictionContext = null;
    saveSession();
    closeSlipModal();
    get("predict-message").innerHTML = "";
    get("slip-action-bar").innerHTML = "";
    get("weather-panel").innerHTML = "";
    get("crop-stage").innerHTML = "";
    get("fertilizer-stage").innerHTML = "";
    updateAppUI();
}

function logout() {
    session = null;
    lastPredictionContext = null;
    saveSession();
    closeSlipModal();
    get("login-password").value = "";
    updateAppUI();
}

// --- Navigation ---
const pages = ["home", "predict", "crop-guide", "history", "analysis", "about"];

function showPage(name) {
    pages.forEach(page => {
        get(page).hidden = page !== name;
    });

    document.querySelectorAll(".nav-button").forEach(button => {
        button.classList.toggle("active", button.dataset.page === name);
    });

    if (name === "history") loadHistory();
    if (name === "crop-guide") loadCropGuide();

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// --- Locations ---
let locations = {};

async function loadLocations() {
    if (Object.keys(locations).length) return;
    try {
        const data = await api("/locations");
        locations = data.states || {};
        fillStates(get("state"));
        fillStates(get("analysis-state"));
    } catch (error) {
        message("predict-message", "Could not load states. Check the server.", "error");
    }
}

function fillStates(select) {
    select.innerHTML = '<option value="">Choose a state</option>';
    Object.keys(locations).sort().forEach(state => {
        select.innerHTML += `<option value="${safe(state)}">${safe(state)}</option>`;
    });
}

function fillDistricts(stateSelect, districtSelect) {
    const districts = locations[stateSelect.value] || [];
    districtSelect.innerHTML = '<option value="">Choose a district</option>';
    districts.forEach(district => {
        districtSelect.innerHTML += `<option value="${safe(district)}">${safe(district)}</option>`;
    });
    districtSelect.disabled = districts.length === 0;
}

get("state").addEventListener("change", () => fillDistricts(get("state"), get("district")));
get("analysis-state").addEventListener("change", () => fillDistricts(get("analysis-state"), get("analysis-district")));

// --- Stepper & Prediction ---
function goToStep(number) {
    get("step-1").hidden = number !== 1;
    get("step-2").hidden = number !== 2;
    get("dot-1").className = number === 1 ? "active" : "done";
    get("dot-2").className = number === 2 ? "active" : "";
}

get("next-button").addEventListener("click", () => {
    const state = get("state").value;
    const district = get("district").value;
    if (!state || !district) {
        message("predict-message", "Please choose state and district.", "error");
        return;
    }
    get("chosen-place").textContent = district + ", " + state;
    get("predict-message").innerHTML = "";
    goToStep(2);
});

get("back-button").addEventListener("click", () => goToStep(1));

function weatherCard(name, value, unit) {
    return `
        <div class="weather-card">
            <div class="name">${name}</div>
            <span class="value">${safe(value)}</span>
            <span class="unit">${unit}</span>
        </div>`;
}

function showWeather(result) {
    const weather = result.historical_weather || {};
    get("weather-panel").innerHTML = `
        <h3 class="section-title">Weather Context</h3>
        <div class="weather-grid">
            ${weatherCard("Temperature", weather.temperature, "°C")}
            ${weatherCard("Humidity", weather.humidity, "%")}
            ${weatherCard("Rainfall", weather.rainfall, "mm")}
        </div>
        <p class="weather-note">${safe(result.weather_note || "")}</p>`;
}

function showCrops(result) {
    const crops = result.top_3_crops || [];
    if (!crops.length) {
        message("crop-stage", "No crop recommendations found.", "error");
        return;
    }

    let html = '<h3 class="section-title">Your Crop Recommendations</h3><div class="result-grid">';
    crops.forEach((crop, index) => {
        const description = crop.description || "Recommendation based on the model inputs.";
        if (index === 0) {
            html += `
                <article class="top-crop">
                    <span class="label">★ TOP MODEL MATCH</span>
                    <h3>${safe(crop.crop)}</h3>
                    <div class="confidence">${safe(crop.confidence)}%</div>
                    <p class="crop-reason">${safe(description)}</p>
                </article>`;
        } else {
            html += `
                <article class="other-crop">
                    <span class="rank-mini">0${index + 1}</span>
                    <div>
                        <h3>${safe(crop.crop)}</h3>
                        <div class="confidence">${safe(crop.confidence)}% confidence</div>
                        <p class="crop-reason">${safe(description)}</p>
                    </div>
                </article>`;
        }
    });

    html += `</div>
        <p class="small-note">
        Confidence is the model's estimated probability, not a guarantee of yield.
        Saved to ${safe(session.farmer_name)}'s History.
        </p>`;
    get("crop-stage").innerHTML = html;
}

function showFertilizer(result) {
    const list = result.fertilizer_advice || [];
    if (!list.length) return;

    get("fertilizer-stage").innerHTML = `
        <h3 class="section-title">Fertilizer Advisor</h3>
        <div class="tab-row">${list.map((item, i) =>
            `<button type="button" class="tab" onclick="showAdvice(${i})">${safe(item.crop)}</button>`).join("")}
        </div>
        <div id="advice-box"></div>`;
    window.adviceList = list;
    showAdvice(0);
}

function showAdvice(i) {
    const item = window.adviceList[i];
    document.querySelectorAll(".tab").forEach((tab, n) => tab.classList.toggle("active", n === i));

    const rows = item.checks.map(c => `
        <tr>
            <td>${safe(c.name)}</td>
            <td>${safe(c.yours)}</td>
            <td>${safe(c.low)} to ${safe(c.high)}</td>
            <td><span class="level ${c.level}">${c.level}</span></td>
        </tr>`).join("");

    get("advice-box").innerHTML = `
        <div class="chart-card">
            <h3>Step 1: Your values compared with ${safe(item.crop)}</h3>
            <table class="proof-table">
                <tr><th>Value</th><th>Yours</th><th>Normal for crop</th><th>Result</th></tr>
                ${rows}
            </table>
            <p class="small-note">Normal range = 10th to 90th percentile of ${safe(item.records)} dataset records where ${safe(item.crop)} was the dominant crop.</p>
        </div>
        <div class="chart-card">
            <h3>Step 2: Advice based on the comparison</h3>
            <ul class="advice-list">${item.actions.map(a => `<li>${safe(a)}</li>`).join("")}</ul>
        </div>
        <div class="chart-card">
            <h3>Step 3: Fertilizer to apply per hectare</h3>
            <p>Nutrients: <b>N ${item.dose.N}</b> · <b>P₂O₅ ${item.dose.P2O5}</b> · <b>K₂O ${item.dose.K2O}</b> kg</p>
            <p>Bags: <b>Urea ${item.products.Urea} kg</b> · <b>SSP ${item.products.SSP} kg</b> · <b>MOP ${item.products.MOP} kg</b></p>
            <p class="small-note">Phosphorus and potassium are not in the soil data, so their standard doses are used. Get a soil test and confirm with your local agriculture office.</p>
        </div>`;
}

get("predict-form").addEventListener("submit", async event => {
    event.preventDefault();

    const details = {
        farmer_id: session.farmer_id,
        state: get("state").value,
        district: get("district").value,
        season: get("season").value,
        ph: Number(get("ph").value),
        nitrogen: Number(get("nitrogen").value),
        soc: Number(get("soc").value),
        clay: Number(get("clay").value),
        sand: Number(get("sand").value)
    };

    get("slip-action-bar").innerHTML = "";
    get("weather-panel").innerHTML = "";
    get("crop-stage").innerHTML = "";
    get("fertilizer-stage").innerHTML = "";
    lastPredictionContext = null;

    if (details.clay + details.sand > 100) {
        message("predict-message", "Clay and sand cannot exceed 100%.", "error");
        return;
    }

    get("predict-button").disabled = true;
    loading("predict-message", "Checking soil and weather...");

    try {
        const result = await api("/predict", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(details)
        });

        if (result.error) {
            message("predict-message", safe(result.error), "error");
        } else if (result.status === "Out of Range") {
            let rows = "";
            (result.invalid_values || []).forEach(item => {
                const name = item.feature.replace("soil_", "").replace("_0_30cm", "").replace(/_/g, " ");
                rows += `<tr><td>${safe(name)}</td><td>${safe(item.value)}</td><td>${safe(item.minimum)} to ${safe(item.maximum)}</td></tr>`;
            });
            get("predict-message").innerHTML = `
                <div class="message error">Some values are outside the accepted range. No crop recommendation was made.</div>
                <div class="chart-card"><table><tr><th>Feature</th><th>Value</th><th>Accepted Range</th></tr>${rows}</table></div>`;
        } else if (result.status === "Anomaly Detected") {
            message("predict-message", safe(result.message), "error");
        } else if (result.status === "Success") {
            get("predict-message").innerHTML = "";
            lastPredictionContext = {
                farmerName: session.farmer_name,
                officerName: session.username,
                state: details.state,
                district: details.district,
                season: result.season || details.season,
                soil: {
                    ph: details.ph,
                    nitrogen: details.nitrogen,
                    soc: details.soc,
                    clay: details.clay,
                    sand: details.sand
                },
                result,
                createdAt: new Date().toISOString()
            };
            renderSlipActionBar();
            showWeather(result);
            showCrops(result);
            showFertilizer(result);
        } else {
            message("predict-message", safe(result.message || "Prediction failed."), "error");
        }
    } catch (error) {
        message("predict-message", safe(error.message), "error");
    }

    get("predict-button").disabled = false;
});

// --- Printable Farmer Advisory Slip ---
function renderSlipActionBar() {
    if (!lastPredictionContext) return;
    const langMeta = getLanguageMeta(session.language || "en");
    get("slip-action-bar").innerHTML = `
        <div class="slip-banner">
            <div>
                <span class="eyebrow">FARMER HANDOVER SLIP</span>
                <h3>Advisory slip ready in ${safe(langMeta.native)}</h3>
                <p>Includes Top 3 crops, fertilizer guide, and soil/weather details for <strong>${safe(session.farmer_name)}</strong>.</p>
            </div>
            <div class="slip-banner-actions">
                <button type="button" class="button button-outline button-small" onclick="openSlipModal(lastPredictionContext, false)">Preview Slip</button>
                <button type="button" class="button button-primary button-small" onclick="openSlipModal(lastPredictionContext, true)">Print Slip for Farmer</button>
            </div>
        </div>`;
}

function renderSlipModal() {
    if (!activeSlipContext) return;
    const lang = getLanguageMeta(session ? session.language : "en").code;
    get("slip-print-area").innerHTML = buildFarmerSlipHTML(activeSlipContext, lang);
}

function openSlipModal(context, autoPrint = false) {
    if (!context) return;
    activeSlipContext = context;
    fillSlipLanguageSelect();
    const lang = getLanguageMeta(session ? session.language : "en").code;
    get("slip-language-select").value = lang;
    renderSlipModal();
    get("slip-modal").hidden = false;
    if (autoPrint) {
        setTimeout(() => window.print(), 150);
    }
}

function closeSlipModal() {
    const modal = get("slip-modal");
    if (modal) modal.hidden = true;
}

get("slip-language-select").addEventListener("change", (e) => {
    setSessionLanguage(e.target.value);
});
get("print-slip-btn").addEventListener("click", () => window.print());
get("close-slip-btn").addEventListener("click", closeSlipModal);
get("slip-modal").addEventListener("click", (e) => {
    if (e.target.id === "slip-modal") closeSlipModal();
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !get("slip-modal").hidden) closeSlipModal();
});

function printHistorySlip(predictionId) {
    const ctx = historyContexts[predictionId];
    if (ctx) openSlipModal(ctx, false);
}

// --- History (Per Farmer) ---
const emptyHistory = "No consultations yet for this farmer. Make a prediction first.";

async function loadHistory() {
    loading("history-list", "Loading history...");
    try {
        const rows = await api("/history?farmer_id=" + session.farmer_id);
        if (!rows.length) {
            message("history-list", emptyHistory);
            return;
        }

        historyContexts = {};
        let html = "";
        rows.forEach(row => {
            const crops = (row.prediction_result || {}).top_3_crops || [];
            const date = row.created_at ? new Date(row.created_at + "Z").toLocaleString() : "";
            const cropHTML = crops.map((crop, i) =>
                `<span class="crop-tag ${i === 0 ? "first" : ""}">${safe(crop.crop)} ${safe(crop.confidence)}%</span>`
            ).join("");

            const canPrintSlip = row.status === "Success" && crops.length > 0;
            if (canPrintSlip) {
                historyContexts[row.id] = {
                    farmerName: session.farmer_name,
                    officerName: session.username,
                    state: row.state,
                    district: row.district,
                    season: row.season,
                    soil: {
                        ph: row.ph,
                        nitrogen: row.nitrogen,
                        soc: row.soc,
                        clay: row.clay,
                        sand: row.sand
                    },
                    result: row.prediction_result,
                    createdAt: row.created_at ? row.created_at + "Z" : null
                };
            }

            html += `
                <div class="history-item" id="item-${row.id}">
                    <div class="history-info">
                        <h3>${safe(row.district)}, ${safe(row.state)}</h3>
                        <p>${safe(row.season)} season · ${safe(date)}</p>
                        <p>${cropHTML || safe(row.status)}</p>
                    </div>
                    <div class="history-buttons">
                        ${canPrintSlip ? `<button type="button" class="button button-outline button-small" onclick="printHistorySlip(${row.id})">Print Slip</button>` : ""}
                        <button class="delete-button" onclick="deleteItem(${row.id})">Delete</button>
                    </div>
                </div>`;
        });
        get("history-list").innerHTML = html;
    } catch (error) {
        message("history-list", safe(error.message), "error");
    }
}

async function deleteItem(predictionId) {
    if (!confirm("Delete this prediction?")) return;
    try {
        await api("/history/" + predictionId, { method: "DELETE" });
        await loadHistory();
    } catch (error) {
        alert("Could not delete: " + error.message);
    }
}

get("clear-history").addEventListener("click", async () => {
    if (!confirm(`Delete all saved consultations for ${session.farmer_name}?`)) return;
    try {
        await api("/history?farmer_id=" + session.farmer_id, { method: "DELETE" });
        message("history-list", emptyHistory);
    } catch (error) {
        alert(error.message);
    }
});

// --- District Analysis ---
const colors = ["#e6b94f", "#477c4c", "#173d2d", "#c9743a", "#8a6fb0"];

function statCard(name, value) {
    return `<div class="stat-card"><div class="name">${safe(name)}</div><div class="value">${safe(value)}</div></div>`;
}

function barChart(crops) {
    const biggest = crops[0].records || 1;
    let html = '<div class="chart-card"><h3>Dominant Crop Records</h3>';
    crops.forEach((crop, index) => {
        const width = crop.records / biggest * 100;
        html += `
            <div class="bar-row">
                <span>${safe(crop.crop)}</span>
                <div class="bar-track"><div class="bar-fill" style="width:${width}%;background:${colors[index % 5]}"></div></div>
                <span>${safe(crop.records)}</span>
            </div>`;
    });
    return html + "</div>";
}

function donutChart(crops) {
    const total = crops.reduce((sum, crop) => sum + crop.records, 0) || 1;
    let start = 0, stops = [], legend = "";
    crops.forEach((crop, index) => {
        const share = crop.records / total * 100;
        stops.push(`${colors[index % 5]} ${start}% ${start + share}%`);
        legend += `<li><span class="dot" style="background:${colors[index % 5]}"></span>${safe(crop.crop)} ${share.toFixed(1)}%</li>`;
        start += share;
    });
    return `
        <div class="chart-card">
            <h3>Share of Top Crops</h3>
            <div class="donut-wrap">
                <div class="donut" style="background:conic-gradient(${stops.join(",")})"><div class="donut-center">TOP<br>${crops.length}</div></div>
                <ul class="legend">${legend}</ul>
            </div>
        </div>`;
}

get("analysis-form").addEventListener("submit", async event => {
    event.preventDefault();
    const state = get("analysis-state").value;
    const district = get("analysis-district").value;
    if (!state || !district) {
        message("analysis-result", "Please choose state and district.", "error");
        return;
    }

    loading("analysis-result", "Loading district analysis...");
    try {
        const url = `/district-analysis?state=${encodeURIComponent(state)}&district=${encodeURIComponent(district)}`;
        const data = await api(url);
        if (!data.crops || !data.crops.length) {
            message("analysis-result", "No records found for this district.", "error");
            return;
        }
        const leader = data.crops[0];
        get("analysis-result").innerHTML = `
            <h3 class="section-title">${safe(data.district)}, ${safe(data.state)}</h3>
            <div class="stat-cards">
                ${statCard("Records Analysed", data.total_records)}
                ${statCard("Different Crops", data.unique_crops)}
                ${statCard("Leading Crop", leader.crop)}
                ${statCard("Leader Share", (leader.records / data.total_records * 100).toFixed(1) + "%")}
            </div>
            <div class="chart-grid">${barChart(data.crops)}${donutChart(data.crops)}</div>
            <p class="small-note">This analysis shows historical dominant-crop records. It is not a future production forecast.</p>`;
    } catch (error) {
        message("analysis-result", safe(error.message), "error");
    }
});

// --- Crop Guide ---
let cropList = [];

async function loadCropGuide() {
    if (cropList.length) return;
    get("crop-container").innerHTML = '<p>Loading crop information...</p>';
    try {
        cropList = await api("/crop-guide");
        fillCompareLists();
        showCropCards();
    } catch (error) {
        message("crop-container", "Could not load crop guide: " + safe(error.message), "error");
    }
}

function mainSeason(crop) {
    const seasons = Object.entries(crop.season_data || {});
    seasons.sort((a, b) => b[1] - a[1]);
    return seasons[0] ? seasons[0][0] : "Not available";
}

function showCropCards() {
    const search = get("crop-search").value.toLowerCase().trim();
    const season = get("crop-season").value;
    const filtered = cropList.filter(crop =>
        crop.crop_name.toLowerCase().includes(search) &&
        (!season || (crop.season_data && crop.season_data[season]))
    );

    get("crop-count").textContent = filtered.length + " crops";
    get("crop-container").innerHTML = filtered.map(crop => {
        const index = cropList.indexOf(crop);
        return `
            <article class="crop-card">
                <img data-crop="${safe(crop.crop_name)}" src="/static/hero.jpg" alt="${safe(crop.crop_name)} crop">
                <div class="crop-card-body">
                    <span class="crop-season">${safe(mainSeason(crop))}</span>
                    <h3>${safe(crop.crop_name)}</h3>
                    <p>${safe(crop.record_count)} historical records</p>
                    <button type="button" onclick="viewCrop(${index})">View Details</button>
                </div>
            </article>`;
    }).join("") || '<p class="empty-note">No crops match your search.</p>';
    loadCropPhotos();
}

function rangeText(name, range) {
    if (!range) return "Not available";
    const unit = name === "Temperature" ? " °C" : name === "Rainfall" ? " mm" :
        name === "Soil pH" ? " pH" : ["Clay", "Sand"].includes(name) ? "%" : " g/kg";
    return range.low + " – " + range.high + unit;
}

function rangeBar(name, range) {
    if (!range) return "";
    const limits = {
        "Soil pH": [0, 14], "Nitrogen": [0, 12], "Organic carbon": [0, 60],
        "Clay": [0, 100], "Sand": [0, 100], "Temperature": [-20, 40], "Rainfall": [0, 5000]
    };
    const [min, max] = limits[name];
    const left = Math.max(0, Math.min(100, (range.low - min) / (max - min) * 100));
    const width = Math.max(2, Math.min(100 - left, (range.high - range.low) / (max - min) * 100));
    return `<div class="range-track"><span style="left:${left}%;width:${width}%"></span></div>`;
}

function conditionRows(conditions) {
    return Object.entries(conditions || {}).map(([name, range]) => `
        <div class="condition-row">
            <div><b>${safe(name)}</b><span>${safe(rangeText(name, range))}</span></div>
            ${rangeBar(name, range)}
        </div>`).join("");
}

function viewCrop(index) {
    const crop = cropList[index];
    const seasons = Object.entries(crop.season_data || {})
        .sort((a, b) => b[1] - a[1])
        .map(([name, count]) => `${name} (${count})`).join(", ");

    get("crop-info").innerHTML = `
        <img data-crop="${safe(crop.crop_name)}" src="/static/hero.jpg" alt="${safe(crop.crop_name)} crop">
        <span class="eyebrow">CROP PROFILE</span>
        <h2 id="crop-detail-title">${safe(crop.crop_name)}</h2>
        <p><b>Seasons in dataset:</b> ${safe(seasons || "Not available")}</p>
        <p><b>Historical records:</b> ${safe(crop.record_count)}</p>
        <h3>Observed growing conditions</h3>
        ${conditionRows(crop.conditions)}
        <p class="small-note">${safe(crop.source_note)}</p>`;
    get("crop-popup").hidden = false;
    loadCropPhotos();
}

function closeCrop() {
    get("crop-popup").hidden = true;
}

function fillCompareLists() {
    const options = cropList.map(crop =>
        `<option value="${safe(crop.crop_name)}">${safe(crop.crop_name)}</option>`).join("");
    get("compare-one").innerHTML = options;
    get("compare-two").innerHTML = options;
    if (cropList.length > 1) get("compare-two").selectedIndex = 1;
}

function compareCrops() {
    const first = cropList.find(crop => crop.crop_name === get("compare-one").value);
    const second = cropList.find(crop => crop.crop_name === get("compare-two").value);
    if (!first || !second || first === second) {
        message("compare-result", "Please select two different crops.", "error");
        return;
    }

    const rows = ["Season", ...Object.keys(first.conditions || {})];
    get("compare-result").innerHTML = `
        <div class="compare-table-wrap"><table class="compare-table">
            <tr><th>Growing condition</th><th>${safe(first.crop_name)}</th><th>${safe(second.crop_name)}</th></tr>
            ${rows.map(name => {
                if (name === "Season") return `<tr><th>Most recorded season</th><td>${safe(mainSeason(first))}</td><td>${safe(mainSeason(second))}</td></tr>`;
                return `<tr><th>${safe(name)}</th><td>${safe(rangeText(name, first.conditions[name]))}</td><td>${safe(rangeText(name, second.conditions[name]))}</td></tr>`;
            }).join("")}
        </table></div>
        <p class="small-note">Comparison uses observed historical dataset ranges, not a declaration that one crop is better. Review local agronomic advice before making cultivation decisions.</p>`;
}

get("crop-search").addEventListener("input", showCropCards);
get("crop-season").addEventListener("change", showCropCards);
get("compare-button").addEventListener("click", compareCrops);
get("crop-popup").addEventListener("click", event => {
    if (event.target.id === "crop-popup") closeCrop();
});

// Start app on login/farmer gate
updateAppUI();
