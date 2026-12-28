// ======================================
// MIJN RECEPTEN
// VOLLEDIGE JAVASCRIPT
// ======================================


// ======================================
// ELEMENTEN
// ======================================

const naamInput = document.getElementById("naamInput");
const urlInput = document.getElementById("urlInput");
const categorieInput = document.getElementById("categorieInput");
const nieuweCategorieKnop =
    document.getElementById("nieuweCategorieKnop");

const nieuweCategorieVeld =
    document.getElementById("nieuweCategorieVeld");

const nieuweCategorieInput =
    document.getElementById("nieuweCategorieInput");

const nieuweCategorieOpslaanKnop =
    document.getElementById("nieuweCategorieOpslaanKnop");

const nieuweCategorieAnnulerenKnop =
    document.getElementById("nieuweCategorieAnnulerenKnop");
const notitieInput = document.getElementById("notitieInput");
const favorietInput = document.getElementById("favorietInput");

const opslaanKnop = document.getElementById("opslaanKnop");
const annulerenKnop = document.getElementById("annulerenKnop");
const terugNaarHoofdmenuKnop =
    document.getElementById("terugNaarHoofdmenuKnop");

const startpagina = document.querySelector(".startpagina");
const formulier = document.getElementById("formulier");
const categorieenSectie = document.getElementById("categorieen");
const receptenSectie = document.getElementById("recepten");
const beheerSectie = document.getElementById("beheer");

const startToevoegen = document.getElementById("startToevoegen");
const startCategorieen = document.getElementById("startCategorieen");
const startFavorieten = document.getElementById("startFavorieten");
const startBeheer = document.getElementById("startBeheer");

const categorieKnoppen = document.querySelector(".categorie-knoppen");
const alleReceptenKnop = document.getElementById("allesKnop");
const favorietenKnop = document.getElementById("favorietenKnop");

const receptenLijst = document.getElementById("receptenLijst");
const legeLijst = document.getElementById("legeLijst");
const lijstTitel = document.getElementById("lijstTitel");
const aantalRecepten = document.getElementById("aantalRecepten");

const allesWissenKnop = document.getElementById("allesWissenKnop");
const categorieVerwijderenKnop =
    document.getElementById("categorieVerwijderenKnop");

const categorieVerwijderenVeld =
    document.getElementById("categorieVerwijderenVeld");

const categorieVerwijderenSelect =
    document.getElementById("categorieVerwijderenSelect");

const categorieVerwijderenBevestigenKnop =
    document.getElementById("categorieVerwijderenBevestigenKnop");

const categorieVerwijderenAnnulerenKnop =
    document.getElementById("categorieVerwijderenAnnulerenKnop");

// ======================================
// OPSLAG
// ======================================

const OPSLAG_NAAM = "mijnRecepten";
const EIGEN_CATEGORIEEN_OPSLAG = "mijnEigenCategorieen";
const OPSLAG_VERSIE = 3;

let recepten = [];
let eigenCategorieen = [];

let actieveCategorie = "alles";
let alleenFavorieten = false;
let bewerkIndex = null;


// ======================================
// CATEGORIEËN
// ======================================

const CATEGORIEEN = [
    "Vis",
    "Vlees",
    "Kip",
    "Groente bijgerechten",
    "Aardappel bijgerechten",
    "Snacks",
    "Burgers en Sandwiches",
    "Brood/Bakken",
    "Pasta's",
    "Soepen",
    "Slowcook",
    "Ontbijt",
    "Aziatisch",
    "Indiaas",
    "Italiaans",
    "Nederlands",
    "Engels",
    "Mexicaans",
    "Latin",
    "Afrikaans"
];

