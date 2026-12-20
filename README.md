## Use Cases

| # | Use Case | Methode | Endpoint |
|---|----------|---------|----------|
| 1 | Kunden anzeigen | GET | `/customers` |

### Kunden anzeigen (GET)

**Was der Use Case tut:** Die Seite «Customers» zeigt alle Kunden aus der Datenbank
als Karten an: Name, Kontaktperson, Adresse (mit PLZ und Ort) und Land. Läuft die
REST-API nicht, erscheint eine Fehlermeldung mit dem Button «Try again».

**Endpoint und Methode:** `GET /api/customers`. Der Angular-Entwicklungsserver leitet
die Anfrage an `GET http://localhost:3000/customers` weiter.

**Im Browser ausprobieren:**

1. Datenbank und REST-API starten (`docker-compose up -d` in `~/w3schools-database`)
   und die App starten (`npm start` in `~/w3schools-store`).
2. http://localhost:4200 öffnen und im Menü auf **Customers** klicken.
3. Die Kunden erscheinen als Karten. Die erste Karte ist «Alfreds Futterkiste» in Berlin.
4. Zum Vergleich http://localhost:3000/customers öffnen: Es zeigt dieselben Kunden als JSON.
5. Fehlerfall: In `~/w3schools-database` `docker-compose stop` ausführen und die Seite
   neu laden. Es erscheint die Fehlermeldung. Nach `docker-compose start` lädt
   «Try again» die Kunden wieder.

**Beteiligte Dateien** (in `src/app/`): `customers/customer.ts` (Modell),
`customers/customer-service.ts` (Service), `customers/customer-list/customer-list.ts`,
`.html` und `.css` (Seite), `app.routes.ts` (Route), `app.html` (Menülink).

**Tests:** `npm test`. `customer-service.spec.ts` prüft mit einer simulierten API den
Aufruf `GET /api/customers` und die zurückgegebenen Kunden. `customer-list.spec.ts`
prüft mit einem simulierten Service, dass der Name eines Kunden auf der Seite erscheint.

**Barrierefreiheit:** Die Seite wurde in Firefox mit «Überprüfung auf Probleme» geprüft (Filter «Alle Probleme», «Textbeschriftung», «Kontrast» und «Tastatur»): keine Befunde. Struktur: Die Seite hat die Bereiche banner, navigation, main und contentinfo, einen h1 «Customers» und pro Kunde einen h2. Textalternativen: Es gibt keine Bilder. Beschriftungen: Es gibt keine Eingabefelder. Tastatur: Die Seite wurde einmal nur mit der Tastatur bedient. Mit Tab sind die Links im Menü erreichbar.