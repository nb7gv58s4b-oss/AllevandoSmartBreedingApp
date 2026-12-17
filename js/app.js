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

        const anelloMaschio = scomponiNumeroAnello(coppia.maschio_anello);
        const anelloFemmina = scomponiNumeroAnello(coppia.femmina_anello);

        creaCella(riga, coppia.codice || "Coppia", "table-code");
        creaCella(riga, anelloMaschio.rna || coppia.maschio_anello || "—");
        creaCella(riga, anelloMaschio.anno || "—");
        creaCella(riga, anelloMaschio.numero || "—");
        creaCella(riga, coppia.maschio_mutazione);
        creaCella(riga, anelloFemmina.rna || coppia.femmina_anello || "—");
        creaCella(riga, anelloFemmina.anno || "—");
        creaCella(riga, anelloFemmina.numero || "—");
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

    if (exportPdfButton) {
        exportPdfButton.disabled = false;
    }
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
        y = 18;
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
        margin: { left: 14, right: 14 },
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
        doc.setFontSize(20);
        doc.setTextColor(40, 91, 61);
        doc.text("ALLEVANDO Smart Breeding", 14, 17);

        doc.setFontSize(14);
        doc.setTextColor(38, 53, 44);
        doc.text("Registro completo della stagione riproduttiva " + anno, 14, 26);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.setTextColor(95, 105, 98);
        doc.text(
            "Esportato il " + new Date().toLocaleDateString("it-IT") +
            "  |  Documento riferito a tutte le coppie dell'allevamento",
            14,
            32
        );

        let y = 42;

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
            y = 17;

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
                    y = 17;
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

        // 11. Piè di pagina e numerazione su tutte le pagine.
        const totalePagine = doc.internal.getNumberOfPages();

        for (let pagina = 1; pagina <= totalePagine; pagina++) {
            doc.setPage(pagina);
            doc.setFont("helvetica", "normal");
            doc.setFontSize(8);
            doc.setTextColor(110, 110, 110);
            doc.text(
                "ALLEVANDO Smart Breeding  |  Stagione " + anno,
                14,
                doc.internal.pageSize.getHeight() - 7
            );
            doc.text(
                "Pagina " + pagina + " di " + totalePagine,
                larghezzaPagina - 14,
                doc.internal.pageSize.getHeight() - 7,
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
