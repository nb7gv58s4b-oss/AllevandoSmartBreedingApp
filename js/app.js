
const client = window.supabaseClient;

const loginForm = document.getElementById("login-form");
const loginArea = document.getElementById("login-area");
const appArea = document.getElementById("app-area");
const authMessage = document.getElementById("auth-message");
const userEmail = document.getElementById("user-email");
const logoutButton = document.getElementById("logout-button");

const listaCoppie = document.getElementById("lista-coppie");
const numeroCoppie = document.getElementById("numero-coppie");

const annoDashboard = document.getElementById("anno-dashboard");
const statSoggetti = document.getElementById("stat-soggetti");
const statUova = document.getElementById("stat-uova");
const statPulli = document.getElementById("stat-pulli");
const listaPromemoria = document.getElementById("lista-promemoria");

// Registro generale soggetti
const listaNati = document.getElementById("lista-nati");
const numeroNati = document.getElementById("numero-nati");
const messaggioRegistro = document.getElementById("registro-nati-message");
const ricercaNati = document.getElementById("ricerca-nati");
const filtroAnnoNati = document.getElementById("filtro-anno-nati");
const filtroCoppiaNati = document.getElementById("filtro-coppia-nati");

// Nuovo riproduttore
const formNuovoRiproduttore = document.getElementById("form-nuovo-riproduttore");
const messaggioNuovoRiproduttore = document.getElementById("nuovo-riproduttore-message");

let coppieArchivio = [];
let archivioNati = [];
let annoSelezionato = new Date().getFullYear();

let schermataPrimoAccesso = null;

// --------------------------------------------------
// LOGIN E PRIMO ACCESSO
// --------------------------------------------------

function mostraLogin() {
    if (schermataPrimoAccesso) {
        schermataPrimoAccesso.remove();
        schermataPrimoAccesso = null;
    }

    loginArea.hidden = false;
    appArea.hidden = true;
}