const CATEGORIE_ICONEN = {
    "Vis": "🐟",
    "Vlees": "🥩",
    "Kip": "🍗",
    "Groente bijgerechten": "🥦",
    "Aardappel bijgerechten": "🥔",
    "Snacks": "🍟",
    "Burgers en Sandwiches": "🍔",
    "Brood/Bakken": "🥖",
    "Pasta's": "🍝",
    "Soepen": "🍲",
    "Slowcook": "🥘",
    "Ontbijt": "🍳",
    "Aziatisch": "🥢",
    "Indiaas": "🍛",
    "Italiaans": "🇮🇹",
    "Nederlands": "🇳🇱",
    "Engels": "🇬🇧",
    "Mexicaans": "🌮",
    "Latin": "🌎",
    "Afrikaans": "🌍"
};


function categorieIcoon(naam) {
    return CATEGORIE_ICONEN[naam] || "🍴";
}


function alleCategorieNamen() {

    const namen = [
        ...CATEGORIEEN,
        ...eigenCategorieen
    ];

    recepten.forEach(recept => {

        const naam = String(
            recept.categorie || ""
        ).trim();

        if (naam && !namen.includes(naam)) {
            namen.push(naam);
        }

    });

    return namen;

}


// ======================================
// VEILIG OPSLAAN
// ======================================

function slaOp() {

    try {

        localStorage.setItem(
            OPSLAG_NAAM,
            JSON.stringify(recepten)
        );

        localStorage.setItem(
            "mijnReceptenVersie",
            String(OPSLAG_VERSIE)
        );

        return true;

    } catch (fout) {

        console.error(
            "Opslaan mislukt:",
            fout
        );

        alert(
            "Je recepten konden niet worden opgeslagen. Je bestaande gegevens zijn niet bewust verwijderd."
        );

        return false;

    }

}


// ======================================
// RECEPTEN LADEN
// ======================================

function laadRecepten() {

    const opgeslagen =
        localStorage.getItem(OPSLAG_NAAM);

    if (opgeslagen === null) {

        recepten = [];

    } else {

        try {

            const ingelezen =
                JSON.parse(opgeslagen);

            if (!Array.isArray(ingelezen)) {
                throw new Error(
                    "De opgeslagen recepten zijn geen lijst."
                );
            }

            recepten = ingelezen.map(recept => ({

                ...recept,

                naam: String(recept.naam || ""),
                url: String(recept.url || ""),
                categorie: String(recept.categorie || "Overige"),
                notitie: String(recept.notitie || ""),
                favoriet: Boolean(recept.favoriet),

                datum:
                    recept.datum ||
                    new Date().toISOString()

            }));

        } catch (fout) {

            console.error(
                "Recepten konden niet worden geladen:",
                fout
            );

            recepten = [];

            alert(
                "De opgeslagen recepten konden niet worden ingelezen. De bestaande browseropslag is niet aangepast. Gebruik zo nodig je JSON-back-up."
            );

            return;

        }

    }

    laadEigenCategorieen();

}


// ======================================
// EIGEN CATEGORIEËN LADEN
// ======================================

function laadEigenCategorieen() {

    try {

        const opgeslagen =
            localStorage.getItem(
                EIGEN_CATEGORIEEN_OPSLAG
            );

        const lijst =
            opgeslagen
                ? JSON.parse(opgeslagen)
                : [];

        eigenCategorieen =
            Array.isArray(lijst)
                ? lijst.filter(naam =>
                    typeof naam === "string" &&
                    naam.trim() !== "" &&
                    !CATEGORIEEN.includes(naam)
                )
                : [];

    } catch (fout) {

        console.error(
            "Eigen categorieën konden niet worden geladen:",
            fout
        );

        eigenCategorieen = [];

    }

}
// ======================================
// LIJST MET EIGEN CATEGORIEËN VOOR VERWIJDEREN
// ======================================

function vulCategorieVerwijderenSelect() {

    categorieVerwijderenSelect.replaceChildren();

    const eersteOptie =
        document.createElement("option");

    eersteOptie.value = "";
    eersteOptie.textContent = "Kies een categorie";

    categorieVerwijderenSelect.appendChild(
        eersteOptie
    );

    eigenCategorieen.forEach(naam => {

        const optie =
            document.createElement("option");

        optie.value = naam;
        optie.textContent = naam;

        categorieVerwijderenSelect.appendChild(
            optie
        );

    });

}

