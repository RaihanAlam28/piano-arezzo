(function(){
  function uid(){ return "n" + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-3); }

  function defaultData(){
    function t(text){ return { id: uid(), text: text, done: false, children: [] }; }
    function s(title, tasks){ return { id: uid(), text: title, done: false, children: tasks.map(function(x){ return t(x); }) }; }
    function cat(title, color, subs){ return { id: uid(), text: title, color: color, children: subs }; }
    return [
      cat("1. Pacco da Jesi e fotocamera", "var(--c1)", [
        s("Lista per il fratello", [
          "Sony A7 III, obiettivi, tappi",
          "Batterie originali e caricatore",
          "Schede SD, cavo USB, lettore schede",
          "Cinghia, borsa o astuccio, treppiede, flash, microfono",
          "Hard disk o PC con i lavori fatti (portfolio)",
          "Padella, pentolino, tagliere, posate, coltello, mestolo",
          "Asciugamani, lenzuola, federe, coperte, piumone",
          "Piatti, bicchiere, tazza, bollitore o caffettiera",
          "Vestiti invernali, pile, scarpe comode, cuscino",
          "Documenti rimasti a Jesi, caricabatterie, powerbank",
          "Lascia a Jesi: doppioni, cose rotte, non usate"
        ]),
        s("Spedizione e treno", [
          "Prepara pacco: scatola robusta, nastro, etichetta",
          "Pesa e misura in cm",
          "Prenota corriere online (15-25 €) o Poste sportello",
          "Treno per fotocamera e fragili: 1h40, 20-26 € A/R",
          "Fotocamera in treno a mano oppure assicurata"
        ])
      ]),
      cat("2. Casa: stanza e arredo", "var(--c2)", [
        s("Cose da chiedere", [
          "Chiedi al padrone foglio di ospitalità o contratto",
          "Chiedi se le utenze sono comprese per iscritto",
          "Chiedi il consenso scritto per la residenza"
        ]),
        s("Pulizia e umidità", [
          "Apri finestre 10-15 min al giorno",
          "Pulisci mobili: panno 3 pz 1,88 €, panno vivo 1,49 €, panno vetri 2,50 €",
          "Cloruro di calcio 5-10 € in armadio",
          "Aceto per le macchie di muffa, guanti e finestra aperta",
          "Mobili staccati 3-4 cm dal muro"
        ]),
        s("Da comprare (Maury's, Tedi, Action)", [
          "Sedia MY HOME 11,99 € o pieghevole GOLF 11,99 € (Maury's)",
          "Sedia comoda per la schiena: imbottita 5 posizioni 47,90 €",
          "Tappetino fitness 180x60: 7,99 € (Maury's)",
          "Tappeto 2x1: guarda Tedi, Action o Subito",
          "Tappeto 50x80: 5,99 € (Maury's)",
          "Deumidificatore 15 m² 54,90 € solo se l'aria non basta",
          "Pianta: sansevieria o pothos 5-10 €",
          "Budget casa: 25-30 €"
        ])
      ]),
      cat("3. Schiena e salute", "var(--c3)", [
        s("Esercizi ogni giorno (15 min)", [
          "Camminata 30 minuti",
          "Estensioni da prono (McKenzie) 10 volte, mattina e sera",
          "Ponte glutei 2x10",
          "Bird-dog 2x8 per lato",
          "Gatto-cammello 10 movimenti lenti",
          "Alzati ogni 30-40 minuti seduto",
          "No pesi, no piegamenti in avanti col carico"
        ]),
        s("Attività guidata", [
          "Chiama AFA 0575 255874 o UISP 0575 295475",
          "Palestre AFA: Four Fitness, New Gym, Snep-Fit, Istituto Michelangelo",
          "Acqua: AFAA al Palazzetto del Nuoto",
          "Costo: 3,50-4,50 € a seduta o 20-25 € al mese"
        ]),
        s("Medico e pratiche", [
          "Se dolore o formicolio: chiama Savianu 0575 1713428",
          "Esenzione ticket e fisioterapia: ricetta dal Savianu",
          "Visita INPS invalidità 19/02/2027 ore 10:30, via Lorenzetti 2"
        ])
      ]),
      cat("4. Soldi: foto e video", "var(--c4)", [
        s("Regole e prezzi", [
          "Prestazione occasionale fino a 5.000 €/anno con ricevuta",
          "Ritratto o book: 40-60 €",
          "Servizio sportivo: 80-120 €",
          "Video reel per attività: 40-80 €",
          "Montaggio video: 15-25 €/ora"
        ]),
        s("Trovare clienti", [
          "Portfolio: 10 scatti buoni e 2 reel con la A7 III",
          "5 società sportive o attività contattate a settimana",
          "2 contenuti su Instagram a settimana",
          "1 servizio gratis per una società in cambio di tag",
          "Annuncio su Subito Servizi e gruppi Facebook Arezzo"
        ]),
        s("Lavoro part time", [
          "Annunci 20-25 h, max 5 kg: candidature inviate",
          "Aggiorna CV e lettera Indeed"
        ])
      ]),
      cat("5. Uffici e pratiche", "var(--c5)", [
        s("Anagrafe e residenza", [
          "Anagrafe Piazza Fanfani 1: residenza, 0575 377221",
          "PEC a comune.arezzo@postacert.toscana.it (mancata dimora)",
          "Registrati da solo, non nel nucleo di chi ti ospita",
          "Clicca email ANPR 'Conferma email di contatto'"
        ]),
        s("Centro per l'impiego", [
          "DID e patto di servizio entro 27/01/2027 su servizi.lavoro.gov.it",
          "Segnala indirizzo vecchio al CPI 05519985071",
          "Prova fine NASpI da spuntare (facilitatore 05519985156)",
          "Reddito Regionale prot. 0238040: controlla esito"
        ]),
        s("INPS e ISEE", [
          "INPS: risposta prot. 0377644 da leggere",
          "ISEE 2027 a gennaio: DSU",
          "Segnala contatti non tuoi a abusocontatti@inps.it",
          "Casa Futura coop Futura 0575 27240"
        ]),
        s("Tribunale e servizi sociali", [
          "Tribunale UNEP: verbale sfratto e ordinanza (0575 1738867)",
          "Servizi sociali via Garibaldi 15: 0575 377281",
          "Arezzo Casa via Margaritone 6: ERP entro 31/01/2027",
          "Caritas Casa San Vincenzo: dormitorio 0575 22932"
        ]),
        s("Posti e servizi utili", [
          "Biblioteca via dei Pileati 8: 8:30-19:30, sab 8:30-13:30",
          "Medico Savianu Piazza Saione 3: 0575 1713428",
          "Mensa Caritas San Domenico: pranzo 11:45-12:45, cena 18:00-18:45"
        ]),
        s("Documenti per l'assistente sociale", [
          "Verbale sfratto, ordinanza, precetto e relata (UNEP)",
          "ISEE 2026 originale e copia",
          "Referto RM e RX, più il foglio di spiegazione semplice",
          "CU NASpI ed estratto conto INPS",
          "CV e patentino carrello elevatore",
          "Documenti identità, tessera sanitaria, codice fiscale",
          "Lista allergie (acari) e referti",
          "Dichiarazione scritta: ospitalità temporanea, sfratto, serve alloggio, limiti di lavoro 4h e max 5 kg"
        ])
      ]),
      cat("6. Priorità immediata", "var(--c1)", [
        s("Oggi e domani", [
          "Chiama Servizi sociali 0575 377281 per un appuntamento urgente",
          "ADI: solo se salta il Reddito Regionale, i due sono incompatibili",
          "Domani: prenota il corriere per il pacco e la fotocamera",
          "Prepara i documenti per i servizi sociali e per la visita INPS",
          "Prime 5 candidature part time inviate"
        ])
      ])
    ];
  }

  window.PIANO_DEFAULT = defaultData;
})();