function creaSchermataPrimoAccesso(user, messaggioIniziale = "") {
    loginArea.hidden = true;
    appArea.hidden = true;

    if (schermataPrimoAccesso) {
        schermataPrimoAccesso.remove();
    }

    const contenitore = document.createElement("section");

    contenitore.style.cssText = `
        max-width: 520px;
        margin: 60px auto;
        padding: 30px;
        background: white;
        border-radius: 14px;
        box-shadow: 0 2px 12px rgba(0,0,0,0.08);
        font-family: Arial, sans-serif;
        color: #26352c;
    `;

    const titolo = document.createElement("h2");
    titolo.textContent = "Imposta la tua nuova password";
    titolo.style.color = "#285b3d";

    const descrizione = document.createElement("p");
    descrizione.textContent =
        "Questo è il tuo primo accesso ad ALLEVANDO Smart Breeding. " +
        "Per continuare devi sostituire la password provvisoria con una password personale.";

    descrizione.style.lineHeight = "1.5";

    const account = document.createElement("p");
    account.textContent = "Account: " + (user.email || "");
    account.style.color = "#68776d";
    account.style.fontSize = "14px";

    const form = document.createElement("form");

    // PASSWORD ATTUALE
    const labelAttuale = document.createElement("label");
    labelAttuale.textContent = "Password provvisoria / attuale";
    labelAttuale.style.display = "block";
    labelAttuale.style.fontWeight = "bold";
    labelAttuale.style.marginTop = "20px";

    const passwordAttuale = document.createElement("input");
    passwordAttuale.type = "password";
    passwordAttuale.autocomplete = "current-password";
    passwordAttuale.required = true;
    passwordAttuale.style.cssText = `
        box-sizing: border-box;
        width: 100%;
        padding: 12px;
        margin: 8px 0 16px;
        border: 1px solid #ccd5ce;
        border-radius: 8px;
        font-size: 16px;
    `;

    // NUOVA PASSWORD
    const labelNuova = document.createElement("label");
    labelNuova.textContent = "Nuova password";
    labelNuova.style.display = "block";
    labelNuova.style.fontWeight = "bold";

    const nuovaPassword = document.createElement("input");
    nuovaPassword.type = "password";
    nuovaPassword.autocomplete = "new-password";
    nuovaPassword.required = true;
    nuovaPassword.minLength = 8;
    nuovaPassword.style.cssText = passwordAttuale.style.cssText;

    // CONFERMA PASSWORD
    const labelConferma = document.createElement("label");
    labelConferma.textContent = "Conferma la nuova password";
    labelConferma.style.display = "block";
    labelConferma.style.fontWeight = "bold";

    const confermaPassword = document.createElement("input");
    confermaPassword.type = "password";
    confermaPassword.autocomplete = "new-password";
    confermaPassword.required = true;
    confermaPassword.minLength = 8;
    confermaPassword.style.cssText = passwordAttuale.style.cssText;

    const messaggio = document.createElement("p");
    messaggio.style.cssText = `
        min-height: 22px;
        margin: 12px 0;
        font-size: 14px;
        line-height: 1.5;
    `;

    if (messaggioIniziale) {
        messaggio.textContent = messaggioIniziale;
        messaggio.style.color = "#b42318";
    }

    const pulsante = document.createElement("button");
    pulsante.type = "submit";
    pulsante.textContent = "Conferma e accedi";
    pulsante.style.cssText = `
        width: 100%;
        padding: 14px;
        background: #285b3d;
        color: white;
        border: 0;
        border-radius: 8px;
        font-size: 16px;
        font-weight: bold;
        cursor: pointer;
    `;

    const nota = document.createElement("p");
    nota.textContent =
        "La nuova password deve contenere almeno 8 caratteri. " +
        "Dopo il cambio potrai utilizzare normalmente il gestionale.";

    nota.style.cssText = `
        margin-top: 18px;
        color: #68776d;
        font-size: 13px;
        line-height: 1.5;
    `;

    const pulsanteUscita = document.createElement("button");
    pulsanteUscita.type = "button";
    pulsanteUscita.textContent = "Esci dall'account";
    pulsanteUscita.style.cssText = `
        width: 100%;
        padding: 11px;
        margin-top: 10px;
        background: #64756a;
        color: white;
        border: 0;
        border-radius: 8px;
        font-size: 14px;
        font-weight: bold;
        cursor: pointer;
    `;

    form.append(
        labelAttuale,
        passwordAttuale,
        labelNuova,
        nuovaPassword,
        labelConferma,
        confermaPassword,
        messaggio,
        pulsante
    );

    contenitore.append(
        titolo,
        descrizione,
        account,
        form,
        nota,
        pulsanteUscita
    );

    document.body.appendChild(contenitore);

    schermataPrimoAccesso = contenitore;

    pulsanteUscita.addEventListener("click", async function() {
        pulsanteUscita.disabled = true;

        const { error } = await client.auth.signOut();

        if (error) {
            messaggio.textContent =
                "Errore durante l'uscita: " + error.message;
            messaggio.style.color = "#b42318";
            pulsanteUscita.disabled = false;
            return;
        }

        mostraLogin();
    });

    form.addEventListener("submit", async function(event) {
        event.preventDefault();

        const attuale = passwordAttuale.value;
        const nuova = nuovaPassword.value;
        const conferma = confermaPassword.value;

        if (!attuale) {
            messaggio.textContent =
                "Inserisci la password attuale.";
            messaggio.style.color = "#b42318";
            return;
        }

        if (nuova.length < 8) {
            messaggio.textContent =
                "La nuova password deve contenere almeno 8 caratteri.";
            messaggio.style.color = "#b42318";
            return;
        }

        if (nuova === attuale) {
            messaggio.textContent =
                "La nuova password deve essere diversa da quella attuale.";
            messaggio.style.color = "#b42318";
            return;
        }

        if (nuova !== conferma) {
            messaggio.textContent =
                "Le due nuove password non coincidono.";
            messaggio.style.color = "#b42318";
            return;
        }

        pulsante.disabled = true;
        pulsante.textContent = "Aggiornamento in corso...";
        messaggio.textContent = "";

        try {
            // CAMBIO PASSWORD E SBLOCCO TRAMITE EDGE FUNCTION.
            // Non chiamare direttamente completa_primo_accesso:
            // lo sblocco viene eseguito lato server dalla Edge Function.

            const { data: risultato, error: funzioneError } =
                await client.functions.invoke(
                    "cambia-password-primo-accesso",
                    {
                        body: {
                            passwordAttuale: attuale,
                            nuovaPassword: nuova
                        }
                    }
                );

            if (funzioneError) {
                throw new Error(
                    risultato?.error ||
                    funzioneError.message ||
                    "Errore durante il cambio della password."
                );
            }

            if (!risultato || risultato.success !== true) {
                throw new Error(
                    risultato?.error ||
                    "La procedura di primo accesso non è stata completata."
                );
            }

            // VERIFICA FINALE DELLO SBLOCCO NEL DATABASE.

            const { data: deveCambiare, error: verificaError } =
                await client.rpc("deve_cambiare_password");

            if (verificaError) {
                throw new Error(
                    "Password aggiornata, ma impossibile verificare " +
                    "lo sblocco dell'account: " +
                    verificaError.message
                );
            }

            if (deveCambiare !== false) {
                throw new Error(
                    "La password è stata aggiornata, ma il profilo " +
                    "risulta ancora bloccato. Contatta l'amministratore."
                );
            }

            // PROCEDURA COMPLETATA.
            passwordAttuale.value = "";
            nuovaPassword.value = "";
            confermaPassword.value = "";

            schermataPrimoAccesso.remove();
            schermataPrimoAccesso = null;

            await mostraDashboard(user);

        } catch (error) {
            console.error("Errore primo accesso:", error);

            messaggio.textContent =
                error.message ||
                "Errore durante il completamento del primo accesso.";

            messaggio.style.color = "#b42318";

            pulsante.disabled = false;
            pulsante.textContent = "Riprova";
        }
    });
}