// ======================================
// EIGEN CATEGORIE VERWIJDEREN
// ======================================

function verwijderEigenCategorie() {

    const naam =
        categorieVerwijderenSelect.value;

    if (!naam) {

        alert("Kies eerst een categorie.");

        return;

    }

    const aantalReceptenInCategorie =
        recepten.filter(
            recept => recept.categorie === naam
        ).length;

    if (aantalReceptenInCategorie > 0) {

        alert(
            "Deze categorie bevat nog recepten en kan daarom niet worden verwijderd."
        );

        return;

    }

    const bevestiging = confirm(
        `Weet je zeker dat je de categorie "${naam}" wilt verwijderen?`
    );

    if (!bevestiging) {
        return;
    }

    eigenCategorieen =
        eigenCategorieen.filter(
            categorie => categorie !== naam
        );

    try {

        localStorage.setItem(
            EIGEN_CATEGORIEEN_OPSLAG,
            JSON.stringify(eigenCategorieen)
        );

    } catch (fout) {

        console.error(
            "Categorie verwijderen mislukt:",
            fout
        );

        alert("De categorie kon niet worden verwijderd.");

        laadEigenCategorieen();

        return;

    }

    categorieVerwijderenVeld.hidden = true;

    vulCategorieSelect();

    render();

    alert(`De categorie "${naam}" is verwijderd.`);

}
// ======================================
// NIEUWE CATEGORIE OPSLAAN
// ======================================

function nieuweCategorieOpslaan() {

    const naam =
        nieuweCategorieInput.value.trim();

    if (!naam) {

        alert("Vul eerst een categorienaam in.");

        nieuweCategorieInput.focus();

        return;

    }

    const bestaat =
        alleCategorieNamen().some(
            categorie =>
                categorie.toLowerCase() === naam.toLowerCase()
        );

    if (bestaat) {

        alert("Deze categorie bestaat al.");

        nieuweCategorieInput.focus();

        return;

    }

    eigenCategorieen.push(naam);

    try {

        localStorage.setItem(
            EIGEN_CATEGORIEEN_OPSLAG,
            JSON.stringify(eigenCategorieen)
        );

    } catch (fout) {

        eigenCategorieen.pop();

        console.error(
            "Nieuwe categorie opslaan mislukt:",
            fout
        );

        alert("De nieuwe categorie kon niet worden opgeslagen.");

        return;

    }

    vulCategorieSelect();

    categorieInput.value = naam;

    nieuweCategorieInput.value = "";

    nieuweCategorieVeld.hidden = true;

    nieuweCategorieKnop.hidden = false;

    render();

}


// ======================================
// NAVIGATIE
// ======================================

function verbergAlleSchermen() {

    startpagina.hidden = true;
    formulier.hidden = true;
    categorieenSectie.hidden = true;
    receptenSectie.hidden = true;
    beheerSectie.hidden = true;

}


