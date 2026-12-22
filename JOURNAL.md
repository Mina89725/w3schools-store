# Journal

<!--
Vorlage für das Journal der Projektarbeit Webtechnologien.
Kopiere sie im Terminal nach JOURNAL.md: cp JOURNAL_VORLAGE.md JOURNAL.md
Ersetze in JOURNAL.md die Platzhalter in <spitzen Klammern> und lösche Überschriften, die Ihr nicht braucht.
Lösche einen Kommentar wie diesen, sobald Du den Abschnitt darunter geschrieben hast.
Allein: «Wie ich Git einsetze» statt «Wie wir Git einsetzen».
-->

## Ziele

<!-- Jede Person schreibt unter ihren Vornamen 1–2 Sätze: Was will ich in der Projektarbeit lernen oder erreichen? -->
### Patricia Thillaiyampalam-Kocher
Ich möchte mein Verständnis für das Zusammenspiel von Frontend, REST-API und Datenbank vertiefen und lernen, eine bestehende Webanwendung selbstständig um neue Funktionen zu erweitern. Zudem möchte ich mehr Sicherheit im Umgang mit Git und GitHub sowie in der gemeinsamen Entwicklung von Code gewinnen 

### Mina Bleve

Mein Hauptziel ist es, nachzuvollziehen, was hinter einer Seite steckt, die Benutzerinnen und Benutzer sehen: welche Dateitypen es gibt, welche Aufgabe jede Datei übernimmt und warum diese Aufgaben voneinander getrennt sind. Ausserdem will ich verstehen, wie all diese Teile zusammenspielen, vom Klick im Menü über Route, Seite und Service bis zur REST-API und zur Datenbank, damit die Navigation für die Nutzenden einfach und verständlich bleibt.



## Konzept

Die bestehende Webanwendung wird um eine Kunden- und eine 
Lieferantenansicht erweitert, wobei Kunden Produkte suchen, 
filtern und sortieren können, während Lieferanten ihre Produkte 
und Kategorien erfassen, bearbeiten und löschen können.
Hierfür werden die Entities products, categories, suppliers 
und customers verwendet.

## Vorgehen

Zuerst setzen wir die GET-Use-Cases zur Anzeige der Kategorien, 
Kunden und Lieferanten um, anschliessend die POST-, PATCH- und 
DELETE-Use-Cases zur Sortimentsverwaltung. Abschliessend 
implementieren wir die Produktsuche, den Kategoriefilter und 
die Preissortierung.

### Wie wir Git einsetzen

Für jeden Use Case erstellen wir einen eigenen Branch mit 
einer eindeutigen Bezeichnung (z. B. feature/get-customers 
oder feature/delete-product). Nach erfolgreicher Umsetzung 
und Prüfung wird ein Pull Request erstellt, welcher von 
einem anderen Gruppenmitglied geprüft und in den Main-Branch 
gemergt wird.

## Einträge

<!-- Nach jeder Arbeitssitzung ein Eintrag unter Deinem Vornamen, der neueste oben. Habt Ihr zusammen gearbeitet, schreibt eine Person den Eintrag und nennt alle Beteiligten. -->

### Patricia Thillaiyampalam-Kocher
#### 21.12.2026
- Gemacht: Die Use Cases «Kunden anzeigen» (GET /customers) und «Lieferanten anzeigen» (GET /suppliers) lokal getestet und die Pull Requests reviewed.
- Gut gelaufen: Beide Ansichten konnten erfolgreich aufgerufen und die Daten aus der REST-API korrekt angezeigt werden.
- Nicht so gut gelaufen: Die VM war zunächst noch mit dem Repository des Dozenten verbunden. Nach der Umstellung auf unseren gemeinsamen Fork konnten beide Branches erfolgreich geladen und getestet werden.

### Patricia Thillaiyampalam-Kocher
#### 05.12.2026
- Gemacht: Lernziel definiert
- Gut gelaufen: -
- Nicht so gut gelaufen: -


### Patricia Thillaiyampalam-Kocher
#### 28.11.2026
- Gemacht: Konzept ausgearbeitet und in Journal übertragen
- Gut gelaufen: Das Konzept ist greifbar und macht Lust auf mehr
- nicht so gut gelaufen: GitHub ist für mich noch neu und wenig intuitiv.








### Mina Bleve 
#### 20.-21.12.2026

**Was ich gemacht habe:** Drei Use Cases bearbeitet (Kunden, Lieferanten, Produkt hinzufügen)

**Use Case 1: «Kunden anzeigen» (GET), abgeschlossen und zur Review gegeben**