async function mostraUtente(user) {
    loginArea.hidden = true;
    appArea.hidden = true;

    // Controllo obbligatorio prima di caricare qualsiasi dato dashboard.
    const { data: deveCambiare, error } =
        await client.rpc("deve_cambiare_password");

    if (error) {
        creaSchermataPrimoAccesso(
            user,
            "Non è stato possibile verificare i requisiti di accesso: " +
            error.message +
            ". Riprova tra qualche istante."
        );

        return;
    }

    if (deveCambiare === true) {
        creaSchermataPrimoAccesso(user);
        return;
    }

    if (deveCambiare !== false) {
        creaSchermataPrimoAccesso(
            user,
            "Stato dell'account non verificabile. L'accesso resta bloccato."
        );

        return;
    }

    await mostraDashboard(user);
}

async function mostraDashboard(user) {
    if (schermataPrimoAccesso) {
        schermataPrimoAccesso.remove();
        schermataPrimoAccesso = null;
    }

    loginArea.hidden = true;
    appArea.hidden = false;

    userEmail.textContent = "Account: " + user.email;

    await caricaCoppie();
    await caricaAnniDashboard();
    await caricaDashboard();
    await caricaRegistroNati();
}

loginForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    authMessage.textContent = "Accesso in corso...";

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    const { data, error } = await client.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        authMessage.textContent = "Errore di accesso: " + error.message;
        return;
    }

    authMessage.textContent = "";
    await mostraUtente(data.user);
});

logoutButton.addEventListener("click", async function() {
    const { error } = await client.auth.signOut();

    if (error) {
        authMessage.textContent = "Errore durante l'uscita: " + error.message;
        return;
    }

    mostraLogin();
});

// --------------------------------------------------
// FUNZIONI GENERALI
// --------------------------------------------------

function creaElemento(tag, classe, testo) {
    const elemento = document.createElement(tag);

    if (classe) elemento.className = classe;
    if (testo !== undefined) elemento.textContent = testo;

    return elemento;
}

function creaCella(riga, testo, classe = "") {
    const cella = document.createElement("td");

    if (classe) cella.className = classe;

    cella.textContent =
        testo !== null && testo !== undefined && testo !== ""
            ? String(testo)
            : "—";

    riga.appendChild(cella);

    return cella;
}

function formattaData(data) {
    if (!data) return "";

    const parti = data.split("-");

    if (parti.length !== 3) return data;

    return parti[2] + "/" + parti[1] + "/" + parti[0];
}

function creaTabella(classe, intestazioni) {
    const contenitore = creaElemento("div", "table-responsive");

    const tabella = creaElemento("table", "responsive-table " + classe);

    const thead = document.createElement("thead");
    const rigaIntestazione = document.createElement("tr");

    intestazioni.forEach(titolo => {
        const th = document.createElement("th");
        th.textContent = titolo;
        th.scope = "col";
        rigaIntestazione.appendChild(th);
    });

    thead.appendChild(rigaIntestazione);

    const tbody = document.createElement("tbody");

    tabella.append(thead, tbody);
    contenitore.appendChild(tabella);

    return {
        contenitore,
        tabella,
        tbody
    };
}

// --------------------------------------------------
// ESTRAZIONE ANNO DAL NUMERO DI ANELLO
// --------------------------------------------------

function estraiAnnoDaAnello(anello) {
    if (!anello) return null;

    const corrispondenza = String(anello).match(
        /(?:^|[-\/\s])(19\d{2}|20\d{2})(?=$|[-\/\s])/
    );

    return corrispondenza ? corrispondenza[1] : null;
}

// --------------------------------------------------
// NUOVO SOGGETTO - ARCHIVIO RIPRODUTTORI
// --------------------------------------------------

if (formNuovoRiproduttore) {
    formNuovoRiproduttore.addEventListener("submit", async function(event) {
        event.preventDefault();

        if (!client) {
            messaggioNuovoRiproduttore.textContent =
                "Errore: collegamento Supabase non disponibile.";
            return;
        }

        const anello = document.getElementById("nuovo-anello").value.trim();
        const sesso = document.getElementById("nuovo-sesso").value;
        const specie = document.getElementById("nuovo-specie").value.trim();
        const mutazione = document.getElementById("nuovo-mutazione").value.trim();
        const origine = document.getElementById("nuovo-origine").value.trim();

        if (!anello || !sesso || !specie) {
            messaggioNuovoRiproduttore.textContent =
                "Compila numero anello, sesso e specie.";
            return;
        }

        messaggioNuovoRiproduttore.textContent =
            "Registrazione in corso...";

        const { data: sessionData, error: sessionError } =
            await client.auth.getUser();

        if (sessionError || !sessionData.user) {
            messaggioNuovoRiproduttore.textContent =
                "Sessione non valida. Effettua nuovamente l'accesso.";
            return;
        }

        const nuovoSoggetto = {
            user_id: sessionData.user.id,
            anello: anello,
            sesso: sesso,
            specie: specie,
            mutazione: mutazione || null,
            origine: origine || "Acquistato"
        };

        const { error } = await client
            .from("riproduttori")
            .insert(nuovoSoggetto);

        if (error) {
            console.error("Errore registrazione riproduttore:", error);

            messaggioNuovoRiproduttore.textContent =
                "Errore durante la registrazione: " + error.message;

            return;
        }

        formNuovoRiproduttore.reset();

        messaggioNuovoRiproduttore.textContent =
            "Soggetto registrato correttamente nell'archivio Riproduttori.";

        await caricaNumeroSoggetti();

        ricercaNati.value = "";
        filtroAnnoNati.value = "";
        filtroCoppiaNati.value = "";

        await caricaRegistroNati();
    });
}

