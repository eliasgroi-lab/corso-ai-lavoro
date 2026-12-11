/* ==========================================================================
   js/data.js — Contenuti del corso "Come cercare lavoro con l'IA" (CDMSI)
   Modifica liberamente testi, prompt e annunci campione senza toccare app.js.
   Segnaposto dinamico supportato nei prompt: {{RUOLO}}
   ========================================================================== */

window.COURSE_DATA = {
  meta: {
    courseTitle: "Come cercare lavoro con l'Intelligenza Artificiale",
    institution: "Città dei mestieri della Svizzera italiana",
    subtitle: "Kit interattivo di prompt per l'aula — copia, personalizza e verifica con spirito critico.",
    privacyBanner: "Regola d'oro Privacy: prima di caricare o incollare il tuo CV in un'IA, rimuovi sempre nome, cognome, indirizzo, telefono, email e data di nascita."
  },

  blocks: [
    {
      id: "bilancio",
      stepNumber: 1,
      shortTitle: "Bilancio competenze",
      title: "1. Bilancio delle competenze e piste lavorative",
      objective: "Scoprire punti di forza concreti e ruoli spendibili sul mercato svizzero/ticinese (anche alternativi al tuo ultimo lavoro).",
      tip: "Carica il tuo CV anonimizzato (PDF o testo). Non hai il CV con te? Usa il prompt 'Senza CV' qui sotto.",
      prompts: [
        {
          id: "p1-base",
          badge: "Livello Base",
          badgeType: "base",
          title: "Analisi del CV e 5 ruoli mirati",
          description: "Ideale per chi ha il proprio CV (anonimizzato) sul dispositivo o usa il CV modello del corso.",
          text: `Agisci come un consulente di carriera e recruiter senior esperto del mercato del lavoro svizzero (Ticino). Analizza il mio CV (anonimizzato) e aiutami a fare un bilancio concreto delle mie competenze.

Forniscimi:
1. I miei 3 punti di forza reali che emergono dai fatti del mio percorso (evita aggettivi generici).
2. 5 ruoli lavorativi adatti al mio profilo nel mercato ticinese/svizzero:
   - 3 ruoli in linea diretta con la mia esperienza;
   - 2 piste alternative in cui posso trasferire le mie competenze.
3. Per ciascun ruolo indicami: perché sono spendibile, le 4-5 parole chiave più usate negli annunci locali e l'eventuale requisito che mi manca oggi.

Regola: basati solo su ciò che è scritto, senza inventare competenze che non ho.`
        },
        {
          id: "p1-nocv",
          badge: "Salva-aula (Senza CV)",
          badgeType: "alt",
          title: "Intervista guidata (se non hai il CV con te)",
          description: "Ribalta i ruoli: è l'IA a farti 5 domande brevi, una alla volta, per ricostruire il tuo profilo.",
          text: `Agisci come un consulente di carriera esperto del mercato del lavoro svizzero. Non ho il CV con me: voglio fare un bilancio rapido delle mie competenze.

Non scrivermi subito elenchi lunghi: fammi 5 domande brevi, UNA alla volta, per capire cosa so fare bene e in che contesti ho lavorato. Aspetta ogni mia risposta prima di passare alla domanda successiva.
Dopo la mia quinta risposta, sintetizza i miei 3 punti di forza e suggeriscimi 5 ruoli (3 diretti e 2 alternativi) adatti a me in Ticino.

Inizia subito con la prima domanda.`
        },
        {
          id: "p1-pro",
          badge: "Sfida Pro",
          badgeType: "pro",
          title: "Competenze trasversali nascoste",
          description: "Da incollare nella stessa chat dopo aver ricevuto la prima risposta.",
          text: `Quali competenze trasversali (soft skill) o abilità organizzative emergono tra le righe dalle mie esperienze, anche se non le ho scritte esplicitamente? E quale settore in Svizzera potrebbe valorizzarle di più?`
        }
      ]
    },

    {
      id: "annuncio",
      stepNumber: 2,
      shortTitle: "Analisi annuncio",
      title: "2. Analisi dell'annuncio: traduttore di aziendalese",
      objective: "Capire cosa cerca davvero l'azienda, smascherare il gergo HR e distinguere i requisiti indispensabili dalla 'lista dei desideri'.",
      tip: "Usa un annuncio reale che ti interessa oppure copiane uno dal cassetto 'Annunci d'esempio (Piano B)' in fondo alla pagina.",
      prompts: [
        {
          id: "p2-base",
          badge: "Livello Base",
          badgeType: "base",
          title: "Traduttore di aziendalese",
          description: "Funziona con qualsiasi annuncio di lavoro: traduce sigle, spiega la giornata reale e separa i requisiti bloccanti da quelli flessibili.",
          text: `Agisci come un career coach diretto, concreto e senza peli sulla lingua. Leggi l'annuncio di lavoro qui sotto e fai il "traduttore di aziendalese" per una persona che vuole capire la realtà concreta del lavoro senza filtri.

1. Dizionario pratico: traduci in parole semplici tutti gli acronimi tecnici, i termini in inglese e il gergo aziendale presenti nell'annuncio.
2. La giornata tipo (davanti a un caffè o una birra): spiegami cosa farà davvero e concretamente questa persona dal lunedì al venerdì.
3. Tra le righe (nel bene e nel male): svelami cosa si nasconde dietro le frasi generiche o standard usate nell'annuncio (es. flessibilità, gestione dello stress, supporto a..., orientamento al cliente).
4. Requisiti veri vs "lista dei desideri": dividi i requisiti in quelli davvero indispensabili per essere convocati e quelli su cui l'azienda probabilmente può chiudere un occhio.

Ecco l'annuncio:
[INCOLLA QUI IL TESTO DELL'ANNUNCIO]`
        },
        {
          id: "p2-pro",
          badge: "Sfida Pro",
          badgeType: "pro",
          title: "Occhio da recruiter: il problema dell'azienda",
          description: "Da incollare nella stessa chat per preparare domande ad alto impatto per il colloquio.",
          text: `Sulla base di questo annuncio, qual è secondo te il problema principale o il bisogno urgente che questa azienda vuole risolvere assumendo questa persona?
Suggeriscimi 3 domande intelligenti e concrete da fare al selezionatore a fine colloquio per capire se è davvero il posto giusto per me.`
        }
      ]
    },

    {
      id: "cv",
      stepNumber: 3,
      shortTitle: "Revisione CV",
      title: "3. Screening, allineamento ATS e riscrittura del CV",
      objective: "Verificare l'impatto immediato del tuo CV, confrontarlo con un annuncio reale e trasformare gli elenchi di mansioni in risultati concreti.",
      tip: "In Svizzera gli ATS raramente scartano in automatico per una sola parola mancante: servono soprattutto a ordinare i profili. Non inserire mai competenze che non possiedi davvero.",
      prompts: [
        {
          id: "p3-6sec",
          badge: "Livello Base",
          badgeType: "base",
          title: "Il test dei 6 secondi (primo impatto)",
          description: "Consiglio: per testare anche la leggibilità grafica, carica uno screenshot della prima pagina del CV (anonimizzato).",
          text: `Agisci come un responsabile delle assunzioni che sta cercando un {{RUOLO}}. Fai una prima scansione rapida di 6 secondi della prima pagina del mio CV.

Dimmi con sincerità:
1. Verdetto a caldo: lo metti nella pila "Da approfondire" o "Scartato"?
2. Cosa ti ha colpito subito in positivo nei primi 3 secondi.
3. Il punto esatto in cui la tua attenzione è calata o ti è venuto un dubbio, e perché.
4. 3 modifiche concrete da fare nella parte alta del CV per superare lo screening iniziale.`
        },
        {
          id: "p3-ats",
          badge: "Livello Base",
          badgeType: "base",
          title: "Confronto CV vs Annuncio (logica ATS realistica)",
          description: "Allega o incolla sia il tuo CV anonimizzato sia il testo dell'annuncio scelto nel Blocco 2.",
          text: `Agisci come un recruiter senior che utilizza un sistema ATS nel mercato del lavoro svizzero. Ti fornisco il mio CV (anonimizzato) e un annuncio di lavoro.

Confronta i due testi e dammi:
1. Una stima indicativa di allineamento da 0 a 100 (spiegando in 2 righe il perché).
2. Parole chiave presenti e forti: cosa corrisponde già bene.
3. Parole chiave "nascoste" (sinonimi): competenze che probabilmente ho già nel CV ma scritte con termini diversi rispetto all'annuncio, indicandomi come riformularle.
4. Gap reali: requisiti dell'annuncio davvero assenti nel mio CV.

Regola importante: non suggerirmi mai di inventare competenze o esperienze che non risultano nel mio CV.

Ecco l'annuncio:
[INCOLLA QUI IL TESTO DELL'ANNUNCIO]`
        },
        {
          id: "p3-risultati",
          badge: "Livello Base",
          badgeType: "base",
          title: "Riscrittura: da mansioni a risultati concreti",
          description: "Trasforma la 'lista della spesa' delle mansioni in risultati sobrii e credibili per il mercato svizzero.",
          text: `Agisci come un career coach esperto del mercato del lavoro svizzero. Riscrivi i punti elenco delle mie esperienze lavorative trasformandoli da semplici "elenchi di mansioni" a risultati concreti e problemi risolti.

Per ogni punto usa la formula: [Azione concreta] + [Contesto/Strumento] + [Beneficio o risultato misurabile per l'azienda].

Regole tassative:
- Usa un tono professionale, sobrio e concreto (niente frasi pubblicitarie o arroganti).
- Non inventare mai numeri o risultati che non sono nel mio CV: dove manca un dato, metti tra parentesi quadre [es. inserisci % o numero di clienti/progetti] così posso completarlo io.
- Adatta il linguaggio al ruolo di {{RUOLO}}.`
        },
        {
          id: "p3-bufala",
          badge: "Smonta-bufale (Solo test)",
          badgeType: "warning",
          title: "Esperimento social: perché filtrare i prompt virali",
          description: "Esercizio guidato in aula: prova questo prompt virale da TikTok e valuta col senso critico se un'azienda ticinese ti chiamerebbe davvero.",
          text: `Riscrivi il mio CV applicando il principio dell'avversione alla perdita. Fai capire all'azienda cosa rischia di perdere scegliendo di non assumermi.`
        }
      ]
    },

    {
      id: "colloquio",
      stepNumber: 4,
      shortTitle: "Simulazione colloquio",
      title: "4. Simulazione di colloquio botta e risposta",
      objective: "Allenarti a rispondere in modo concreto alle domande del selezionatore e ricevere un feedback strutturato prima del colloquio reale.",
      tip: "Se vuoi un allenamento ancora più realistico a casa, prova questo stesso esercizio parlando a voce con la modalità vocale (Live) sullo smartphone.",
      prompts: [
        {
          id: "p4-base",
          badge: "Livello Base",
          badgeType: "base",
          title: "Simulazione completa (6 domande + pagella)",
          description: "Incolla l'annuncio e il tuo CV (anonimizzato): l'IA conduce il colloquio una domanda alla volta.",
          text: `Agisci come il Responsabile HR di un'azienda svizzera per questo annuncio:
[INCOLLA QUI L'ANNUNCIO]

Io sono il candidato e questo è il mio CV (anonimizzato):
[INCOLLA QUI IL CV REVISIONATO]

Voglio fare una simulazione realistica di colloquio. Regole fondamentali:
1. Fammi UNA sola domanda alla volta.
2. ASPETTA la mia risposta prima di farmi la domanda successiva. Non generare mai la conversazione al posto mio.
3. Fai in totale 6 domande (di presentazione, tecniche, comportamentali basate su esempi reali e sulla motivazione).
4. Alla fine, dopo la sesta risposta, dammi un FEEDBACK dettagliato: cosa ho fatto bene, cosa migliorare (valutando anche la concretezza dei miei esempi), come riscrivere la mia risposta più debole e un voto da 1 a 10 sulla mia adeguatezza per il ruolo.

Inizia subito presentandoti brevemente e facendomi la prima domanda.`
        },
        {
          id: "p4-pro",
          badge: "Sfida Pro",
          badgeType: "pro",
          title: "Allenamento sulle domande scomode",
          description: "Da usare dopo la simulazione (o da sola) per preparare una risposta serena su buchi nel CV, cambio settore o requisiti mancanti.",
          text: `Guardando il mio CV rispetto a questo annuncio, quali sono le 2 domande più scomode o critiche che un selezionatore svizzero potrebbe farmi (es. su un gap lavorativo, un cambio di settore o un requisito che mi manca)?
Fammene una alla volta, ascolta la mia risposta e aiutami a renderla più sicura, onesta e costruttiva.`
        }
      ]
    }
  ],

  sampleAds: [
    {
      id: "ad-pm",
      title: "Assistente di Progetto / Project Support (Industria, Sopraceneri)",
      tag: "Ottimo per il Blocco 2 (molto aziendalese)",
      text: `ASSISTENTE DI PROGETTO (80-100%) — Bellinzonese

Per azienda attiva nel settore impiantistico e automazione industriale cerchiamo una figura dinamica di Supporto al Project Manager per progetti in Svizzera e all'estero.

Mansioni principali:
- Supporto operativo al Project Manager nella pianificazione delle milestone e nel tracking di tempi e budget.
- Gestione dei deliverable di progetto e aggiornamento della reportistica su ERP aziendale ed Excel.
- Coordinamento con gli stakeholder interni (ufficio tecnico, produzione, acquisti) e contatto con i fornitori.
- Organizzazione documentale per i collaudi FAT (Factory Acceptance Test) e SAT (Site Acceptance Test).
- Gestione delle richieste con forte orientamento al cliente e flessibilità nelle fasi di picco.

Requisiti:
- Formazione commerciale (AFC) o tecnica (SSS/SUP) o esperienza equivalente.
- Ottima padronanza del pacchetto MS Office (in particolare Excel).
- Italiano madrelingua, buona conoscenza del tedesco e dell'inglese (B1/B2).
- Resistenza allo stress, approccio proattivo e capacità di lavorare in team.`
    },
    {
      id: "ad-admin",
      title: "Impiegato/a di commercio — Amministrazione e Back Office (Luganese)",
      tag: "Amministrativo / PMI Ticino",
      text: `IMPIEGATO/A DI COMMERCIO — BACK OFFICE & AMMINISTRAZIONE (80-100%)

Per PMI consolidata nel settore servizi cerchiamo una persona precisa e autonoma per rafforzare il team amministrativo.

Mansioni principali:
- Gestione completa della corrispondenza, centralino e accoglienza clienti.
- Fatturazione attiva e passiva, controllo incassi e gestione dei richiami (solleciti) tramite gestionale Abacus.
- Supporto alla contabilità generale e preparazione dei documenti per la chiusura trimestrale.
- Inserimento ordini, gestione archivio digitale e supporto organizzativo alla direzione.

Requisiti:
- Attestato Federale di Capacità (AFC) di Impiegato di commercio o titolo equivalente.
- Almeno 2-3 anni di esperienza in ambito amministrativo in Svizzera.
- Conoscenza di Abacus o di un software gestionale analogo; ottimo utilizzo di MS Office.
- Italiano impeccabile; francese o tedesco costituiscono titolo preferenziale.
- Precisione, discrezione e spiccato orientamento al servizio.`
    },
    {
      id: "ad-vendita",
      title: "Consulente di vendita e gestione punto vendita (Locarnese)",
      tag: "Vendita / Relazione clienti",
      text: `CONSULENTE DI VENDITA E GESTIONE REPARTO (60-80%)

Per punto vendita specializzato nel settore arredamento e articoli per la casa cerchiamo una persona solare e orientata agli obiettivi.

Mansioni principali:
- Accoglienza, consulenza personalizzata alla clientela e finalizzazione delle vendite.
- Gestione cassa, resi, ordini speciali e servizio post-vendita.
- Allestimento vetrine secondo le linee guida di visual merchandising e cura dell'ordine in negozio.
- Controllo stock, inventario e ricezione merce in collaborazione con il magazzino.

Requisiti:
- Formazione di base (AFC Impiegato del commercio al dettaglio) o comprovata esperienza nella vendita assistita.
- Spiccate doti relazionali, empatia e orientamento al raggiungimento dei KPI di vendita.
- Disponibilità a lavorare su turni e il sabato.
- Buona conoscenza dell'italiano e del tedesco (livello colloquiale per clientela svizzero-tedesca).`
    }
  ]
};