- Den Fehlerfall getestet:
- Die Barrierefreiheit der Seite «Customers» in Firefox geprüft:
- Die Änderungen committet und den Branch `get-customers` auf GitHub gepusht.
- Einen Pull Request in den `main` eröffnet und Patricia als Reviewerin angefragt.
- Im `main` ein Gerüst für das README angelegt: die Tabelle mit den Use Cases und je einen Titel pro Use Case. So schreibt jede Person nur in ihren Abschnitten, und es gibt weniger Konflikte.

**Use Case 2: «Lieferanten anzeigen» (GET)**

- Nachdem Patricia den Pull Request der Kunden geprüft und gemergt hatte, habe ich den `main` aktualisiert und den Branch `get-suppliers` erstellt.
- Die Daten mit `GET /suppliers` angeschaut und die Feldnamen für das Modell kontrolliert.
- Modell, Service, Seite «Suppliers», Route und Menülink nach dem Vorbild der Kunden umgesetzt, jeweils mit Test.
- Den Fehlerfall getestet:
- Die Barrierefreiheit in Firefox geprüft und den Abschnitt «Lieferanten anzeigen» im README geschrieben.
- Committet, den Branch gepusht und einen Pull Request eröffnet. Patricia hat ihn geprüft und gemergt.

**Use Case 3: «Produkt hinzufügen» (POST)**

- Nach dem Merge von Patricia den `main` aktualisiert und den Branch `post-products` erstellt.
- Die Anfrage zuerst mit REST Client getestet: `POST /products` mit einem Testprodukt. Mit einem GET kontrolliert, dass es in der Datenbank ist.
- Den Typ `new-product.ts` erstellt und `createProduct()` im bestehenden `product-service` ergänzt. Den Test dazu geschrieben.
- Das Formular `product-form` mit fünf Feldern (Name, Supplier ID, Category ID, Unit, Price) nach dem Vorbild «New shipper» gebaut.
- Route `/products/new` und Menülink «New product» ergänzt.
- Den Fehlerfall getestet:
- Die Barrierefreiheit in Firefox geprüft und den Abschnitt «Lieferanten anzeigen» im README geschrieben.
- Committet, den Branch gepusht und einen Pull Request eröffnet. Anfrage für eine Review an Patricia gesendet.

**Was gut lief:** Mit dem Gerüst im README ist klar, wo jede Person ihren Use Case beschreibt. Ich habe gelernt, wie Git und GitHub zusammenhängen, und wie ich bei einem Pull Request eine Review von Patricia anfordere. Im Umgang mit GitHub bin ich sicherer geworden. Mit dem festen Ablauf (Branch, Test, Seite, README, Pull Request) wurde jeder Use Case schneller.

**Was nicht so gut lief:**

- Beim Push meldete GitHub «Password authentication is not supported». Ich musste einen Personal Access Token erstellen.
- Beim Arbeiten zu zweit müssen mögliche Konflikte berücksichtigt werden. Darum habe ich eine allgemeine Struktur für das README erstellt. Trotzdem gab es einen Konflikt im README, den ich auf GitHub gelöst habe.



### Mina Bleve 
#### 14.–15.12.2026

**Was ich gemacht habe:** Use Case «Kunden anzeigen» (Branch `get-customers`)

- Branch `get-customers` erstellt (`git switch -c get-customers`).
- Datenbank und REST-API mit Docker gestartet und
  http://localhost:3000/customers im Browser angeschaut, um die Feldnamen zu notieren.
- Modell `customer.ts` erstellt.
- Service mit `ng generate` angelegt: zuerst den Test `customer-service.spec.ts`
  geschrieben, dann `customer-service.ts` mit der Methode `getCustomers()`.
- Seite mit `ng generate` angelegt: zuerst den Test `customer-list.spec.ts` (rot), dann
  `customer-list.ts` und `customer-list.html`, danach war der Test grün (16 von 16).
  Die Datei `customer-list.css` bleibt leer, weil die Seite die gemeinsamen Stile
  verwendet.
- Route `/customers` in `app.routes.ts` und Menülink in `app.html` ergänzt.

**Was gut lief:** 
Mit den Dateien der Produkte als Beispiel konnte ich die Dateien für die Kunden erstellen.

**Was nicht so gut lief:** 
Ich führte `npm test` im falschen Ordner (`~`) aus (Fehler `ENOENT package.json`). Die Befehle gehören in `~/w3schools-store`. Beim Start meldete sich «Port 4200 is already in use», weil die App schon in einem anderen Terminal lief.