// --------------------------------------------------
// ARCHIVIO COPPIE - TABELLA IN SOLA VISUALIZZAZIONE
// --------------------------------------------------

async function caricaCoppie() {
    listaCoppie.textContent = "Caricamento coppie...";

    const { data, error } = await client
        .from("coppie")
        .select(`
            id,
            codice,
            maschio_anello,
            maschio_mutazione,
            femmina_anello,
            femmina_mutazione,
            created_at
        `)
        .order("created_at", { ascending: false });

    if (error) {
        listaCoppie.textContent =
            "Errore nel caricamento: " + error.message;

        console.error("Errore coppie:", error);
        return;
    }

    coppieArchivio = data || [];

    const totale = coppieArchivio.length;

    numeroCoppie.textContent =
        totale + (totale === 1 ? " coppia" : " coppie");

    listaCoppie.replaceChildren();

    if (totale === 0) {
        listaCoppie.appendChild(
            creaElemento(
                "p",
                "empty-state",
                "Non hai ancora coppie registrate."
            )
        );

        return;
    }

    const { contenitore, tbody } = creaTabella(
        "tabella-coppie",
        [
            "Coppia",
            "Maschio - Anello",
            "Maschio - Mutazione",
            "Femmina - Anello",
            "Femmina - Mutazione"
        ]
    );

    coppieArchivio.forEach(coppia => {
        const riga = document.createElement("tr");

        creaCella(riga, coppia.codice || "Coppia", "table-code");
        creaCella(riga, coppia.maschio_anello);
        creaCella(riga, coppia.maschio_mutazione);
        creaCella(riga, coppia.femmina_anello);
        creaCella(riga, coppia.femmina_mutazione);

        tbody.appendChild(riga);
    });

    listaCoppie.appendChild(contenitore);
}

// --------------------------------------------------
// DASHBOARD: ANNI DISPONIBILI
// --------------------------------------------------

async function caricaAnniDashboard() {
    const { data, error } = await client
        .from("anni_riproduttivi")
        .select("anno")
        .order("anno", { ascending: false });

    if (error) {
        console.error("Errore caricamento anni:", error);
    }

    const anniPresenti = (data || [])
        .map(item => Number(item.anno))
        .filter(anno => Number.isInteger(anno) && anno > 0);

    const anni = [...new Set([
        ...Array.from({ length: 10 }, (_, indice) => 2026 + indice),
        ...anniPresenti
    ])].sort((a, b) => b - a);

    const annoCorrente = new Date().getFullYear();

    annoDashboard.replaceChildren();

    anni.forEach(anno => {
        const opzione = document.createElement("option");

        opzione.value = String(anno);
        opzione.textContent = String(anno);

        annoDashboard.appendChild(opzione);
    });

    if (anni.includes(annoCorrente)) {
        annoSelezionato = annoCorrente;
    } else {
        annoSelezionato = anni[0];
    }

    annoDashboard.value = String(annoSelezionato);
}

annoDashboard.addEventListener("change", async function() {
    annoSelezionato = Number(annoDashboard.value);
    await caricaDashboard();
});

// --------------------------------------------------
// DASHBOARD: CONTATORI
// --------------------------------------------------

async function caricaDashboard() {
    statSoggetti.textContent = "...";
    statUova.textContent = "...";
    statPulli.textContent = "...";

    await caricaNumeroSoggetti();
    await caricaStatisticheStagione();
    await caricaPromemoria();
}

// --------------------------------------------------
// DASHBOARD: NUMERO SOGGETTI REGISTRATI
// --------------------------------------------------

async function caricaNumeroSoggetti() {
    statSoggetti.textContent = "...";

    const { data, error } = await client.rpc(
        "conta_soggetti_registrati"
    );

    if (error) {
        statSoggetti.textContent = "!";

        console.error(
            "Errore conteggio soggetti registrati:",
            error
        );

        return;
    }

    statSoggetti.textContent = data ?? 0;
}

