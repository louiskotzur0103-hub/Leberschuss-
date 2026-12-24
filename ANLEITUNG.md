# Die 5 Ls und Michelle – Einrichtung (einmalig)

## 1. Firebase (Live-Stand)
1. console.firebase.google.com öffnen, mit Google-Konto anmelden, **Projekt erstellen** (Analytics aus).
2. **Firestore Database** → Datenbank erstellen → Standort in Europa → Produktionsmodus.
3. Reiter **Regeln**: alles ersetzen durch den Inhalt von `firestore.rules` → **Veröffentlichen**.
4. Projekteinstellungen (Zahnrad) → **Meine Apps** → Web `</>` → App registrieren.
5. Die Werte `apiKey`, `authDomain`, `projectId`, `appId` in `config.js` eintragen.

## 2. GitHub (App online stellen)
1. github.com → **New repository** → Name z. B. `leberschuss` → **Public**.
2. **Add file → Upload files** → alle Dateien aus der ZIP hochladen → **Commit**.
3. **Settings → Pages** → Source: *Deploy from a branch* → `main` / `(root)` → **Save**.
4. Nach ein paar Minuten: `https://DEINNAME.github.io/leberschuss/`

## 3. Aufs Handy
- iPhone (Safari): Teilen → **Zum Home-Bildschirm**
- Android (Chrome): Menü ⋮ → **App installieren**

## Gruppencode
Beim ersten Öffnen gibt jeder denselben Code ein (mind. 10 Zeichen, z. B. `michelle-8341-rot`).
Wer den Code kennt, kann lesen und ändern. Nur an Freunde weitergeben, nicht ins Repository schreiben.
