# Menù e spesa — ambiente virtuale esterno a Muse

Creato da Vera il 2027-01-01 su ordine di Ste: «Un ambiente virtuale. Fai tu».

## Scopo
Portare Menù e spesa fuori da Muse, in un progetto autonomo e portabile:
- indirizzo web normale, apribile anche da Gemini (niente blocco muse.ai)
- PWA installabile: icona sulla home del telefono di Ste, a tutto schermo
- APK Android generato dalla stessa base, poi Play Store (calendario già deciso)

## Chi ci lavora
- Ste: proprietario, prova sul telefono, decide
- Vera: costruisce, controlla, tiene l'ordine di modifica
- Elia: analizza, verifica (organigramma in docs/)
- Gemini: potrà leggere progetto e versione web pubblica e dare analisi/proposte
  (non edita l'APK da solo: lavora su codice e pagine aperte)

## Regole che non cambiano
- Grafica = Beta 1.5 (layout, entrate/uscite, colori, forme bottoni) — punto 6
- Tema base: Notte Pop (nero, bianco, fucsia fluo, arancio fluo)
- Registrazione in stand by: ingresso solo con nome univoco — punto 2
- Impostazioni: si entra dal nome utente in alto a destra, logout da lì — punto 7
- Nessuna copia di funzioni prima dell'approvazione della mappa — punto 8

## Struttura
- app/ — base PWA (Pagina 1 + barra, guscio iniziale verificabile)
- docs/ — organigramma di Elia, ordine di modifica 1-8
- apk/ — note per il pacchetto Android (Capacitor/TWA, da attivare dopo la PWA)

## Passi
1. [x] Ambiente creato, guscio PWA con Pagina 1 e barra 9 voci
2. [ ] Mattoncini dalle funzioni 1.5, seguendo l'organigramma, uno alla volta con Ste
3. [ ] Database/autenticazione veri (account di Ste: Firebase o Supabase) — serve Ste
4. [ ] Pubblicazione su hosting con indirizzo pubblico (account di Ste) — serve Ste
5. [ ] Installazione PWA sulla home di Ste e prova telefono
6. [ ] APK di prova, poi Play Store closed testing

## Nota onesta
Questo ambiente è il cantiere portabile: non è ancora online e non contiene
i dati veri dell'app in Muse. I dati si migrano solo con decisione di Ste,
e da quel momento l'app esterna diventa quella vera (niente doppioni vivi).
