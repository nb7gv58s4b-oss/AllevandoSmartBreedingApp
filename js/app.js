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
const exportPdfButton = document.getElementById("export-dashboard-pdf-button");
const exportPdfMessage = document.getElementById("export-dashboard-pdf-message");
const statSoggetti = document.getElementById("stat-soggetti");
const statPulliNonTrasferiti = document.getElementById("stat-pulli-non-trasferiti");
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

// Ricerca genealogica dalla Dashboard
const formRicercaGenealogica = document.getElementById("form-ricerca-genealogica");
const inputRicercaGenealogica = document.getElementById("ricerca-genealogica-anello");
const pulsanteRicercaGenealogica = document.getElementById("pulsante-ricerca-genealogica");
const messaggioRicercaGenealogica = document.getElementById("ricerca-genealogica-message");
const risultatoRicercaGenealogica = document.getElementById("risultato-ricerca-genealogica");

// Nuovo riproduttore
const formNuovoRiproduttore = document.getElementById("form-nuovo-riproduttore");
const messaggioNuovoRiproduttore = document.getElementById("nuovo-riproduttore-message");
const formImpostazioniAllevatore = document.getElementById("form-impostazioni-allevatore");
const inputRnaAllevatore = document.getElementById("rna-allevatore");
const messaggioImpostazioniAllevatore = document.getElementById("impostazioni-allevatore-message");
const pulsanteSalvaRnaAllevatore = document.getElementById("salva-rna-allevatore");

let rnaAllevatore = "";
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

    await caricaImpostazioniAllevatore(user.id);
    await caricaAnniDashboard();
    await caricaCoppie();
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
// IMPOSTAZIONI ALLEVATORE E FORMATO ANELLO
// --------------------------------------------------

function normalizzaRNA(valore) {
    return String(valore || "").trim().toUpperCase();
}

function componiNumeroAnello(rna, anno, numero) {
    const codiceRNA = normalizzaRNA(rna);
    const annoAnello = String(anno || "").trim();
    const numeroAnello = String(numero || "").trim();

    if (!/^[A-Z0-9]+$/.test(codiceRNA)) {
        throw new Error("RNA non valido: usa soltanto lettere e numeri, senza spazi o trattini.");
    }
    if (!/^\d{4}$/.test(annoAnello)) {
        throw new Error("L'anno dell'anello deve contenere esattamente quattro cifre.");
    }
    if (!/^\d+$/.test(numeroAnello)) {
        throw new Error("Il numero dell'anello deve contenere soltanto cifre.");
    }

    return codiceRNA + "-" + annoAnello + "-" + numeroAnello;
}

function scomponiNumeroAnello(anello) {
    const corrispondenza = String(anello || "").trim().match(/^([A-Za-z0-9]+)-(\d{4})-(\d+)$/);
    return corrispondenza
        ? { rna: corrispondenza[1].toUpperCase(), anno: corrispondenza[2], numero: corrispondenza[3] }
        : { rna: "", anno: "", numero: "" };
}

async function caricaImpostazioniAllevatore(userId) {
    const { data, error } = await client
        .from("impostazioni_allevatore")
        .select("rna")
        .eq("user_id", userId)
        .maybeSingle();

    if (error) {
        console.error("Errore caricamento RNA allevatore:", error);
        messaggioImpostazioniAllevatore.textContent =
            "Impossibile caricare l'RNA. Verifica di aver applicato la migrazione SQL delle impostazioni.";
        return;
    }

    rnaAllevatore = normalizzaRNA(data?.rna || "");
    inputRnaAllevatore.value = rnaAllevatore;
    document.getElementById("nuovo-rna").value = rnaAllevatore;
}