async function caricaStatisticheStagione() {
    const { data: stagioni, error: erroreStagioni } = await client
        .from("anni_riproduttivi")
        .select("id")
        .eq("anno", annoSelezionato);

    if (erroreStagioni) {
        statUova.textContent = "!";
        statPulli.textContent = "!";
        console.error("Errore stagioni statistiche:", erroreStagioni);
        return;
    }

    const idsStagioni = (stagioni || []).map(item => item.id);

    if (idsStagioni.length === 0) {
        statUova.textContent = "0";
        statPulli.textContent = "0";
        return;
    }

    const { data: covate, error: erroreCovate } = await client
        .from("covate")
        .select("id")
        .in("anno_id", idsStagioni);

    if (erroreCovate) {
        statUova.textContent = "!";
        statPulli.textContent = "!";
        console.error("Errore covate statistiche:", erroreCovate);
        return;
    }

    const idsCovate = (covate || []).map(item => item.id);

    if (idsCovate.length === 0) {
        statUova.textContent = "0";
        statPulli.textContent = "0";
        return;
    }

    const { count: conteggioUova, error: erroreUova } = await client
        .from("uova")
        .select("*", { count: "exact", head: true })
        .in("covata_id", idsCovate);

    const { count: conteggioPulli, error: errorePulli } = await client
        .from("pulli")
        .select("*", { count: "exact", head: true })
        .in("covata_id", idsCovate);

    statUova.textContent =
        erroreUova ? "!" : (conteggioUova ?? 0);

    statPulli.textContent =
        errorePulli ? "!" : (conteggioPulli ?? 0);

    if (erroreUova) {
        console.error("Errore conteggio uova:", erroreUova);
    }

    if (errorePulli) {
        console.error("Errore conteggio pulli:", errorePulli);
    }
}

// --------------------------------------------------
// REGISTRO GENERALE SOGGETTI
// UNISCE PULLI E RIPRODUTTORI
// I PULLI TRASFERITI RESTANO NELLO STORICO DELLE COVATE
// MA NON VENGONO DUPLICATI NEL REGISTRO GENERALE
// --------------------------------------------------