function toonStartpagina() {

    verbergAlleSchermen();

    startpagina.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


function toonFormulier() {

    verbergAlleSchermen();

    formulier.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    setTimeout(() => {
        naamInput.focus();
    }, 100);

}


function toonCategorieenScherm() {

    verbergAlleSchermen();

    categorieenSectie.hidden = false;

    renderCategorieKnoppen();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


function toonReceptenScherm() {

    verbergAlleSchermen();

    receptenSectie.hidden = false;

    render();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


function toonBeheerScherm() {

    verbergAlleSchermen();

    beheerSectie.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// ======================================
// TERUGKNOPPEN
// ======================================

function maakTerugKnop(scherm) {

    const knop = document.createElement("button");

    knop.type = "button";
    knop.className = "terug-knop";
    knop.textContent = "← Terug naar hoofdmenu";

    knop.addEventListener(
        "click",
        toonStartpagina
    );

    scherm.prepend(knop);

}


// ======================================
// CATEGORIE SELECT VULLEN
// ======================================

function vulCategorieSelect() {

    categorieInput.replaceChildren();

    const eersteOptie =
        document.createElement("option");

    eersteOptie.value = "";
    eersteOptie.textContent = "Kies een categorie";

    categorieInput.appendChild(
        eersteOptie
    );

    // Alle categorieën ophalen
    const namen = alleCategorieNamen();

    // Categorieën in de keuzelijst plaatsen
    namen.forEach(naam => {

        const optie =
            document.createElement("option");

        optie.value = naam;

        optie.textContent =
            `${categorieIcoon(naam)} ${naam}`;

        categorieInput.appendChild(
            optie
        );

    });

}

// ======================================
// FORMULIER LEEGMAKEN
// ======================================

function formulierLeegmaken() {

    naamInput.value = "";
    urlInput.value = "";
    categorieInput.value = "";
    notitieInput.value = "";

    favorietInput.checked = false;

    bewerkIndex = null;

    opslaanKnop.textContent =
        "🍳 Recept opslaan";

}


// ======================================
// RECEPT OPSLAAN
// ======================================

function slaReceptOp() {

    const naam = naamInput.value.trim();
    const url = urlInput.value.trim();
    const categorie = categorieInput.value;
    const notitie = notitieInput.value.trim();
    const favoriet = favorietInput.checked;

    if (!naam) {
        alert("Vul eerst een naam van het recept in.");
        naamInput.focus();
        return;
    }

    if (!url) {
        alert("Vul eerst een link naar het recept in.");
        urlInput.focus();
        return;
    }

    if (!categorie) {
        alert("Kies eerst een categorie.");
        categorieInput.focus();
        return;
    }

    if (bewerkIndex !== null) {

        recepten[bewerkIndex] = {

            ...recepten[bewerkIndex],

            naam,
            url,
            categorie,
            notitie,
            favoriet

        };

    } else {

        recepten.push({

            id: Date.now(),

            naam,
            url,
            categorie,
            notitie,
            favoriet,

            datum: new Date().toISOString()

        });

    }

    if (!slaOp()) {
        return;
    }

    formulierLeegmaken();

    vulCategorieSelect();

    renderCategorieKnoppen();

    render();

    toonStartpagina();

}


// ======================================
// RECEPT BEWERKEN
// ======================================

function bewerkRecept(index) {

    const recept = recepten[index];

    if (!recept) {
        return;
    }

    vulCategorieSelect();

    naamInput.value = recept.naam || "";
    urlInput.value = recept.url || "";

    categorieInput.value =
        recept.categorie || "";

    notitieInput.value =
        recept.notitie || "";

    favorietInput.checked =
        Boolean(recept.favoriet);

    bewerkIndex = index;

    opslaanKnop.textContent =
        "💾 Wijzigingen opslaan";

    toonFormulier();

}


// ======================================
// CATEGORIEKNOPPEN BIJWERKEN
// ======================================

function renderCategorieKnoppen() {

    if (!categorieKnoppen) {
        return;
    }

    // Alle bestaande categorieën ophalen
    const namen = alleCategorieNamen();

    // Bestaande knoppen ophalen
    let knoppen = Array.from(
        categorieKnoppen.querySelectorAll(
            ".categorie-knop"
        )
    );

    // Ontbrekende categorieknoppen toevoegen
    namen.forEach(naam => {

        const bestaat =
            knoppen.some(
                knop =>
                    knop.dataset.categorie === naam
            );

        if (bestaat) {
            return;
        }

        const knop =
            document.createElement("button");

        knop.type = "button";
        knop.className = "categorie-knop";
        knop.dataset.categorie = naam;

        const naamElement =
            document.createElement("span");

        naamElement.className = "categorie-naam";
        naamElement.textContent =
            `${categorieIcoon(naam)} ${naam}`;

        const aantalElement =
            document.createElement("span");

        aantalElement.className = "categorie-aantal";

        knop.append(
            naamElement,
            aantalElement
        );

        categorieKnoppen.appendChild(knop);

        knoppen.push(knop);

    });


    // Alle categorieknoppen bijwerken
    knoppen.forEach(knop => {

        const naam =
            knop.dataset.categorie;

        if (!naam) {
            return;
        }

        const aantal =
            recepten.filter(
                recept =>
                    recept.categorie === naam
            ).length;

        const telling =
            knop.querySelector(
                ".categorie-aantal"
            );

        if (telling) {

            telling.textContent =
                `(${aantal})`;

        }

        knop.onclick = () => {

            actieveCategorie = naam;

            alleenFavorieten = false;

            toonReceptenScherm();

        };

    });

}


// ======================================
// RECEPTEN FILTEREN
// ======================================

function krijgGefilterdeRecepten() {

    let resultaat = [...recepten];

    if (alleenFavorieten) {

        resultaat =
            resultaat.filter(
                recept => recept.favoriet
            );

    }

    if (actieveCategorie !== "alles") {

        resultaat =
            resultaat.filter(
                recept =>
                    recept.categorie === actieveCategorie
            );

    }

    return resultaat;

}


// ======================================
// DASHBOARD BIJWERKEN
// ======================================

function updateDashboard() {

    if (aantalRecepten) {

        aantalRecepten.textContent =
            `${recepten.length} ${recepten.length === 1 ? "recept" : "recepten"}`;

    }

}


// ======================================
// RECEPTEN TONEN
// ======================================

function toonRecepten() {

    const resultaat =
        krijgGefilterdeRecepten();

    receptenLijst.replaceChildren();

    if (alleenFavorieten) {

        lijstTitel.textContent =
            "❤️ Mijn favorieten";

    } else if (actieveCategorie !== "alles") {

        lijstTitel.textContent =
            `${categorieIcoon(actieveCategorie)} ${actieveCategorie}`;

    } else {

        lijstTitel.textContent =
            "🍴 Mijn recepten";

    }

    legeLijst.hidden =
        resultaat.length !== 0;

    if (resultaat.length === 0) {

        const melding =
            legeLijst.querySelector("p");

        const kop =
            legeLijst.querySelector("h3");

        if (kop) {
            kop.textContent = "Nog geen recepten";
        }

        if (melding) {

            melding.textContent =
                alleenFavorieten
                    ? "Je hebt nog geen favoriete recepten."
                    : actieveCategorie !== "alles"
                        ? "In deze categorie staan nog geen recepten."
                        : "Je hebt nog geen recepten toegevoegd.";

        }

        return;

    }

    resultaat.forEach(recept => {

        const origineleIndex =
            recepten.indexOf(recept);

        receptenLijst.appendChild(
            maakReceptKaart(
                recept,
                origineleIndex
            )
        );

    });

}


// ======================================
// RECEPTKAART MAKEN
// ======================================

function maakReceptKaart(recept, index) {

    const kaart =
        document.createElement("article");

    kaart.className = "recept-kaart";

    const bovenkant =
        document.createElement("div");

    bovenkant.className =
        "recept-bovenkant";

    const titel =
        document.createElement("h3");

    titel.textContent =
        recept.naam;

    const favoriet =
        document.createElement("button");

    favoriet.type = "button";
    favoriet.className = "favoriet-knop";

    favoriet.setAttribute(
        "aria-label",
        "Favoriet wijzigen"
    );

    favoriet.textContent =
        recept.favoriet ? "❤️" : "🤍";

    favoriet.addEventListener("click", () => {

        recepten[index].favoriet =
            !recepten[index].favoriet;

        if (slaOp()) {
            render();
        }

    });

    bovenkant.append(
        titel,
        favoriet
    );

    const categorieLabel =
        document.createElement("span");

    categorieLabel.className =
        "recept-categorie";

    categorieLabel.textContent =
        `${categorieIcoon(recept.categorie)} ${recept.categorie}`;

    const notitie =
        document.createElement("div");

    notitie.className =
        "recept-notitie";

    if (recept.notitie && recept.notitie.trim()) {

        const label =
            document.createElement("span");

        label.className = "notitie-label";
        label.textContent = "💡 MIJN NOTITIE";

        const tekst =
            document.createElement("span");

        tekst.textContent =
            recept.notitie;

        notitie.append(
            label,
            tekst
        );

    } else {

        notitie.classList.add(
            "geen-notitie"
        );

    }

    const acties =
        document.createElement("div");

    acties.className =
        "recept-acties";

    const bekijken =
        document.createElement("a");

    bekijken.className =
        "bekijk-knop";

    bekijken.href =
        recept.url;

    bekijken.target =
        "_blank";

    bekijken.rel =
        "noopener noreferrer";

    bekijken.textContent =
        "🌐 Bekijk recept ↗";

    const bewerken =
        document.createElement("button");

    bewerken.type = "button";
    bewerken.className = "bewerk-knop";
    bewerken.textContent = "✏️ Bewerken";

    bewerken.addEventListener(
        "click",
        () => bewerkRecept(index)
    );

    const verwijderen =
        document.createElement("button");

    verwijderen.type = "button";
    verwijderen.className = "verwijder-knop";
    verwijderen.textContent = "🗑️ Verwijderen";

    verwijderen.addEventListener(
        "click",
        () => verwijderRecept(index)
    );

    acties.append(
        bekijken,
        bewerken,
        verwijderen
    );

    kaart.append(
        bovenkant,
        categorieLabel,
        notitie,
        acties
    );

    return kaart;

}


// ======================================
// FAVORIETEN TONEN
// ======================================

function toonFavorieten() {

    actieveCategorie = "alles";

    alleenFavorieten = true;

    toonReceptenScherm();

}


// ======================================
// ALLE RECEPTEN TONEN
// ======================================

function toonAlles() {

    actieveCategorie = "alles";

    alleenFavorieten = false;

    toonReceptenScherm();

}


// ======================================
// RECEPT VERWIJDEREN
// ======================================

function verwijderRecept(index) {

    const recept = recepten[index];

    if (!recept) {
        return;
    }

    const bevestiging = confirm(
        `Weet je zeker dat je "${recept.naam}" wilt verwijderen?`
    );

    if (!bevestiging) {
        return;
    }

    recepten.splice(index, 1);

    if (slaOp()) {

        renderCategorieKnoppen();

        render();

    }

}


// ======================================
// ALLES WISSEN
// ======================================

function wisAlles() {

    if (recepten.length === 0) {

        alert(
            "Er staan geen recepten in je kookboek."
        );

        return;

    }

    const bevestiging = confirm(
        "Weet je zeker dat je ALLE recepten wilt verwijderen? Dit kan niet ongedaan worden gemaakt."
    );

    if (!bevestiging) {
        return;
    }

    recepten = [];

    if (slaOp()) {

        actieveCategorie = "alles";

        alleenFavorieten = false;

        renderCategorieKnoppen();

        render();

        toonStartpagina();

    }

}


// ======================================
// BACK-UP MAKEN
// ======================================

function datumVoorBestand() {

    const nu = new Date();

    const jaar = nu.getFullYear();

    const maand =
        String(nu.getMonth() + 1).padStart(2, "0");

    const dag =
        String(nu.getDate()).padStart(2, "0");

    return `${jaar}-${maand}-${dag}`;

}


function receptenDownloaden() {

    if (recepten.length === 0) {

        alert(
            "Er zijn geen recepten om een back-up van te maken."
        );

        return;

    }

    try {

        const inhoud = {

            app: "Mijn Recepten",

            versie: OPSLAG_VERSIE,

            exportDatum:
                new Date().toISOString(),

            categorieen:
                alleCategorieNamen(),

            aantalRecepten:
                recepten.length,

            recepten: recepten

        };

        const bestand = new Blob(
            [
                JSON.stringify(
                    inhoud,
                    null,
                    2
                )
            ],
            {
                type: "application/json"
            }
        );

        const url =
            URL.createObjectURL(bestand);

        const link =
            document.createElement("a");

        link.href = url;

        link.download =
            `mijn-recepten-${datumVoorBestand()}.json`;

        document.body.appendChild(link);

        link.click();

        link.remove();

        setTimeout(() => {
            URL.revokeObjectURL(url);
        }, 1000);

    } catch (fout) {

        console.error(
            "Back-up maken mislukt:",
            fout
        );

        alert(
            "De back-up kon niet worden gemaakt."
        );

    }

}


// ======================================
// BACK-UP BESTAND KIEZEN
// ======================================

function backupBestandKiezen() {

    let bestandInput =
        document.getElementById(
            "backupBestandInput"
        );

    if (!bestandInput) {

        bestandInput =
            document.createElement("input");

        bestandInput.type = "file";

        bestandInput.id =
            "backupBestandInput";

        bestandInput.accept =
            ".json,application/json";

        bestandInput.hidden = true;

        document.body.appendChild(
            bestandInput
        );

        bestandInput.addEventListener(
            "change",
            () => {

                const bestand =
                    bestandInput.files &&
                    bestandInput.files[0];

                if (bestand) {
                    backupImporteren(bestand);
                }

                bestandInput.value = "";

            }
        );

    }

    bestandInput.click();

}


// ======================================
// BACK-UP IMPORTEREN
// ======================================

function backupImporteren(bestand) {

    if (!bestand) {
        return;
    }

    const lezer =
        new FileReader();

    lezer.onload = () => {

        try {

            const inhoud =
                JSON.parse(lezer.result);

            const nieuweRecepten =
                Array.isArray(inhoud)
                    ? inhoud
                    : inhoud &&
                      Array.isArray(inhoud.recepten)
                        ? inhoud.recepten
                        : null;

            if (!nieuweRecepten) {

                alert(
                    "Dit bestand is geen geldige Mijn Recepten-back-up."
                );

                return;

            }

            if (nieuweRecepten.length === 0) {

                alert(
                    "Deze back-up bevat geen recepten. Je huidige recepten blijven behouden."
                );

                return;

            }

            const bevestiging = confirm(
                `Deze back-up bevat ${nieuweRecepten.length} recepten.\n\nJe huidige recepten worden vervangen door de recepten uit de back-up. Wil je doorgaan?`
            );

            if (!bevestiging) {
                return;
            }

            const vorigeRecepten = recepten;

            const vorigeEigenCategorieen =
                eigenCategorieen;

            recepten =
                nieuweRecepten.map(recept => ({

                    ...recept,

                    naam: String(recept.naam || ""),
                    url: String(recept.url || ""),
                    categorie: String(recept.categorie || "Overige"),
                    notitie: String(recept.notitie || ""),
                    favoriet: Boolean(recept.favoriet),

                    datum:
                        recept.datum ||
                        new Date().toISOString()

                }));

            const backupCategorieen =
                inhoud &&
                Array.isArray(inhoud.categorieen)
                    ? inhoud.categorieen
                    : [];

            eigenCategorieen =
                backupCategorieen.filter(
                    naam =>
                        typeof naam === "string" &&
                        naam.trim() !== "" &&
                        !CATEGORIEEN.includes(naam)
                );

            try {

                localStorage.setItem(
                    EIGEN_CATEGORIEEN_OPSLAG,
                    JSON.stringify(eigenCategorieen)
                );

                if (!slaOp()) {

                    recepten = vorigeRecepten;

                    eigenCategorieen =
                        vorigeEigenCategorieen;

                    return;

                }

            } catch (fout) {

                recepten = vorigeRecepten;

                eigenCategorieen =
                    vorigeEigenCategorieen;

                alert(
                    "De back-up kon niet worden opgeslagen. Je bestaande recepten zijn niet vervangen."
                );

                return;

            }

            formulierLeegmaken();

            vulCategorieSelect();

            actieveCategorie = "alles";

            alleenFavorieten = false;

            renderCategorieKnoppen();

            render();

            toonStartpagina();

            alert(
                `${recepten.length} recepten zijn succesvol hersteld.`
            );

        } catch (fout) {

            console.error(
                "Back-up herstellen mislukt:",
                fout
            );

            alert(
                "Het JSON-bestand kon niet worden gelezen. Controleer of je het juiste back-upbestand hebt gekozen."
            );

        }

    };

    lezer.onerror = () => {

        alert(
            "Het back-upbestand kon niet worden geopend."
        );

    };

    lezer.readAsText(bestand);

}

// ======================================
// RENDER
// ======================================

function render() {

    updateDashboard();

    renderCategorieKnoppen();

    toonRecepten();

}

// ======================================
// EVENT LISTENERS
// ======================================
// ======================================
// CATEGORIE VERWIJDEREN KNOPPEN
// ======================================

categorieVerwijderenKnop.addEventListener(
    "click",
    () => {

        vulCategorieVerwijderenSelect();

        categorieVerwijderenVeld.hidden = false;

        if (eigenCategorieen.length === 0) {

            alert("Er zijn geen eigen categorieën om te verwijderen.");

        }

    }
);


categorieVerwijderenBevestigenKnop.addEventListener(
    "click",
    verwijderEigenCategorie
);


categorieVerwijderenAnnulerenKnop.addEventListener(
    "click",
    () => {

        categorieVerwijderenSelect.value = "";

        categorieVerwijderenVeld.hidden = true;

    }
);
// ======================================
// NIEUWE CATEGORIE KNOPPEN
// ======================================

nieuweCategorieKnop.addEventListener(
    "click",
    () => {

        nieuweCategorieVeld.hidden = false;

        nieuweCategorieKnop.hidden = true;

        nieuweCategorieInput.focus();

    }
);


nieuweCategorieOpslaanKnop.addEventListener(
    "click",
    nieuweCategorieOpslaan
);


nieuweCategorieAnnulerenKnop.addEventListener(
    "click",
    () => {

        nieuweCategorieInput.value = "";

        nieuweCategorieVeld.hidden = true;

        nieuweCategorieKnop.hidden = false;

    }
);

startToevoegen.addEventListener(
    "click",
    () => {

        formulierLeegmaken();

        vulCategorieSelect();

        toonFormulier();

    }
);


startCategorieen.addEventListener(
    "click",
    toonCategorieenScherm
);


startFavorieten.addEventListener(
    "click",
    toonFavorieten
);


startBeheer.addEventListener(
    "click",
    toonBeheerScherm
);


opslaanKnop.addEventListener(
    "click",
    slaReceptOp
);


if (annulerenKnop) {

    annulerenKnop.addEventListener(
        "click",
        () => {

            formulierLeegmaken();

            toonStartpagina();

        }
    );

}


if (terugNaarHoofdmenuKnop) {

    terugNaarHoofdmenuKnop.addEventListener(
        "click",
        () => {

            formulierLeegmaken();

            toonStartpagina();

        }
    );

}


if (alleReceptenKnop) {

    alleReceptenKnop.addEventListener(
        "click",
        toonAlles
    );

}


if (favorietenKnop) {

    favorietenKnop.addEventListener(
        "click",
        toonFavorieten
    );

}


if (allesWissenKnop) {

    allesWissenKnop.addEventListener(
        "click",
        wisAlles
    );

}


// ======================================
// TERUGKNOPPEN AANMAKEN
// ======================================

if (categorieenSectie) {
    maakTerugKnop(categorieenSectie);
}

if (receptenSectie) {
    maakTerugKnop(receptenSectie);
}

if (beheerSectie) {
    maakTerugKnop(beheerSectie);
}


// ======================================
// ENTER IN FORMULIER
// ======================================

naamInput.addEventListener(
    "keydown",
    event => {

        if (event.key === "Enter") {

            event.preventDefault();

            urlInput.focus();

        }

    }
);


// ======================================
// GLOBALE FUNCTIES
// ======================================

window.receptenDownloaden =
    receptenDownloaden;

window.backupBestandKiezen =
    backupBestandKiezen;

window.backupImporteren =
    backupImporteren;


// ======================================
// START APP
// ======================================

laadRecepten();

vulCategorieSelect();

renderCategorieKnoppen();

render();

toonStartpagina();


// ======================================
// EINDE SCRIPT
// ======================================
