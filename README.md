# Saisonplan Yannick Schaarmann · BB Sports Management

Wochenkalender 01.09.2026 – 31.08.2027 für Yannick Schaarmann (Torhüter, Starbulls Rosenheim: U17 #29, U20 DNL #29, DEL2 #32) mit Spielen, Goalie-Statistik, wöchentlichen Eistrainings, Trainingsphasen, Tagesfokus, Trainingsprogramm, Belastung (RPE × Minuten) und Wochennotizen. Läuft als statische Seite auf GitHub Pages, ohne Claude. Gleiche Technik wie die Kalender von Leo Woborsky, Lucas Fritz und Niklas Brückler; alle teilen sich ein Supabase-Projekt, getrennt über die `planId`.

## 1. Online stellen (GitHub Pages)

Repository → **Settings → Pages** → Source „Deploy from a branch“, Branch `main`, Ordner `/ (root)` → Save. Nach 1–2 Minuten: `https://seppo-glitch.github.io/yannick-saisonplan/`.

Das Repository ist öffentlich. Spielplan und Name sind damit öffentlich einsehbar; die Seite ist für Suchmaschinen gesperrt. Yannicks Einträge liegen nie im Repository, sondern in Supabase.

## 2. Speichern und Bearbeitungs-Code

Plan-ID `yannick-schaarmann-2026-27` im Supabase-Projekt „Leo Kalender“. Jeder mit dem Link sieht den Plan, bearbeiten kann nur, wer den **Bearbeitungs-Code** kennt (gesetzt, steht bewusst nicht hier).

**Code ändern** (Supabase → SQL Editor, mind. 10 Zeichen):

```sql
update public.plans
set edit_code_hash = extensions.crypt('NEUER-CODE', extensions.gen_salt('bf'))
where plan_id = 'yannick-schaarmann-2026-27';
```

⚠️ Yannick ist minderjährig und alles Eingetragene ist für jeden mit dem Link sichtbar: **keine Trainingshallen, Adressen, Verletzungs-, Gesundheits- oder Schuldetails** eintragen. Spiele unterscheiden nur Heim und Auswärts, ohne Spielort.

## 3. Spiele anlegen und bearbeiten

**Planung anpassen → Spiele bearbeiten** (nur mit Code):

- **Neues Spiel:** „+ Spiel“ → Datum, Uhrzeit, Heim/Auswärts, Team (U17 / U20 / DEL2), Gegner. Gegner nicht in der Liste: „Anderer Gegner …“ wählen und Namen eintragen (z. B. Testspiele).
- **Bestehendes Spiel ändern:** Felder direkt überschreiben (Verlegung, neue Anspielzeit). **Löschen:** ×.
- Manuelle Änderungen gewinnen immer; nichts wird von außen überschrieben. „Spielplan zurücksetzen“ stellt den Stand aus `plan.js` wieder her (eigene Änderungen gehen dann verloren).

Welche Spiele drin sind:
- **U17 (fix):** alle Spiele der Meisterrunde. Playoffs nach Bekanntgabe ergänzen.
- **U20 und DEL2 (Backup):** nur Spiele, in denen Yannick im Spielbericht stand. Neue Nominierungen bitte selbst eintragen.

## 4. Goalie-Statistik (von Hand)

Nach jedem Spiel in der Spielkarte am Spieltag eintragen: Einsatz (Start / Eingewechselt / Backup), Ergebnis aus Rosenheimer Sicht, Entscheidung, Schüsse, Gegentore, Eiszeit. Saves = Schüsse − Gegentore, wenn leer. Quelle: Spielbericht auf deb-online.live (Spiel anklicken → Torhüter-Tabelle und „Torhüter on/off“) bzw. del-2.org.

Hinweis: In mehreren U17-Spielen erfasst der Spielbericht keine Schüsse. Dort bleibt „Schüsse“ leer; die Fangquote in der Saisonbilanz rechnet nur mit Spielen, in denen Schüsse erfasst sind.

**Warum kein automatischer Import:** deb-online.live zeigt die Daten über hockeydata-Widgets mit einem API-Schlüssel des DEB. Diesen Schlüssel für eigene Abfragen zu nutzen, ist nicht freigegeben. Für einen automatischen Import bräuchte BB Sports einen eigenen hockeydata-Zugang (Anfrage bei hockeydata bzw. beim DEB); dann lässt sich eine Supabase-Funktion wie bei Lucas und Niklas ergänzen.

Startbestand (eingetragen am 30.11.2026 aus den offiziellen Spielberichten): U17 6 Starts (5-1), 11 Gegentore, 1 Shutout; 3× Backup U17, 4× Backup U20, 3× Backup DEL2.

## 5. Eistrainings und Phasen

Wie bei Niklas: **Planung anpassen → Eistrainings** (Wochentag, Zeit, Zeitraum, Bezeichnung; einzelne Termine „fällt aus“). Standardphasen: Saison 01.09.2026–15.04.2027, Urlaub 16.–30.04., Sommertraining Mai–Juli, Eis-Vorbereitung August.

## 6. Pflege

- **Spielerangaben, Standardphasen, Gegnerliste, Spielplan-Links:** `plan.js`.
- **Vereinslogos:** als `logos/KÜRZEL.png` hochladen (Kürzel aus `plan.js → teams`). Fehlt eine Datei, erscheint das Kürzel.

## 7. Handy und PDF

Seite in Safari/Chrome öffnen → „Zum Home-Bildschirm“. „Drucken / PDF“ druckt die aktuelle Woche auf A4 quer.