async function caricaRegistroNati() {
    listaNati.replaceChildren();

    messaggioRegistro.textContent = "Caricamento soggetti...";

    archivioNati = [];

    try {
        // 1. CARICA TUTTI I PULLI NATI IN ALLEVAMENTO

        let tuttiIPulli = [];
        let offset = 0;
        const dimensionePagina = 1000;

        while (true) {
            const { data, error } = await client
                .from("pulli")
                .select(`
                    id,
                    covata_id,
                    uovo_id,
                    anello,
                    sesso,
                    mutazione,
                    data_nascita,
                    data_inanellamento,
                    data_svezzamento,
                    stato,
                    note
                `)
                .order("data_nascita", {
                    ascending: false,
                    nullsFirst: false
                })
                .range(offset, offset + dimensionePagina - 1);

            if (error) throw error;

            const pagina = data || [];

            tuttiIPulli = tuttiIPulli.concat(pagina);

            if (pagina.length < dimensionePagina) break;

            offset += dimensionePagina;
        }

        // 2. CARICA I SOGGETTI REGISTRATI NELL'ARCHIVIO RIPRODUTTORI

        const { data: riproduttori, error: erroreRiproduttori } = await client
            .from("riproduttori")
            .select(`
                id,
                anello,
                sesso,
                mutazione,
                specie,
                origine,
                stato,
                data_nascita,
                note,
                created_at
            `)
            .order("created_at", { ascending: false });

        if (erroreRiproduttori) throw erroreRiproduttori;

        // 3. RECUPERA LE COVATE DI PROVENIENZA DEI PULLI
        // INCLUDENDO I COLLEGAMENTI AI DUE GENITORI

        const idsCovate = [
            ...new Set(
                tuttiIPulli
                    .map(p => p.covata_id)
                    .filter(Boolean)
            )
        ];

        const mappaCovate = new Map();

        if (idsCovate.length > 0) {
            const { data: covate, error: erroreCovate } = await client
                .from("covate")
                .select(`
                    id,
                    numero,
                    anno_id,
                    maschio_soggetto_id,
                    femmina_soggetto_id
                `)
                .in("id", idsCovate);

            if (erroreCovate) throw erroreCovate;

            (covate || []).forEach(covata => {
                mappaCovate.set(covata.id, covata);
            });
        }

        // 4. RECUPERA LE STAGIONI

        const idsAnni = [
            ...new Set(
                [...mappaCovate.values()]
                    .map(covata => covata.anno_id)
                    .filter(Boolean)
            )
        ];

        const mappaAnni = new Map();

        if (idsAnni.length > 0) {
            const { data: stagioni, error: erroreStagioni } = await client
                .from("anni_riproduttivi")
                .select("id, anno, coppia_id")
                .in("id", idsAnni);

            if (erroreStagioni) throw erroreStagioni;

            (stagioni || []).forEach(stagione => {
                mappaAnni.set(stagione.id, stagione);
            });
        }

        // 5. RECUPERA LE COPPIE

        const idsCoppie = [
            ...new Set(
                [...mappaAnni.values()]
                    .map(stagione => stagione.coppia_id)
                    .filter(Boolean)
            )
        ];

        const mappaCoppie = new Map();

        if (idsCoppie.length > 0) {
            const { data: coppie, error: erroreCoppie } = await client
                .from("coppie")
                .select("id, codice")
                .in("id", idsCoppie);

            if (erroreCoppie) throw erroreCoppie;

            (coppie || []).forEach(coppia => {
                mappaCoppie.set(coppia.id, coppia);
            });
        }

        // 6. RECUPERA LA SPECIE DEI GENITORI DAL LORO ARCHIVIO

        const idsGenitori = [
            ...new Set(
                [...mappaCovate.values()]
                    .flatMap(covata => [
                        covata.maschio_soggetto_id,
                        covata.femmina_soggetto_id
                    ])
                    .filter(Boolean)
            )
        ];

        const mappaGenitori = new Map();

        if (idsGenitori.length > 0) {
            const { data: genitori, error: erroreGenitori } = await client
                .from("riproduttori")
                .select("id, specie")
                .in("id", idsGenitori);

            if (erroreGenitori) throw erroreGenitori;

            (genitori || []).forEach(genitore => {
                mappaGenitori.set(genitore.id, genitore);
            });
        }

        // 7. PREPARA I SOGGETTI NATI IN ALLEVAMENTO
        // ESCLUDE SOLTANTO I PULLI GIA' TRASFERITI.
        // LA SPECIE VIENE RECUPERATA DAI GENITORI DELLA COVATA.

        const soggettiNati = tuttiIPulli
            .filter(pullo =>
                String(pullo.stato || "").trim().toLowerCase() !== "trasferito"
            )
            .map(pullo => {
                const covata = mappaCovate.get(pullo.covata_id) || null;

                const stagione = covata
                    ? mappaAnni.get(covata.anno_id) || null
                    : null;

                const coppia = stagione
                    ? mappaCoppie.get(stagione.coppia_id) || null
                    : null;

                const maschio = covata
                    ? mappaGenitori.get(covata.maschio_soggetto_id) || null
                    : null;

                const femmina = covata
                    ? mappaGenitori.get(covata.femmina_soggetto_id) || null
                    : null;

                const specieMaschio = maschio?.specie?.trim() || "";
                const specieFemmina = femmina?.specie?.trim() || "";

                let specie = null;

                if (
                    specieMaschio &&
                    specieFemmina &&
                    specieMaschio.toLowerCase() === specieFemmina.toLowerCase()
                ) {
                    specie = specieMaschio;
                } else if (specieMaschio && specieFemmina) {
                    specie = specieMaschio + " × " + specieFemmina;
                } else {
                    specie = specieMaschio || specieFemmina || null;
                }

                return {
                    ...pullo,
                    numero_covata: covata ? covata.numero : null,
                    anno: estraiAnnoDaAnello(pullo.anello) ||
                        (stagione ? String(stagione.anno) : null),
                    coppia_codice: coppia ? coppia.codice : null,
                    coppia_id: coppia ? coppia.id : null,
                    specie: specie,
                    provenienza: "Nato in allevamento",
                    tipo_record: "nato"
                };
            });

        // 8. PREPARA I SOGGETTI REGISTRATI MANUALMENTE
        // L'anno viene ricavato direttamente dal numero di anello.

        const soggettiArchivio = (riproduttori || []).map(soggetto => ({
            id: soggetto.id,
            anello: soggetto.anello,
            sesso: soggetto.sesso,
            mutazione: soggetto.mutazione,
            specie: soggetto.specie,
            stato: soggetto.stato,
            data_nascita: soggetto.data_nascita,
            data_inanellamento: null,
            data_svezzamento: null,
            covata_id: null,
            uovo_id: null,
            numero_covata: null,
            anno: estraiAnnoDaAnello(soggetto.anello),
            coppia_codice: null,
            coppia_id: null,
            note: soggetto.note,
            origine: soggetto.origine,
            provenienza: soggetto.origine || "Registrato manualmente",
            created_at: soggetto.created_at,
            tipo_record: "riproduttore"
        }));

        // 9. UNISCE I DUE ARCHIVI NELLA STESSA TABELLA

        archivioNati = [
            ...soggettiNati,
            ...soggettiArchivio
        ];

        archivioNati.sort((a, b) => {
            if (a.data_nascita && b.data_nascita) {
                return b.data_nascita.localeCompare(a.data_nascita);
            }

            if (a.data_nascita) return -1;
            if (b.data_nascita) return 1;

            return String(b.created_at || "").localeCompare(
                String(a.created_at || "")
            );
        });

        popolaFiltriRegistro(archivioNati);

        applicaFiltriRegistro();

    } catch (error) {
        console.error("Errore registro generale soggetti:", error);

        numeroNati.textContent = "!";

        messaggioRegistro.textContent =
            "Errore nel caricamento del registro: " + error.message;
    }
}

// --------------------------------------------------
// FILTRI REGISTRO GENERALE
// --------------------------------------------------