if (formImpostazioniAllevatore) {
    formImpostazioniAllevatore.addEventListener("submit", async function(event) {
        event.preventDefault();
        const rna = normalizzaRNA(inputRnaAllevatore.value);

        if (rna && !/^[A-Z0-9]+$/.test(rna)) {
            messaggioImpostazioniAllevatore.textContent =
                "RNA non valido: usa soltanto lettere e numeri, senza spazi o trattini.";
            return;
        }

        pulsanteSalvaRnaAllevatore.disabled = true;
        messaggioImpostazioniAllevatore.textContent = "Salvataggio in corso...";

        try {
            const { data: userData, error: userError } = await client.auth.getUser();
            if (userError || !userData?.user?.id) {
                throw new Error("Sessione non valida. Effettua nuovamente l'accesso.");
            }

            const { error } = await client
                .from("impostazioni_allevatore")
                .upsert({
                    user_id: userData.user.id,
                    rna: rna || null,
                    updated_at: new Date().toISOString()
                }, { onConflict: "user_id" });

            if (error) throw error;

            rnaAllevatore = rna;
            document.getElementById("nuovo-rna").value = rnaAllevatore;
            messaggioImpostazioniAllevatore.textContent = rna
                ? "RNA dell'allevatore salvato. Verrà proposto per i nuovi soggetti e i nuovi nati."
                : "RNA predefinito rimosso.";
        } catch (errore) {
            messaggioImpostazioniAllevatore.textContent =
                "Errore durante il salvataggio: " + errore.message;
        } finally {
            pulsanteSalvaRnaAllevatore.disabled = false;
        }
    });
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

        let anello;
        try {
            anello = componiNumeroAnello(
                document.getElementById("nuovo-rna").value,
                document.getElementById("nuovo-anno-anello").value,
                document.getElementById("nuovo-numero-anello").value
            );
        } catch (errore) {
            messaggioNuovoRiproduttore.textContent = errore.message;
            return;
        }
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
        document.getElementById("nuovo-rna").value = rnaAllevatore;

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

    // Recupera tutte le Smart Card registrate.
    const { data: coppie, error: erroreCoppie } = await client
        .from("coppie")
        .select("id, codice, created_at")
        .order("created_at", { ascending: false });

    if (erroreCoppie) {
        listaCoppie.textContent =
            "Errore nel caricamento: " + erroreCoppie.message;

        console.error("Errore coppie:", erroreCoppie);
        return;
    }

    // Recupera esclusivamente i riproduttori della stagione selezionata.
    const { data: stagioni, error: erroreStagioni } = await client
        .from("anni_riproduttivi")
        .select(`
            coppia_id,
            maschio_anello,
            maschio_mutazione,
            femmina_anello,
            femmina_mutazione
        `)
        .eq("anno", annoSelezionato);

    if (erroreStagioni) {
        listaCoppie.textContent =
            "Errore nel caricamento delle stagioni: " +
            erroreStagioni.message;

        console.error(
            "Errore stagioni archivio coppie:",
            erroreStagioni
        );

        return;
    }

    coppieArchivio = coppie || [];

    // Associa ogni Smart Card alla propria stagione selezionata.
    const stagioniPerCoppia = new Map(
        (stagioni || []).map(stagione => [
            stagione.coppia_id,
            stagione
        ])
    );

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
            "RNA maschio",
            "Anno maschio",
            "Numero maschio",
            "Mutazione maschio",
            "RNA femmina",
            "Anno femmina",
            "Numero femmina",
            "Mutazione femmina"
        ]
    );

    coppieArchivio.forEach(coppia => {
        const riga = document.createElement("tr");

        // Recupera la stagione corrispondente alla Smart Card.
        const stagione = stagioniPerCoppia.get(coppia.id);

        const anelloMaschio = scomponiNumeroAnello(
            stagione?.maschio_anello || ""
        );

        const anelloFemmina = scomponiNumeroAnello(
            stagione?.femmina_anello || ""
        );

        creaCella(
            riga,
            coppia.codice || "Coppia",
            "table-code"
        );

        creaCella(riga, anelloMaschio.rna || "—");
        creaCella(riga, anelloMaschio.anno || "—");
        creaCella(riga, anelloMaschio.numero || "—");

        creaCella(
            riga,
            stagione?.maschio_mutazione || "—"
        );

        creaCella(riga, anelloFemmina.rna || "—");
        creaCella(riga, anelloFemmina.anno || "—");
        creaCella(riga, anelloFemmina.numero || "—");

        creaCella(
            riga,
            stagione?.femmina_mutazione || "—"
        );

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

    if (exportPdfButton) {
        exportPdfButton.disabled = false;
    }
}

annoDashboard.addEventListener("change", async function() {
    annoSelezionato = Number(annoDashboard.value);

    await caricaCoppie();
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

    if (statPulliNonTrasferiti) {
        const { data: conteggioPulli, error: errorePulli } = await client.rpc(
            "conta_pulli_non_trasferiti"
        );
        statPulliNonTrasferiti.textContent = errorePulli
            ? "Dato non disponibile"
            : "di cui " + (conteggioPulli ?? 0) + " pulli non trasferiti";
        if (errorePulli) console.error("Errore conteggio pulli non trasferiti:", errorePulli);
    }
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
                    stato_gestionale,
                    riproduttore_id,
                    data_cessione,
                    data_decesso,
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
                data_cessione,
                data_decesso,
                data_nascita,
                note,
                created_at
            `)
            .order("created_at", { ascending: false });

        if (erroreRiproduttori) throw erroreRiproduttori;

        // 2B. CALCOLA I SOGGETTI ACCOPPIATI NELLA STAGIONE SELEZIONATA.
        // Accoppiato è uno stato derivato: non viene salvato nell'archivio.
        const { data: stagioniCorrenti, error: erroreStagioniCorrenti } = await client
            .from("anni_riproduttivi")
            .select("maschio_soggetto_id, femmina_soggetto_id")
            .eq("anno", String(annoSelezionato));

        if (erroreStagioniCorrenti) throw erroreStagioniCorrenti;

        const statoBasePerId = new Map();
        (riproduttori || []).forEach(s => {
            statoBasePerId.set(s.id, s.stato === "Venduto" ? "Ceduto" : (s.stato || "Disponibile"));
        });
        tuttiIPulli.forEach(p => {
            if (p.riproduttore_id) {
                const stato = p.stato_gestionale ||
                    (String(p.stato || "").trim().toLowerCase() === "deceduto" ? "Deceduto" : "Disponibile");
                statoBasePerId.set(p.riproduttore_id, stato);
            }
        });

        const idsAccoppiati = new Set();
        (stagioniCorrenti || []).forEach(stagione => {
            const maschioId = stagione.maschio_soggetto_id;
            const femminaId = stagione.femmina_soggetto_id;
            if (
                maschioId && femminaId &&
                statoBasePerId.get(maschioId) === "Disponibile" &&
                statoBasePerId.get(femminaId) === "Disponibile"
            ) {
                idsAccoppiati.add(maschioId);
                idsAccoppiati.add(femminaId);
            }
        });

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
                    stato: (() => {
                        const base = pullo.stato_gestionale ||
                            (String(pullo.stato || '').trim().toLowerCase() === 'deceduto' ? 'Deceduto' : 'Disponibile');
                        return base === 'Disponibile' && pullo.riproduttore_id && idsAccoppiati.has(pullo.riproduttore_id)
                            ? 'Accoppiato' : base;
                    })(),
                    data_cessione: pullo.data_cessione || null,
                    data_decesso: pullo.data_decesso || null,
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
            stato: (() => {
                const base = soggetto.stato === "Venduto" ? "Ceduto" : (soggetto.stato || "Disponibile");
                return base === "Disponibile" && idsAccoppiati.has(soggetto.id) ? "Accoppiato" : base;
            })(),
            data_cessione: soggetto.data_cessione || null,
            data_decesso: soggetto.data_decesso || null,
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
            "RNA",
            "Anno anello",
            "Numero anello",
            "Stato",
            "Sesso",
            "Specie",
            "Mutazione",
            "Provenienza",
            "Nascita",
            "Inanellamento",
            "Svezzamento",
            "Stagione",
            "Covata"
        ]
    );

    // Larghezze in pixel calibrate sul contenuto reale di ogni colonna.
    // La tabella mantiene una larghezza leggibile e scorre orizzontalmente
    // quando lo schermo non è sufficiente: nessuna colonna viene schiacciata.
    contenitore.style.overflowX = "auto";
    contenitore.style.overflowY = "hidden";

    const larghezzeColonne = [
        90,  // RNA
        95,  // Anno anello
        105, // Numero anello
        120, // Stato
        65,  // Sesso
        145, // Specie
        190, // Mutazione
        180, // Provenienza
        105, // Nascita
        115, // Inanellamento
        110, // Svezzamento
        90,  // Stagione
        90   // Covata
    ];

    const colgroup = document.createElement("colgroup");

    larghezzeColonne.forEach(larghezza => {
        const colonna = document.createElement("col");
        colonna.style.width = larghezza + "px";
        colgroup.appendChild(colonna);
    });

    const tabella = contenitore.querySelector("table");
    tabella.style.tableLayout = "fixed";
    tabella.style.width = "1500px";
    tabella.style.minWidth = "1500px";
    tabella.style.maxWidth = "none";
    tabella.prepend(colgroup);

    contenitore.querySelectorAll("th, td").forEach(cella => {
        cella.style.whiteSpace = "normal";
        cella.style.overflowWrap = "anywhere";
        cella.style.wordBreak = "normal";
        cella.style.verticalAlign = "top";
        cella.style.boxSizing = "border-box";
        cella.style.padding = "8px 7px";
        cella.style.fontSize = "12px";
        cella.style.overflow = "visible";
        cella.style.textOverflow = "clip";
    });

    elenco.forEach(soggetto => {
        const riga = document.createElement("tr");

        const anelloSoggetto = scomponiNumeroAnello(soggetto.anello);
        creaCella(riga, anelloSoggetto.rna || soggetto.anello || "Senza anello", "table-code");
        creaCella(riga, anelloSoggetto.anno || "—");
        creaCella(riga, anelloSoggetto.numero || "—");

        const cellaStato = creaCella(riga, "");
        const selettoreStato = document.createElement("select");
        selettoreStato.className = "registro-stato-select";
        ["Disponibile", "Accoppiato", "Ceduto", "Deceduto"].forEach(stato => {
            const opzione = document.createElement("option");
            opzione.value = stato;
            opzione.textContent = stato;
            if (stato === "Accoppiato") opzione.disabled = true;
            selettoreStato.appendChild(opzione);
        });
        selettoreStato.value = ["Disponibile", "Accoppiato", "Ceduto", "Deceduto"].includes(soggetto.stato)
            ? soggetto.stato : "Disponibile";
        selettoreStato.addEventListener("change", () => aggiornaStatoRegistro(soggetto, selettoreStato));
        cellaStato.appendChild(selettoreStato);

        creaCella(riga, soggetto.sesso);
        creaCella(riga, soggetto.specie);
        creaCella(riga, soggetto.mutazione);
        creaCella(riga, soggetto.provenienza);
        creaCella(riga, formattaData(soggetto.data_nascita));
        creaCella(riga, formattaData(soggetto.data_inanellamento));
        creaCella(riga, formattaData(soggetto.data_svezzamento));
        creaCella(riga, soggetto.anno || "—");

        creaCella(
            riga,
            soggetto.numero_covata !== null &&
            soggetto.numero_covata !== undefined
                ? soggetto.numero_covata
                : "—"
        );

        tbody.appendChild(riga);
    });

    listaNati.appendChild(contenitore);
}

async function aggiornaStatoRegistro(soggetto, selettore) {
    const nuovoStato = selettore.value;
    const precedente = soggetto.stato || "Disponibile";
    let dataEvento = null;

    if (nuovoStato === "Ceduto" || nuovoStato === "Deceduto") {
        const conferma = window.confirm(
            "Stai impostando il soggetto " + soggetto.anello + " come " + nuovoStato.toLowerCase() + ".\n\n" +
            "La data dell'evento sarà registrata automaticamente con la data odierna.\n" +
            "Le covate e lo storico resteranno conservati.\n\nVuoi procedere?"
        );
        if (!conferma) { selettore.value = precedente; return; }

        const oggi = new Date();
        dataEvento = [
            oggi.getFullYear(),
            String(oggi.getMonth() + 1).padStart(2, "0"),
            String(oggi.getDate()).padStart(2, "0")
        ].join("-");
    }

    selettore.disabled = true;
    const { data, error } = await client.rpc("aggiorna_stato_soggetto", {
        p_tipo_record: soggetto.tipo_record,
        p_soggetto_id: soggetto.id,
        p_nuovo_stato: nuovoStato,
        p_data_evento: dataEvento
    });
    selettore.disabled = false;

    if (error || !data?.success) {
        console.error("Errore aggiornamento stato soggetto:", error || data);
        window.alert("Non è stato possibile aggiornare lo stato: " + (error?.message || data?.messaggio || "errore sconosciuto"));
        selettore.value = precedente;
        return;
    }

    soggetto.stato = nuovoStato;
    soggetto.data_cessione = nuovoStato === "Ceduto" ? dataEvento : null;
    soggetto.data_decesso = nuovoStato === "Deceduto" ? dataEvento : null;
    await caricaRegistroNati();
    await caricaNumeroSoggetti();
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
// ESPORTAZIONE PDF COMPLETA DALLA DASHBOARD
// Esporta tutti i dati dell'allevamento per l'anno selezionato.
// --------------------------------------------------

function dashboardPdfTesto(valore, fallback = "Non indicato") {
    if (valore === null || valore === undefined || String(valore).trim() === "") {
        return fallback;
    }
    return String(valore);
}

function dashboardPdfData(valore) {
    return valore ? formattaData(String(valore)) : "Non indicata";
}

function dashboardPdfAnello(valore) {
    const parti = scomponiNumeroAnello(valore);
    if (!parti.rna) {
        return { rna: dashboardPdfTesto(valore), anno: "—", numero: "—" };
    }
    return { rna: parti.rna, anno: parti.anno, numero: parti.numero };
}

function dashboardPdfTitolo(doc, titolo, y) {
    if (y > 185) {
        doc.addPage();
        y = 32;
    }

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(40, 91, 61);
    doc.text(titolo, 14, y);

    return y + 7;
}

function dashboardPdfTabella(doc, intestazioni, righe, y, opzioni = {}) {
    const corpo = righe.length
        ? righe
        : [intestazioni.map((_, indice) => indice === 0 ? "Nessun dato registrato" : "")];

    doc.autoTable({
        startY: y,
        head: [intestazioni],
        body: corpo,
        theme: "grid",
        // Riserva spazio all'intestazione ripetuta su ogni pagina.
        margin: { top: 30, left: 14, right: 14, bottom: 14 },
        styles: {
            font: "helvetica",
            fontSize: 7,
            cellPadding: 2,
            overflow: "linebreak",
            valign: "top"
        },
        headStyles: {
            fillColor: [40, 91, 61],
            textColor: 255,
            fontStyle: "bold"
        },
        ...(opzioni || {})
    });

    return doc.lastAutoTable.finalY + 7;
}

async function dashboardPdfCaricaPagine(creaQuery, descrizione) {
    const risultati = [];
    const dimensionePagina = 1000;
    let offset = 0;

    while (true) {
        const { data, error } = await creaQuery().range(
            offset,
            offset + dimensionePagina - 1
        );

        if (error) {
            throw new Error(descrizione + ": " + error.message);
        }

        const pagina = data || [];
        risultati.push(...pagina);

        if (pagina.length < dimensionePagina) {
            break;
        }

        offset += dimensionePagina;
    }

    return risultati;
}

async function dashboardPdfCaricaPerIds(tabella, colonna, ids, descrizione) {
    const risultati = [];
    const idsUnici = [...new Set((ids || []).filter(Boolean))];

    for (let indice = 0; indice < idsUnici.length; indice += 100) {
        const gruppo = idsUnici.slice(indice, indice + 100);
        let offset = 0;
        const dimensionePagina = 1000;

        while (true) {
            const { data, error } = await client
                .from(tabella)
                .select("*")
                .in(colonna, gruppo)
                .range(offset, offset + dimensionePagina - 1);

            if (error) {
                throw new Error(descrizione + ": " + error.message);
            }

            const pagina = data || [];
            risultati.push(...pagina);

            if (pagina.length < dimensionePagina) {
                break;
            }

            offset += dimensionePagina;
        }
    }

    return risultati;
}

async function dashboardPdfCaricaAlbero(idsIniziali, userId) {
    const albero = new Map();
    let daCaricare = [...new Set((idsIniziali || []).filter(Boolean))];

    // Risale tutti gli antenati disponibili. Il controllo della mappa
    // evita cicli e richieste ripetute in caso di dati genealogici errati.
    while (daCaricare.length > 0) {
        const gruppo = daCaricare.splice(0, 100)
            .filter(id => id && !albero.has(id));

        if (gruppo.length === 0) {
            continue;
        }

        const { data, error } = await client
            .from("riproduttori")
            .select("id,user_id,anello,sesso,mutazione,specie,data_nascita,padre_id,madre_id,origine,stato,note")
            .eq("user_id", userId)
            .in("id", gruppo);

        if (error) {
            throw new Error("Lettura della genealogia: " + error.message);
        }

        const nuoviId = [];

        (data || []).forEach(soggetto => {
            albero.set(soggetto.id, soggetto);

            if (soggetto.padre_id && !albero.has(soggetto.padre_id)) {
                nuoviId.push(soggetto.padre_id);
            }

            if (soggetto.madre_id && !albero.has(soggetto.madre_id)) {
                nuoviId.push(soggetto.madre_id);
            }
        });

        daCaricare.push(...new Set(nuoviId));
    }

    return albero;
}

async function dashboardPdfCaricaDichiarazioni(idsSoggetti, userId) {
    const dichiarazioni = new Map();
    const colonneCollegamento = [
        "soggetto_a_id",
        "soggetto_b_id",
        "genitore_id",
        "figlio_id"
    ];
    const ids = [...new Set((idsSoggetti || []).filter(Boolean))];

    for (let indice = 0; indice < ids.length; indice += 100) {
        const gruppo = ids.slice(indice, indice + 100);

        for (const colonna of colonneCollegamento) {
            const { data, error } = await client
                .from("dichiarazioni_parentela")
                .select("*")
                .eq("user_id", userId)
                .in(colonna, gruppo);

            if (error) {
                throw new Error("Lettura delle dichiarazioni di parentela: " + error.message);
            }

            (data || []).forEach(dichiarazione => {
                dichiarazioni.set(dichiarazione.id, dichiarazione);
            });
        }
    }

    return [...dichiarazioni.values()];
}

// --------------------------------------------------
// RICERCA GENEALOGICA DALLA DASHBOARD
// La genealogia biologica deriva esclusivamente da padre_id/madre_id.
// Le dichiarazioni manuali restano visualizzate separatamente.
// --------------------------------------------------

function genealogiaNormalizzaAnello(valore) {
    return String(valore || "").trim().toUpperCase().replace(/\s+/g, "");
}

function genealogiaCreaElemento(tag, testo, stile = "") {
    const elemento = document.createElement(tag);
    if (testo !== undefined && testo !== null) elemento.textContent = String(testo);
    if (stile) elemento.style.cssText = stile;
    return elemento;
}

function genealogiaEtichettaSoggetto(soggetto) {
    if (!soggetto) return "Soggetto non presente nell'archivio";
    const dettagli = [soggetto.anello || "Anello non indicato", soggetto.sesso, soggetto.specie]
        .filter(Boolean);
    return dettagli.join(" · ");
}

function genealogiaAggiungiRiga(contenitore, titolo, soggetto, livello, relazione) {
    const riga = genealogiaCreaElemento("div", "", "padding:10px 12px;border:1px solid #dfe7e1;border-radius:8px;background:#fff;margin:6px 0;");
    const intestazione = genealogiaCreaElemento("strong", relazione + (livello > 1 ? " — generazione " + livello : ""), "display:block;color:#285b3d;margin-bottom:3px;");
    const dettaglio = genealogiaCreaElemento("span", genealogiaEtichettaSoggetto(soggetto), "color:#26352c;");
    riga.append(intestazione, dettaglio);
    contenitore.appendChild(riga);
}

async function genealogiaCaricaTuttiRiproduttori(userId) {
    return await dashboardPdfCaricaPagine(
        () => client
            .from("riproduttori")
            .select("id,user_id,anello,sesso,specie,mutazione,data_nascita,padre_id,madre_id,origine,stato")
            .eq("user_id", userId)
            .order("anello", { ascending: true }),
        "Lettura archivio genealogico"
    );
}

async function cercaGenealogiaDashboard(anelloCercato) {
    risultatoRicercaGenealogica.replaceChildren();
    messaggioRicercaGenealogica.textContent = "Ricerca in corso...";
    messaggioRicercaGenealogica.style.color = "#52645a";

    const { data: userData, error: userError } = await client.auth.getUser();
    if (userError || !userData?.user?.id) {
        throw new Error("Sessione non valida. Effettua nuovamente l'accesso.");
    }
    const userId = userData.user.id;

    const riproduttori = await genealogiaCaricaTuttiRiproduttori(userId);
    const mappa = new Map(riproduttori.map(s => [s.id, { ...s, tipo_archivio: "riproduttore" }]));

    // Integra anche i pulli non ancora collegati a un record riproduttore.
    // I genitori biologici sono ricavati esclusivamente dalla covata di provenienza.
    const pulli = await dashboardPdfCaricaPagine(
        () => client
            .from("pulli")
            .select("id,covata_id,anello,sesso,mutazione,data_nascita,stato,riproduttore_id")
            .order("data_nascita", { ascending: true, nullsFirst: true }),
        "Lettura dei pulli per la genealogia"
    );
    const covate = await dashboardPdfCaricaPagine(
        () => client
            .from("covate")
            .select("id,maschio_soggetto_id,femmina_soggetto_id"),
        "Lettura delle covate per la genealogia"
    );
    const covatePerId = new Map(covate.map(c => [c.id, c]));

    pulli.forEach(pullo => {
        const covata = covatePerId.get(pullo.covata_id);
        const idNodo = pullo.riproduttore_id || ("pullo:" + pullo.id);
        const precedente = mappa.get(idNodo) || {};
        mappa.set(idNodo, {
            ...precedente,
            id: idNodo,
            anello: precedente.anello || pullo.anello,
            sesso: precedente.sesso || pullo.sesso,
            mutazione: precedente.mutazione || pullo.mutazione,
            data_nascita: precedente.data_nascita || pullo.data_nascita,
            padre_id: precedente.padre_id || covata?.maschio_soggetto_id || null,
            madre_id: precedente.madre_id || covata?.femmina_soggetto_id || null,
            tipo_archivio: precedente.tipo_archivio || "pullo",
            stato: precedente.stato || pullo.stato || null
        });
    });

    const tutti = [...mappa.values()];
    const chiave = genealogiaNormalizzaAnello(anelloCercato);
    const corrispondenze = tutti.filter(s => genealogiaNormalizzaAnello(s.anello) === chiave);

    if (corrispondenze.length === 0) {
        messaggioRicercaGenealogica.textContent = "Nessun soggetto trovato nell'archivio riproduttori con questo numero di anello. Verifica di aver inserito il numero completo.";
        messaggioRicercaGenealogica.style.color = "#8a4b08";
        return;
    }
    if (corrispondenze.length > 1) {
        messaggioRicercaGenealogica.textContent = "Attenzione: nell'archivio risultano " + corrispondenze.length + " soggetti con questo stesso anello. La ricerca è stata interrotta per evitare di associare la genealogia al soggetto sbagliato.";
        messaggioRicercaGenealogica.style.color = "#b42318";
        return;
    }

    const radice = corrispondenze[0];
    const figliPerGenitore = new Map();
    tutti.forEach(s => {
        [s.padre_id, s.madre_id].filter(Boolean).forEach(id => {
            if (!figliPerGenitore.has(id)) figliPerGenitore.set(id, []);
            figliPerGenitore.get(id).push(s);
        });
    });

    // Antenati: risalita ricorsiva con protezione dai cicli.
    const antenati = [];
    const visitatiAntenati = new Set([radice.id]);
    let livello = [{ id: radice.id, livello: 0 }];
    while (livello.length) {
        const prossimi = [];
        livello.forEach(voce => {
            const soggetto = mappa.get(voce.id);
            if (!soggetto) return;
            const genitori = [
                { id: soggetto.padre_id, relazione: voce.livello === 0 ? "Padre" : "Ascendente per linea paterna" },
                { id: soggetto.madre_id, relazione: voce.livello === 0 ? "Madre" : "Ascendente per linea materna" }
            ];
            genitori.forEach(g => {
                if (!g.id) return;
                if (visitatiAntenati.has(g.id)) return;
                visitatiAntenati.add(g.id);
                const genitore = mappa.get(g.id) || null;
                antenati.push({ soggetto: genitore, id: g.id, livello: voce.livello + 1, relazione: g.relazione });
                if (genitore) prossimi.push({ id: g.id, livello: voce.livello + 1 });
            });
        });
        livello = prossimi;
    }

    // Discendenti: ricerca ricorsiva tramite gli indici padre_id/madre_id.
    const discendenti = [];
    const visitatiDiscendenti = new Set([radice.id]);
    let coda = [{ soggetto: radice, livello: 0 }];
    while (coda.length) {
        const corrente = coda.shift();
        const figli = figliPerGenitore.get(corrente.soggetto.id) || [];
        figli.forEach(figlio => {
            if (visitatiDiscendenti.has(figlio.id)) return;
            visitatiDiscendenti.add(figlio.id);
            const livelloFiglio = corrente.livello + 1;
            discendenti.push({ soggetto: figlio, livello: livelloFiglio, relazione: livelloFiglio === 1 ? "Figlio/a" : "Discendente" });
            coda.push({ soggetto: figlio, livello: livelloFiglio });
        });
    }

    // Insieme dei soggetti biologicamente collegati, includendo la radice.
    const idsBiologici = new Set([radice.id]);
    antenati.forEach(x => { if (x.id) idsBiologici.add(x.id); });
    discendenti.forEach(x => idsBiologici.add(x.soggetto.id));

    const idsArchivioPerDichiarazioni = [...idsBiologici]
        .filter(id => !String(id).startsWith("pullo:"));
    const dichiarazioni = await dashboardPdfCaricaDichiarazioni(idsArchivioPerDichiarazioni, userId);
    const idsEsterni = new Set();
    dichiarazioni.forEach(d => {
        [d.soggetto_a_id, d.soggetto_b_id, d.genitore_id, d.figlio_id]
            .filter(Boolean).forEach(id => {
                if (!String(id).startsWith("pullo:") && !mappa.has(id)) idsEsterni.add(id);
            });
    });
    if (idsEsterni.size) {
        const extra = await dashboardPdfCaricaPerIds("riproduttori", "id", [...idsEsterni], "Lettura soggetti delle dichiarazioni");
        extra.filter(s => s.user_id === userId).forEach(s => mappa.set(s.id, s));
    }

    const scheda = genealogiaCreaElemento("div", "", "margin-top:18px;");
    const titoloRadice = genealogiaCreaElemento("h3", "Soggetto cercato", "color:#285b3d;margin:0 0 8px;");
    const origineRadice = radice.tipo_archivio === "pullo" ? " · Presente nell'archivio pulli" : " · Presente nell'archivio riproduttori";
    const dettaglioRadice = genealogiaCreaElemento("p", genealogiaEtichettaSoggetto(radice) + origineRadice, "margin:0 0 16px;font-weight:600;");
    scheda.append(titoloRadice, dettaglioRadice);

    const sezioneBio = genealogiaCreaElemento("section", "", "margin:16px 0;padding:16px;border:1px solid #d7e3da;border-radius:10px;background:#f7faf7;");
    sezioneBio.appendChild(genealogiaCreaElemento("h3", "Genealogia biologica", "color:#285b3d;margin:0 0 6px;"));
    sezioneBio.appendChild(genealogiaCreaElemento("p", "Relazioni ricostruite dai campi padre e madre registrati nell'archivio. I collegamenti mancanti non vengono dedotti.", "margin:0 0 12px;color:#52645a;"));
    sezioneBio.appendChild(genealogiaCreaElemento("h4", "Ascendenti", "margin:12px 0 6px;color:#26352c;"));
    if (!antenati.length) sezioneBio.appendChild(genealogiaCreaElemento("p", "Nessun ascendente registrato.", "color:#66736b;"));
    antenati.forEach(x => genealogiaAggiungiRiga(sezioneBio, "", x.soggetto, x.livello, x.relazione));
    sezioneBio.appendChild(genealogiaCreaElemento("h4", "Discendenti", "margin:16px 0 6px;color:#26352c;"));
    if (!discendenti.length) sezioneBio.appendChild(genealogiaCreaElemento("p", "Nessun discendente registrato.", "color:#66736b;"));
    discendenti.forEach(x => genealogiaAggiungiRiga(sezioneBio, "", x.soggetto, x.livello, x.relazione));
    if (antenati.some(x => !x.soggetto)) {
        sezioneBio.appendChild(genealogiaCreaElemento("p", "Alcuni collegamenti indicano un genitore non presente nell'archivio: il relativo anello non è disponibile.", "margin-top:10px;color:#8a4b08;"));
    }
    scheda.appendChild(sezioneBio);

    const sezioneDichiarata = genealogiaCreaElemento("section", "", "margin:16px 0;padding:16px;border:1px solid #e5dfd2;border-radius:10px;background:#fffdf8;");
    sezioneDichiarata.appendChild(genealogiaCreaElemento("h3", "Dichiarazioni di parentela", "color:#76551c;margin:0 0 6px;"));
    sezioneDichiarata.appendChild(genealogiaCreaElemento("p", "Relazioni inserite manualmente: sono mostrate separatamente e non vengono trattate come collegamenti biologici certi.", "margin:0 0 12px;color:#665b49;"));
    if (!dichiarazioni.length) {
        sezioneDichiarata.appendChild(genealogiaCreaElemento("p", "Nessuna dichiarazione manuale collegata ai soggetti di questa genealogia."));
    } else {
        dichiarazioni.forEach(d => {
            const riga = genealogiaCreaElemento("article", "", "padding:12px;margin:8px 0;border:1px solid #ece5d8;border-radius:8px;background:#fff;");
            const a = mappa.get(d.soggetto_a_id);
            const b = mappa.get(d.soggetto_b_id);
            riga.appendChild(genealogiaCreaElemento("strong", (d.tipo_parentela || "Parentela dichiarata").replace(/_/g, " "), "display:block;color:#76551c;margin-bottom:5px;"));
            riga.appendChild(genealogiaCreaElemento("p", "Soggetto A: " + genealogiaEtichettaSoggetto(a), "margin:3px 0;"));
            riga.appendChild(genealogiaCreaElemento("p", "Soggetto B: " + genealogiaEtichettaSoggetto(b), "margin:3px 0;"));
            if (d.genitore_id || d.figlio_id) {
                riga.appendChild(genealogiaCreaElemento("p", "Genitore: " + genealogiaEtichettaSoggetto(mappa.get(d.genitore_id)) + " | Figlio: " + genealogiaEtichettaSoggetto(mappa.get(d.figlio_id)), "margin:3px 0;"));
            }
            if (d.linea_parentela) riga.appendChild(genealogiaCreaElemento("p", "Linea: " + d.linea_parentela.replace(/_/g, " "), "margin:3px 0;"));
            if (d.descrizione_parentela) riga.appendChild(genealogiaCreaElemento("p", "Descrizione: " + d.descrizione_parentela, "margin:3px 0;"));
            if (d.provenienza) riga.appendChild(genealogiaCreaElemento("p", "Provenienza: " + d.provenienza, "margin:3px 0;"));
            if (d.note) riga.appendChild(genealogiaCreaElemento("p", "Note: " + d.note, "margin:3px 0;"));
            sezioneDichiarata.appendChild(riga);
        });
    }
    scheda.appendChild(sezioneDichiarata);
    risultatoRicercaGenealogica.appendChild(scheda);
    messaggioRicercaGenealogica.textContent = "Ricerca completata per " + (radice.anello || "soggetto selezionato") + ".";
    messaggioRicercaGenealogica.style.color = "#285b3d";
}

if (formRicercaGenealogica) {
    formRicercaGenealogica.addEventListener("submit", async function(event) {
        event.preventDefault();
        const anello = inputRicercaGenealogica.value.trim();
        if (!anello) {
            messaggioRicercaGenealogica.textContent = "Inserisci il numero completo dell'anello.";
            return;
        }
        pulsanteRicercaGenealogica.disabled = true;
        pulsanteRicercaGenealogica.textContent = "Ricerca...";
        try {
            await cercaGenealogiaDashboard(anello);
        } catch (errore) {
            console.error("Errore ricerca genealogica:", errore);
            messaggioRicercaGenealogica.textContent = "Ricerca non completata: " + (errore.message || "errore imprevisto");
            messaggioRicercaGenealogica.style.color = "#b42318";
        } finally {
            pulsanteRicercaGenealogica.disabled = false;
            pulsanteRicercaGenealogica.textContent = "Cerca genealogia";
        }
    });
}

async function esportaDashboardPDF() {
    const anno = Number(annoDashboard.value);

    if (!Number.isInteger(anno) || anno <= 0) {
        exportPdfMessage.textContent = "Seleziona una stagione riproduttiva.";
        exportPdfMessage.style.color = "#b42318";
        return;
    }

    if (!window.jspdf || !window.jspdf.jsPDF) {
        exportPdfMessage.textContent =
            "Libreria PDF non disponibile. Ricarica la pagina e riprova.";
        exportPdfMessage.style.color = "#b42318";
        return;
    }

    exportPdfButton.disabled = true;
    exportPdfButton.textContent = "Preparazione PDF...";
    exportPdfMessage.textContent = "Raccolta dei dati della stagione " + anno + "...";
    exportPdfMessage.style.color = "#52645a";

    try {
        const { data: utenteData, error: utenteError } = await client.auth.getUser();

        if (utenteError || !utenteData || !utenteData.user || !utenteData.user.id) {
            throw new Error("Impossibile verificare l'account autenticato.");
        }

        const userId = utenteData.user.id;

        // 1. Tutte le stagioni dell'anno selezionato: una per ciascuna coppia.
        const stagioni = await dashboardPdfCaricaPagine(
            () => client
                .from("anni_riproduttivi")
                .select("*")
                .eq("anno", anno)
                .order("coppia_id", { ascending: true }),
            "Lettura delle stagioni"
        );

        if (stagioni.length === 0) {
            throw new Error("Non risultano stagioni riproduttive registrate per il " + anno + ".");
        }

        const mappaStagioni = new Map(stagioni.map(stagione => [stagione.id, stagione]));
        const idsStagioni = stagioni.map(stagione => stagione.id);

        // 2. Tutte le covate appartenenti a tutte le coppie dell'anno.
        const covate = await dashboardPdfCaricaPerIds(
            "covate",
            "anno_id",
            idsStagioni,
            "Lettura delle covate"
        );

        const idsCovate = covate.map(covata => covata.id);

        // 3. Tutte le uova e tutti i pulli, senza escludere quelli trasferiti.
        const [uova, pulli] = idsCovate.length
            ? await Promise.all([
                dashboardPdfCaricaPerIds("uova", "covata_id", idsCovate, "Lettura delle uova"),
                dashboardPdfCaricaPerIds("pulli", "covata_id", idsCovate, "Lettura dei pulli")
            ])
            : [[], []];

        const coppiaIds = [...new Set(
            stagioni.map(stagione => stagione.coppia_id).filter(Boolean)
        )];

        const coppie = coppiaIds.length
            ? await dashboardPdfCaricaPerIds("coppie", "id", coppiaIds, "Lettura delle coppie")
            : [];

        const mappaCoppie = new Map(coppie.map(coppia => [coppia.id, coppia]));
        const mappaUova = new Map();

        uova.forEach(uovo => {
            if (!mappaUova.has(uovo.covata_id)) {
                mappaUova.set(uovo.covata_id, []);
            }
            mappaUova.get(uovo.covata_id).push(uovo);
        });

        const mappaPulli = new Map();

        pulli.forEach(pullo => {
            if (!mappaPulli.has(pullo.covata_id)) {
                mappaPulli.set(pullo.covata_id, []);
            }
            mappaPulli.get(pullo.covata_id).push(pullo);
        });

        const mappaCovate = new Map(covate.map(covata => [covata.id, covata]));

        covate.forEach(covata => {
            const stagione = mappaStagioni.get(covata.anno_id);
            covata._stagione = stagione || null;
            covata._coppia = stagione
                ? mappaCoppie.get(stagione.coppia_id) || null
                : null;
            covata._uova = mappaUova.get(covata.id) || [];
            covata._pulli = mappaPulli.get(covata.id) || [];

            covata._uova.sort((a, b) => Number(a.numero || 0) - Number(b.numero || 0));
            covata._pulli.sort((a, b) =>
                String(a.data_nascita || "").localeCompare(String(b.data_nascita || ""))
            );
        });

        // 4. Recupera i riproduttori attuali e quelli storici indicati nelle covate.
        const anelliDaCercare = new Set();

        stagioni.forEach(stagione => {
            if (stagione.maschio_anello) anelliDaCercare.add(stagione.maschio_anello);
            if (stagione.femmina_anello) anelliDaCercare.add(stagione.femmina_anello);
        });

        covate.forEach(covata => {
            if (covata.maschio_anello) anelliDaCercare.add(covata.maschio_anello);
            if (covata.femmina_anello) anelliDaCercare.add(covata.femmina_anello);
        });

        const riproduttoriPerAnello = anelliDaCercare.size
            ? await dashboardPdfCaricaPagine(
                () => client
                    .from("riproduttori")
                    .select("id,user_id,anello,sesso,mutazione,specie,data_nascita,padre_id,madre_id,origine,stato,note")
                    .eq("user_id", userId)
                    .in("anello", [...anelliDaCercare]),
                "Lettura dei riproduttori"
            )
            : [];

        const idsGenealogia = new Set();

        covate.forEach(covata => {
            if (covata.maschio_soggetto_id) idsGenealogia.add(covata.maschio_soggetto_id);
            if (covata.femmina_soggetto_id) idsGenealogia.add(covata.femmina_soggetto_id);
        });

        pulli.forEach(pullo => {
            if (pullo.riproduttore_id) idsGenealogia.add(pullo.riproduttore_id);
        });

        riproduttoriPerAnello.forEach(soggetto => idsGenealogia.add(soggetto.id));

        const albero = await dashboardPdfCaricaAlbero([...idsGenealogia], userId);
        const dichiarazioni = await dashboardPdfCaricaDichiarazioni([...albero.keys()], userId);

        const riproduttoriPerAnelloMap = new Map(
            riproduttoriPerAnello.map(soggetto => [soggetto.anello, soggetto])
        );

        // 5. Preparazione del documento.
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF({
            orientation: "landscape",
            unit: "mm",
            format: "a4"
        });

        const larghezzaPagina = doc.internal.pageSize.getWidth();

        doc.setProperties({
            title: "ALLEVANDO - Registro allevamento " + anno,
            subject: "Registro completo dell'allevamento per la stagione " + anno,
            author: "ALLEVANDO Smart Breeding"
        });

        doc.setFont("helvetica", "bold");
        doc.setFontSize(14);
        doc.setTextColor(38, 53, 44);
        doc.text("Registro completo della stagione riproduttiva " + anno, 14, 36);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.setTextColor(95, 105, 98);
        doc.text(
            "Esportato il " + new Date().toLocaleDateString("it-IT") +
            "  |  Documento riferito a tutte le coppie dell'allevamento",
            14,
            43
        );

        let y = 53;

        // 6. Riepilogo statistico dell'intero allevamento.
        const normalizza = valore =>
            String(valore || "").trim().toLowerCase();

        const uovaFeconde = uova.filter(uovo =>
            ["fecondo", "schiuso", "non schiuso", "pullo morto nell'uovo"]
                .includes(normalizza(uovo.esito_speratura))
        ).length;

        const uovaNonFeconde = uova.filter(uovo =>
            normalizza(uovo.esito_speratura) === "non fecondo"
        ).length;

        const uovaSchiuse = uova.filter(uovo =>
            normalizza(uovo.esito_speratura) === "schiuso"
        ).length;

        const uovaNonSchiuse = uova.filter(uovo =>
            normalizza(uovo.esito_speratura) === "non schiuso"
        ).length;

        const uovaDaVerificare = uova.filter(uovo =>
            !normalizza(uovo.esito_speratura) ||
            normalizza(uovo.esito_speratura) === "da verificare"
        ).length;

        const uovaConMorte = uova.filter(uovo =>
            normalizza(uovo.esito_speratura) === "pullo morto nell'uovo"
        ).length;

        const pulliSvezzati = pulli.filter(pullo => !!pullo.data_svezzamento).length;
        const pulliTrasferiti = pulli.filter(pullo =>
            normalizza(pullo.stato) === "trasferito"
        ).length;
        const coppieCoinvolte = new Set(
            stagioni.map(stagione => stagione.coppia_id).filter(Boolean)
        ).size;

        y = dashboardPdfTitolo(doc, "1. RIEPILOGO GENERALE", y);
        y = dashboardPdfTabella(
            doc,
            ["Indicatore", "Valore", "Indicatore", "Valore"],
            [
                ["Anno", String(anno), "Coppie con stagione registrata", String(coppieCoinvolte)],
                ["Stagioni/coppie", String(stagioni.length), "Covate registrate", String(covate.length)],
                ["Uova registrate", String(uova.length), "Pulli registrati", String(pulli.length)],
                ["Uova feconde (criterio gestionale)", String(uovaFeconde), "Uova non feconde", String(uovaNonFeconde)],
                ["Uova schiuse", String(uovaSchiuse), "Uova non schiuse", String(uovaNonSchiuse)],
                ["Uova da verificare", String(uovaDaVerificare), "Pulli morti nell'uovo", String(uovaConMorte)],
                ["Pulli svezzati", String(pulliSvezzati), "Pulli trasferiti", String(pulliTrasferiti)],
                ["Pulli collegati a riproduttore in archivio", String(pulli.filter(p => !!p.riproduttore_id).length), "Riproduttori/antenati in genealogia", String(albero.size)]
            ],
            y
        );

        // 7. Elenco di tutte le coppie e dei riproduttori assegnati nell'anno.
        y = dashboardPdfTitolo(doc, "2. COPPIE E RIPRODUTTORI DELLA STAGIONE", y);

        const righeCoppie = stagioni.map(stagione => {
            const coppia = mappaCoppie.get(stagione.coppia_id);
            const covateCoppia = covate.filter(covata => covata.anno_id === stagione.id);
            const maschio = riproduttoriPerAnelloMap.get(stagione.maschio_anello);
            const femmina = riproduttoriPerAnelloMap.get(stagione.femmina_anello);

            const anelloMaschio = dashboardPdfAnello(stagione.maschio_anello);
            const anelloFemmina = dashboardPdfAnello(stagione.femmina_anello);

            return [
                dashboardPdfTesto(coppia?.codice, "Coppia"),
                anelloMaschio.rna,
                anelloMaschio.anno,
                anelloMaschio.numero,
                dashboardPdfTesto(stagione.maschio_mutazione),
                dashboardPdfTesto(maschio?.specie),
                anelloFemmina.rna,
                anelloFemmina.anno,
                anelloFemmina.numero,
                dashboardPdfTesto(stagione.femmina_mutazione),
                dashboardPdfTesto(femmina?.specie),
                String(covateCoppia.length)
            ];
        });

        y = dashboardPdfTabella(
            doc,
            ["Coppia", "RNA M", "Anno M", "N. M", "Mutazione M", "Specie M", "RNA F", "Anno F", "N. F", "Mutazione F", "Specie F", "Covate"],
            righeCoppie,
            y,
            { styles: { fontSize: 5.8, cellPadding: 1.5 } }
        );

        // 8. Dettaglio completo: tutte le covate della stessa coppia restano raggruppate.
        y = dashboardPdfTitolo(doc, "3. DETTAGLIO COMPLETO DELLE COVATE", y);

        const stagioniPerCoppia = new Map();
        stagioni.forEach(stagione => {
            if (!stagioniPerCoppia.has(stagione.coppia_id)) {
                stagioniPerCoppia.set(stagione.coppia_id, stagione);
            }
        });

        const covatePerCoppia = new Map();
        covate.forEach(covata => {
            const idCoppia = covata._stagione?.coppia_id || "senza-coppia";
            if (!covatePerCoppia.has(idCoppia)) covatePerCoppia.set(idCoppia, []);
            covatePerCoppia.get(idCoppia).push(covata);
        });

        const coppieDaStampare = [...stagioniPerCoppia.entries()].sort((a, b) => {
            const codiceA = String(mappaCoppie.get(a[0])?.codice || "");
            const codiceB = String(mappaCoppie.get(b[0])?.codice || "");
            return codiceA.localeCompare(codiceB, "it");
        });

        if (coppieDaStampare.length === 0) {
            y = dashboardPdfTabella(doc, ["Covate"], [["Nessuna covata registrata per questa stagione."]], y);
        }

        const testoUnaRiga = (testo, larghezzaMassima, dimensione = 7) => {
            let risultato = String(testo || "").replace(/\s+/g, " ").trim();
            doc.setFont("helvetica", "bold");
            doc.setFontSize(dimensione);
            if (doc.getTextWidth(risultato) <= larghezzaMassima) return risultato;
            while (risultato.length > 3 && doc.getTextWidth(risultato + "…") > larghezzaMassima) {
                risultato = risultato.slice(0, -1);
            }
            return risultato + "…";
        };

        for (const [idCoppia, stagione] of coppieDaStampare) {
            // Ogni coppia inizia sempre su una pagina nuova.
            doc.addPage();
            y = 32;

            const coppia = mappaCoppie.get(idCoppia);
            const covateCoppia = (covatePerCoppia.get(idCoppia) || []).sort(
                (a, b) => Number(a.numero || 0) - Number(b.numero || 0)
            );
            const maschio = riproduttoriPerAnelloMap.get(stagione.maschio_anello);
            const femmina = riproduttoriPerAnelloMap.get(stagione.femmina_anello);
            const specie = maschio?.specie || femmina?.specie || "Specie non indicata";
            const mutazioneMaschio = stagione.maschio_mutazione || maschio?.mutazione || "";
            const mutazioneFemmina = stagione.femmina_mutazione || femmina?.mutazione || "";
            const mutazione = mutazioneMaschio && mutazioneFemmina && mutazioneMaschio !== mutazioneFemmina
                ? "M: " + mutazioneMaschio + " / F: " + mutazioneFemmina
                : (mutazioneMaschio || mutazioneFemmina || "Mutazione non indicata");
            const anelloMaschio = dashboardPdfAnello(stagione.maschio_anello);
            const anelloFemmina = dashboardPdfAnello(stagione.femmina_anello);
            const gabbie = [...new Set(covateCoppia.map(c => String(c.gabbia || "").trim()).filter(Boolean))];
            const testoGabbia = gabbie.length ? "Gabbia " + gabbie.join(", ") : "Gabbia non indicata";
            const intestazioneCoppia = [
                dashboardPdfTesto(coppia?.codice, "Coppia"),
                specie,
                mutazione,
                "♂ " + [anelloMaschio.rna, anelloMaschio.anno, anelloMaschio.numero].filter(v => v && v !== "—").join("-"),
                "× ♀ " + [anelloFemmina.rna, anelloFemmina.anno, anelloFemmina.numero].filter(v => v && v !== "—").join("-"),
                testoGabbia
            ].join(" | ");

            doc.setFont("helvetica", "bold");
            doc.setFontSize(7);
            doc.setTextColor(40, 91, 61);
            doc.text(testoUnaRiga(intestazioneCoppia, larghezzaPagina - 28, 7), 14, y);
            y += 9;

            if (covateCoppia.length === 0) {
                y = dashboardPdfTabella(doc, ["Covate"], [["Nessuna covata registrata per questa coppia nella stagione selezionata."]], y);
                continue;
            }

            for (const covata of covateCoppia) {
                if (y > 178) {
                    doc.addPage();
                    y = 32;
                }

                y = dashboardPdfTitolo(doc, "Covata n. " + dashboardPdfTesto(covata.numero), y);

                y = dashboardPdfTabella(
                    doc,
                    ["Campo", "Dato", "Campo", "Dato"],
                    [
                        ["Gabbia", dashboardPdfTesto(covata.gabbia), "Stato", dashboardPdfTesto(covata.stato)],
                        ["Deposizione", dashboardPdfData(covata.data_deposizione), "Inizio cova", dashboardPdfData(covata.data_inizio_cova)],
                        ["Speratura prevista", dashboardPdfData(covata.data_speratura_prevista), "Speratura effettiva", dashboardPdfData(covata.data_speratura_effettiva)],
                        ["Uova deposte (dato covata)", dashboardPdfTesto(covata.uova_deposte), "Uova feconde (dato covata)", dashboardPdfTesto(covata.uova_feconde)],
                        ["Schiusa prevista", dashboardPdfData(covata.data_schiusa_prevista), "Schiusa effettiva", dashboardPdfData(covata.data_schiusa_effettiva)],
                        ["RNA maschio storico", dashboardPdfAnello(covata.maschio_anello).rna, "Anno maschio", dashboardPdfAnello(covata.maschio_anello).anno],
                        ["Numero anello maschio", dashboardPdfAnello(covata.maschio_anello).numero, "Mutazione maschio", dashboardPdfTesto(covata.maschio_mutazione)],
                        ["RNA femmina storica", dashboardPdfAnello(covata.femmina_anello).rna, "Anno femmina", dashboardPdfAnello(covata.femmina_anello).anno],
                        ["Numero anello femmina", dashboardPdfAnello(covata.femmina_anello).numero, "Mutazione femmina", dashboardPdfTesto(covata.femmina_mutazione)],
                        ["Note", dashboardPdfTesto(covata.note), "", ""]
                    ],
                    y
                );

                y = dashboardPdfTitolo(doc, "Uova della covata", y);
                y = dashboardPdfTabella(
                    doc,
                    ["N. uovo", "Deposizione", "Esito speratura", "Condizione", "Note"],
                    covata._uova.map(uovo => [
                        dashboardPdfTesto(uovo.numero),
                        dashboardPdfData(uovo.data_deposizione),
                        dashboardPdfTesto(uovo.esito_speratura),
                        dashboardPdfTesto(uovo.condizione),
                        dashboardPdfTesto(uovo.note)
                    ]),
                    y,
                    { styles: { fontSize: 7 }, columnStyles: { 4: { cellWidth: 65 } } }
                );

                y = dashboardPdfTitolo(doc, "Pulli della covata", y);
                y = dashboardPdfTabella(
                    doc,
                    ["RNA", "Anno", "N. anello", "Sesso", "Mutazione", "Nascita", "Inanellamento", "Svezzamento", "Stato", "Uovo origine", "RNA soggetto archivio", "Anno soggetto", "N. soggetto", "Note"],
                    covata._pulli.map(pullo => {
                        const uovoOrigine = covata._uova.find(uovo => uovo.id === pullo.uovo_id);
                        const riproduttoreCollegato = albero.get(pullo.riproduttore_id);
                        const anelloPullo = dashboardPdfAnello(pullo.anello);
                        const anelloArchivio = dashboardPdfAnello(riproduttoreCollegato?.anello);

                        return [
                            anelloPullo.rna,
                            anelloPullo.anno,
                            anelloPullo.numero,
                            dashboardPdfTesto(pullo.sesso),
                            dashboardPdfTesto(pullo.mutazione),
                            dashboardPdfData(pullo.data_nascita),
                            dashboardPdfData(pullo.data_inanellamento),
                            dashboardPdfData(pullo.data_svezzamento),
                            dashboardPdfTesto(pullo.stato),
                            dashboardPdfTesto(uovoOrigine?.numero),
                            riproduttoreCollegato ? anelloArchivio.rna : (pullo.riproduttore_id ? "Collegamento non trovato" : "Non collegato"),
                            riproduttoreCollegato ? anelloArchivio.anno : "—",
                            riproduttoreCollegato ? anelloArchivio.numero : "—",
                            dashboardPdfTesto(pullo.note)
                        ];
                    }),
                    y,
                    {
                        styles: { fontSize: 5.7, cellPadding: 1, overflow: "linebreak", minCellHeight: 5 },
                        columnStyles: {
                            0: { cellWidth: 15 }, 1: { cellWidth: 10 }, 2: { cellWidth: 13 },
                            3: { cellWidth: 15 }, 4: { cellWidth: 22 }, 5: { cellWidth: 17 },
                            6: { cellWidth: 19 }, 7: { cellWidth: 18 }, 8: { cellWidth: 13 },
                            9: { cellWidth: 14 }, 10: { cellWidth: 23 }, 11: { cellWidth: 13 },
                            12: { cellWidth: 13 }, 13: { cellWidth: 54, overflow: "ellipsize" }
                        }
                    }
                );
            }
        }

        // 9. Genealogia biologica: riproduttori della stagione, genitori storici
        // e tutti gli antenati presenti nell'archivio.
        y = dashboardPdfTitolo(doc, "4. GENEALOGIA BIOLOGICA", y);

        const righeGenealogia = [...albero.values()]
            .sort((a, b) =>
                String(a.anello || "").localeCompare(String(b.anello || ""), "it")
            )
            .map(soggetto => {
                const padre = albero.get(soggetto.padre_id);
                const madre = albero.get(soggetto.madre_id);

                const anelloSoggetto = dashboardPdfAnello(soggetto.anello);
                const anelloPadre = dashboardPdfAnello(padre?.anello);
                const anelloMadre = dashboardPdfAnello(madre?.anello);
                return [
                    anelloSoggetto.rna, anelloSoggetto.anno, anelloSoggetto.numero,
                    dashboardPdfTesto(soggetto.sesso),
                    dashboardPdfTesto(soggetto.specie),
                    dashboardPdfTesto(soggetto.mutazione),
                    anelloPadre.rna, anelloPadre.anno, anelloPadre.numero,
                    anelloMadre.rna, anelloMadre.anno, anelloMadre.numero,
                    dashboardPdfData(soggetto.data_nascita)
                ];
            });

        y = dashboardPdfTabella(
            doc,
            ["RNA", "Anno", "N. anello", "Sesso", "Specie", "Mutazione", "RNA padre", "Anno padre", "N. padre", "RNA madre", "Anno madre", "N. madre", "Nascita"],
            righeGenealogia,
            y,
            { styles: { fontSize: 5.5, cellPadding: 1.2 } }
        );

        // 10. Le dichiarazioni manuali restano distinte dalla genealogia biologica.
        y = dashboardPdfTitolo(doc, "5. DICHIARAZIONI DI PARENTELA", y);

        const formatoAnelloDichiarazione = id => {
            const soggetto = albero.get(id);
            const parti = dashboardPdfAnello(soggetto?.anello);
            return [parti.rna, parti.anno, parti.numero].join(" / ");
        };
        const righeDichiarazioni = dichiarazioni.map(dichiarazione => [
            formatoAnelloDichiarazione(dichiarazione.soggetto_a_id),
            formatoAnelloDichiarazione(dichiarazione.soggetto_b_id),
            dashboardPdfTesto(dichiarazione.tipo_parentela),
            dashboardPdfTesto(dichiarazione.linea_parentela),
            formatoAnelloDichiarazione(dichiarazione.genitore_id),
            formatoAnelloDichiarazione(dichiarazione.figlio_id),
            dashboardPdfTesto(dichiarazione.descrizione_parentela),
            dashboardPdfTesto(dichiarazione.provenienza),
            dashboardPdfTesto(dichiarazione.note)
        ]);

        y = dashboardPdfTabella(
            doc,
            ["Soggetto A", "Soggetto B", "Tipo", "Linea", "Genitore", "Figlio", "Descrizione", "Provenienza", "Note"],
            righeDichiarazioni,
            y,
            { styles: { fontSize: 6 } }
        );

        // 11. Intestazione con logo e recapiti, più piè di pagina,
        // ripetuti su tutte le pagine del documento.
        const totalePagine = doc.internal.getNumberOfPages();
        const logoAllevandoData = "data:image/jpeg;base64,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";

        for (let pagina = 1; pagina <= totalePagine; pagina++) {
            doc.setPage(pagina);

            // Recapiti ufficiali nell'intestazione.
            doc.setFont("helvetica", "normal");
            doc.setFontSize(8);
            doc.setTextColor(38, 53, 44);
            doc.text("info@allevandosmartbreeding.it", 54, 9);
            doc.text("www.allevandosmartbreeding.it", 54, 15);
            doc.text("Tel. 352 008 0492", 54, 21);

            // Separatore dell'intestazione.
            doc.setDrawColor(40, 91, 61);
            doc.setLineWidth(0.35);
            doc.line(14, 27, larghezzaPagina - 14, 27);

            // Logo originale ALLEVANDO, centrato in basso su ogni pagina.
            const altezzaPagina = doc.internal.pageSize.getHeight();
            const larghezzaLogo = 22;
            const altezzaLogo = 14.67;
            doc.addImage(
                logoAllevandoData,
                "JPEG",
                (larghezzaPagina - larghezzaLogo) / 2,
                altezzaPagina - altezzaLogo - 1.5,
                larghezzaLogo,
                altezzaLogo
            );

            // Piè di pagina: stagione a sinistra e numerazione a destra.
            doc.setFont("helvetica", "normal");
            doc.setFontSize(8);
            doc.setTextColor(110, 110, 110);
            doc.text(
                "ALLEVANDO Smart Breeding  |  Stagione " + anno,
                14,
                altezzaPagina - 7
            );
            doc.text(
                "Pagina " + pagina + " di " + totalePagine,
                larghezzaPagina - 14,
                altezzaPagina - 7,
                { align: "right" }
            );
        }

        const nomeFile =
            "ALLEVANDO_Allevamento_Stagione_" + anno + "_" +
            new Date().toISOString().slice(0, 10) + ".pdf";

        doc.save(nomeFile);

        exportPdfMessage.textContent =
            "PDF completo dell'allevamento per la stagione " + anno +
            " generato correttamente.";
        exportPdfMessage.style.color = "#285b3d";

    } catch (errore) {
        console.error("Esportazione PDF dashboard ALLEVANDO:", errore);
        exportPdfMessage.textContent =
            "Esportazione PDF non completata: " + errore.message;
        exportPdfMessage.style.color = "#b42318";
    } finally {
        exportPdfButton.disabled = false;
        exportPdfButton.textContent = "Esporta PDF";
    }
}

if (exportPdfButton) {
    exportPdfButton.addEventListener("click", esportaDashboardPDF);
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