function popolaFiltriRegistro(elenco) {
    const anniPresenti = elenco
        .map(p => Number(p.anno))
        .filter(anno => Number.isInteger(anno) && anno > 0);

    const anni = [...new Set([
        ...Array.from({ length: 10 }, (_, indice) => 2026 + indice),
        ...anniPresenti
    ])].sort((a, b) => b - a);

    const coppie = [...new Map(
        elenco
            .filter(p => p.coppia_id)
            .map(p => [
                p.coppia_id,
                {
                    id: p.coppia_id,
                    codice: p.coppia_codice
                }
            ])
    ).values()].sort((a, b) =>
        String(a.codice || "").localeCompare(
            String(b.codice || ""),
            "it"
        )
    );

    const annoPrecedente = filtroAnnoNati.value;
    const coppiaPrecedente = filtroCoppiaNati.value;

    filtroAnnoNati.replaceChildren();

    const tutteLeStagioni = creaElemento(
        "option",
        "",
        "Tutte le stagioni"
    );

    tutteLeStagioni.value = "";

    filtroAnnoNati.appendChild(tutteLeStagioni);

    anni.forEach(anno => {
        const opzione = creaElemento(
            "option",
            "",
            String(anno)
        );

        opzione.value = String(anno);

        filtroAnnoNati.appendChild(opzione);
    });

    filtroCoppiaNati.replaceChildren();

    const tutteLeCoppie = creaElemento(
        "option",
        "",
        "Tutte le coppie"
    );

    tutteLeCoppie.value = "";

    filtroCoppiaNati.appendChild(tutteLeCoppie);

    coppie.forEach(coppia => {
        const opzione = creaElemento(
            "option",
            "",
            coppia.codice || "Coppia"
        );

        opzione.value = coppia.id;

        filtroCoppiaNati.appendChild(opzione);
    });

    if (anni.some(anno => String(anno) === annoPrecedente)) {
        filtroAnnoNati.value = annoPrecedente;
    }

    if (coppie.some(coppia => coppia.id === coppiaPrecedente)) {
        filtroCoppiaNati.value = coppiaPrecedente;
    }
}

function applicaFiltriRegistro() {
    const testo = ricercaNati.value.trim().toLowerCase();
    const anno = filtroAnnoNati.value;
    const coppia = filtroCoppiaNati.value;

    const filtrati = archivioNati.filter(soggetto => {
        const corrispondeTesto = !testo || [
            soggetto.anello,
            soggetto.sesso,
            soggetto.mutazione,
            soggetto.specie,
            soggetto.stato,
            soggetto.provenienza,
            soggetto.origine,
            soggetto.coppia_codice,
            soggetto.numero_covata,
            soggetto.anno
        ].some(valore =>
            String(valore || "").toLowerCase().includes(testo)
        );

        const corrispondeAnno =
            !anno || String(soggetto.anno) === anno;

        const corrispondeCoppia =
            !coppia || soggetto.coppia_id === coppia;

        return (
            corrispondeTesto &&
            corrispondeAnno &&
            corrispondeCoppia
        );
    });

    mostraNatiRegistro(filtrati);
}

// --------------------------------------------------
// VISUALIZZAZIONE REGISTRO GENERALE SOGGETTI
// --------------------------------------------------

function mostraNatiRegistro(elenco) {
    listaNati.replaceChildren();

    numeroNati.textContent =
        elenco.length +
        (elenco.length === 1 ? " soggetto" : " soggetti");

    messaggioRegistro.textContent =
        elenco.length === 0
            ? "Nessun soggetto corrisponde ai filtri selezionati."
            : "Soggetti trovati: " + elenco.length;

    if (elenco.length === 0) {
        listaNati.appendChild(
            creaElemento(
                "p",
                "empty-state",
                "Nessun risultato da visualizzare."
            )
        );

        return;
    }

    const { contenitore, tbody } = creaTabella(
        "tabella-nati",
        [
            "Anello",
            "Stato",
            "Sesso",
            "Specie",
            "Mutazione",
            "Provenienza",
            "Nascita",
            "Inanellamento",
            "Svezzamento",
            "Coppia",
            "Stagione",
            "Covata",
            "Note"
        ]
    );

    elenco.forEach(soggetto => {
        const riga = document.createElement("tr");

        creaCella(
            riga,
            soggetto.anello || "Senza anello",
            "table-code"
        );

        const cellaStato = creaCella(
            riga,
            soggetto.stato || "Registrato"
        );

        const etichettaStato = creaElemento(
            "span",
            "table-status",
            soggetto.stato || "Registrato"
        );

        cellaStato.replaceChildren(etichettaStato);

        creaCella(riga, soggetto.sesso);
        creaCella(riga, soggetto.specie);
        creaCella(riga, soggetto.mutazione);
        creaCella(riga, soggetto.provenienza);
        creaCella(riga, formattaData(soggetto.data_nascita));
        creaCella(riga, formattaData(soggetto.data_inanellamento));
        creaCella(riga, formattaData(soggetto.data_svezzamento));
        creaCella(riga, soggetto.coppia_codice || "—");
        creaCella(riga, soggetto.anno || "—");

        creaCella(
            riga,
            soggetto.numero_covata !== null &&
            soggetto.numero_covata !== undefined
                ? soggetto.numero_covata
                : "—"
        );

        creaCella(riga, soggetto.note || "—");

        tbody.appendChild(riga);
    });

    listaNati.appendChild(contenitore);
}

ricercaNati.addEventListener("input", applicaFiltriRegistro);
filtroAnnoNati.addEventListener("change", applicaFiltriRegistro);
filtroCoppiaNati.addEventListener("change", applicaFiltriRegistro);

// --------------------------------------------------
// DASHBOARD: PROMEMORIA
// --------------------------------------------------

async function caricaPromemoria() {
    listaPromemoria.replaceChildren();

    const { data: stagioni, error: erroreStagioni } = await client
        .from("anni_riproduttivi")
        .select("id")
        .eq("anno", annoSelezionato);

    if (erroreStagioni) {
        listaPromemoria.textContent =
            "Impossibile caricare i promemoria.";

        console.error(erroreStagioni);

        return;
    }

    const idsStagioni = (stagioni || []).map(item => item.id);

    if (idsStagioni.length === 0) {
        listaPromemoria.appendChild(
            creaElemento(
                "p",
                "empty-state",
                "Nessun promemoria per questa stagione."
            )
        );

        return;
    }

    const { data: covate, error: erroreCovate } = await client
        .from("covate")
        .select(`
            id,
            numero,
            data_speratura_prevista,
            data_schiusa_prevista
        `)
        .in("anno_id", idsStagioni);

    if (erroreCovate) {
        listaPromemoria.textContent =
            "Errore nel caricamento delle covate.";

        console.error(erroreCovate);

        return;
    }

    const archivioCovate = covate || [];
    const idsCovate = archivioCovate.map(item => item.id);

    const promemoria = [];

    const oggi = new Date();
    oggi.setHours(0, 0, 0, 0);

    archivioCovate.forEach(covata => {
        if (covata.data_speratura_prevista) {
            promemoria.push({
                tipo: "Speratura",
                data: covata.data_speratura_prevista,
                testo: "Speratura della covata " + covata.numero
            });
        }

        if (covata.data_schiusa_prevista) {
            promemoria.push({
                tipo: "Schiusa",
                data: covata.data_schiusa_prevista,
                testo: "Controllo schiusa della covata " + covata.numero
            });
        }
    });

    if (idsCovate.length > 0) {
        const { data: pulli, error: errorePulli } = await client
            .from("pulli")
            .select(`
                id,
                anello,
                data_nascita,
                data_inanellamento,
                covata_id
            `)
            .in("covata_id", idsCovate);

        if (errorePulli) {
            console.error(
                "Errore promemoria inanellamento:",
                errorePulli
            );
        } else {
            (pulli || []).forEach(pullo => {
                if (
                    !pullo.data_inanellamento &&
                    pullo.data_nascita
                ) {
                    promemoria.push({
                        tipo: "Inanellamento",
                        data: pullo.data_nascita,
                        testo: "Inanellamento da registrare" +
                            (pullo.anello ? " - " + pullo.anello : "")
                    });
                }
            });
        }
    }

    promemoria.sort((a, b) =>
        a.data.localeCompare(b.data)
    );

    const promemoriaVisibili = promemoria.filter(item => {
        const dataItem = new Date(item.data + "T00:00:00");

        return !Number.isNaN(dataItem.getTime());
    });

    if (promemoriaVisibili.length === 0) {
        listaPromemoria.appendChild(
            creaElemento(
                "p",
                "empty-state",
                "Nessun promemoria registrato per questa stagione."
            )
        );

        return;
    }

    promemoriaVisibili.forEach(item => {
        const dataItem = new Date(item.data + "T00:00:00");

        const scaduto = dataItem < oggi;

        const oggiStesso =
            dataItem.getTime() === oggi.getTime();

        const card = creaElemento("article", "reminder-card");

        if (scaduto) {
            card.classList.add("reminder-overdue");
        }

        if (oggiStesso) {
            card.classList.add("reminder-today");
        }

        const contenuto = creaElemento(
            "div",
            "reminder-content"
        );

        contenuto.append(
            creaElemento("strong", "", item.testo),
            creaElemento("small", "", item.tipo)
        );

        const data = creaElemento(
            "span",
            "reminder-date",
            formattaData(item.data)
        );

        if (scaduto) {
            data.textContent += " · Da verificare";
        } else if (oggiStesso) {
            data.textContent += " · Oggi";
        }

        card.append(contenuto, data);

        listaPromemoria.appendChild(card);
    });
}

// --------------------------------------------------
// AVVIO APPLICAZIONE
// --------------------------------------------------

async function inizializzaApplicazione() {
    if (!client) {
        authMessage.textContent =
            "Errore: collegamento Supabase non disponibile.";

        return;
    }

    const { data, error } = await client.auth.getSession();

    if (error) {
        authMessage.textContent =
            "Errore sessione: " + error.message;

        return;
    }

    if (data.session) {
        await mostraUtente(data.session.user);
    } else {
        mostraLogin();
    }
}

inizializzaApplicazione();
