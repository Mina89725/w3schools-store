## Anwendung starten


Voraussetzung: die Feusi-VM mit Ubuntu, Docker und VS Code. Die ausführliche Anleitung steht weiter unten im Abschnitt «Get it running». Kurzfassung für eine frische VM:


### 1. Node.js installieren


```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.41.0/install.sh | bash
```


Terminal schliessen und neu öffnen, dann:


```bash
nvm install 24
node -v
```


`node -v` zeigt eine Version, die mit `v24` beginnt.


### 2. Datenbank und REST-API starten


```bash
cd ~
git clone https://github.com/Mina89725/w3schools-store.git
cd ~/w3schools-database
docker-compose up -d
```


Der erste Start dauert einige Minuten. Prüfen: http://localhost:3000/products zeigt die Produkte als JSON.


### 3. Store starten


In einem neuen Terminal:


```bash
cd ~
git clone https://github.com/Mina89725/w3schools-store.git
cd ~/w3schools-store
npm install
npm start
```


`npm start` läuft weiter, die Anwendung ist unter http://localhost:4200 erreichbar.


### 4. Tests ausführen


```bash
cd ~/w3schools-store
npm test
```


### Anhalten und neu starten


| Was | Befehl |
|-----|--------|
| Datenbank und REST-API anhalten | `docker-compose stop` in `~/w3schools-database` |
| Datenbank und REST-API wieder starten | `docker-compose start` in `~/w3schools-database` |
| Store anhalten | `Ctrl+C` im Terminal, in dem `npm start` läuft |


`docker-compose` gehört nur in den Ordner `~/w3schools-database`, `npm` und `git` nur in `~/w3schools-store`.


## Navigation


Das Menü steht in `src/app/app.html`, die Routen stehen in `src/app/app.routes.ts`. Ein Klick auf einen Menülink öffnet die Route und damit die passende Seite. Die Route `/` leitet auf `/products` weiter.


| Menülink | Route | Seite |
|----------|-------|-------|
| Products | `/products` | Liste der Produkte mit dem Button «Change» und dem Button «Delete» auf jeder Karte |
| New product | `/products/new` | Formular für ein neues Produkt |
| (Button «Change» auf einer Karte) | `/products/<Nummer>/edit` | Formular zum Ändern eines Produkts |
| Customers | `/customers` | Liste der Kunden |
| Suppliers | `/suppliers` | Liste der Lieferanten |
| New shipper | `/shippers/new` | Formular für einen neuen Shipper |


Der aktive Menülink ist hervorgehoben (`routerLinkActive`) und trägt `aria-current="page"`. Der Link «Products» hat `exact: true`, damit er nur auf `/products` hervorgehoben wird und nicht auch auf `/products/new` oder `/products/<Nummer>/edit`.


## Use Cases


| # | Use Case | Methode | Endpoint |
|---|----------|---------|----------|
| 1 | Kunden anzeigen | GET | `/customers` |
| 2 | Lieferanten anzeigen | GET | `/suppliers` |
| 3 | Kategorien anzeigen | GET | `/categories` |
| 4 | Produkt hinzufügen | POST | `/products` |
| 5 | Kategorie hinzufügen | POST | `/categories` |
| 6 | Produkt bearbeiten | PATCH | `/products/<ID>` |
| 7 | Kategorie bearbeiten | PATCH | `/categories/<ID>` |
| 8 | Produkt löschen | DELETE | `/products/<ID>` |
| 9 | Kategorie löschen | DELETE | `/categories/<ID>` |
| 10 | Produktsuche | | |
| 11 | Kategoriefilter | | |
| 12 | Preissortierung | | |



### Kunden anzeigen (GET)


**Funktion:** «Customers» zeigt Kunden als Karten mit Name, Kontaktperson, Adresse, PLZ, Ort und Land. 


**Endpoint:** `GET /api/customers` → `GET http://localhost:3000/customers`.


**Im Browser testen:** `http://localhost:4200/customers` öffnen oder im Menü «Customers» wählen. Die Kunden erscheinen als Karten. Wenn die Daten nicht geladen werden können, erscheint eine Fehlermeldung mit «Try again». Sobald die Verbindung wieder funktioniert, lädt «Try again» die Liste erneut.


**Dateien:** `customers/customer.ts` (Modell), `customers/customer-service.ts` (GET), `customers/customer-list/` (Komponente, HTML, CSS), `app.routes.ts` (Route), `app.html` (Menü).


**Tests:** `npm test`: `customer-service.spec.ts` prüft GET und Antwortdaten; `customer-list.spec.ts` die Anzeige eines Kundennamens mit simuliertem Service.


**Barrierefreiheit:** Firefox-Prüfung (Probleme, Beschriftung, Kontrast, Tastatur) ohne Befund. Semantische Bereiche, `h1` und Kartenüberschriften (`h2`); keine Bilder oder Eingabefelder. Menülinks mit Tab erreichbar.



### Lieferanten anzeigen (GET)


**Funktion:** «Suppliers» zeigt Lieferantenkarten mit Name, Kontaktperson, Adresse, PLZ, Ort, Land und Telefonnummer.


**Endpoint:** `GET /api/suppliers` → `GET http://localhost:3000/suppliers`.


**Im Browser testen:** `http://localhost:4200/suppliers` öffnen oder im Menü «Suppliers» wählen. Die Lieferanten erscheinen als Karten. Bei einem Ladefehler erscheint eine Fehlermeldung mit «Try again»; damit kann die Liste erneut geladen werden.


**Dateien:** `suppliers/supplier.ts` (Modell), `suppliers/supplier-service.ts` (GET), `suppliers/supplier-list/` (Komponente, HTML, CSS), `app.routes.ts`, `app.html`.


**Tests:** `npm test`: `supplier-service.spec.ts` prüft GET und Antwortdaten; `supplier-list.spec.ts` die Anzeige eines Lieferantennamens mit simuliertem Service.


**Barrierefreiheit:** Firefox-Prüfung (Probleme, Beschriftung, Kontrast, Tastatur) ohne Befund. Semantische Bereiche, `h1` und `h2` pro Lieferant; keine Bilder oder Eingabefelder. Menülinks mit Tab erreichbar.


### Kategorien anzeigen (GET)

**Funktion** Die Seite «Categories» zeigt alle Kategorien
aus der Datenbank mit Namen und Beschreibung als Karten an.

**Endpoint und Methode:** `GET /api/categories`. Der Angular-Entwicklungsserver
leitet die Anfrage an `GET http://localhost:3000/categories` weiter.

**Im Browser ausprobieren:**

1. Datenbank, REST-API und Angular starten.
2. http://localhost:4200 öffnen.
3. Im Menü auf «Categories» klicken.
4. Die acht Kategorien werden mit Namen und Beschreibung angezeigt.

**Beteiligte Dateien** (in `src/app/`):

- `categories/category.ts` – Datenmodell
- `categories/category-service.ts` – Kommunikation mit der REST-API
- `categories/category-list/category-list.ts` – Angular-Komponente
- `categories/category-list/category-list.html` – Darstellung der Kategorien
- `categories/category-list/category-list.css` – Seitenspezifische Gestaltung
- `categories/category-service.spec.ts` – Service-Test
- `categories/category-list/category-list.spec.ts` – Komponententest
- `app.routes.ts` – Route zur Kategorienansicht
- `app.html` – Menülink «Categories»

**Tests:** `npm test` wurde erfolgreich ausgeführt (41 Tests).
Der CategoryService-Test prüft die GET-Anfrage und die zurückgegebenen Daten.

**Barrierefreiheit:** Die Seite wurde in Firefox geprüft.
Die Navigation ist mit der Tastatur bedienbar.
Bei der Überprüfung wurden keine Probleme festgestellt.

### Produkt hinzufügen (POST)


**Funktion:** «New product» enthält Name, Supplier ID, Category ID, Unit und Price. «Save product» speichert den Datensatz, zeigt «The product was saved as no. …» und leert das Formular. Pflichtfelder und Grenzen werden vor dem Senden geprüft, ungültige Eingaben werden nicht gesendet. 


**Endpoint:** `POST /api/products` → `POST http://localhost:3000/products`. Gesendet werden `ProductName`, `SupplierID`, `CategoryID`, `Unit`, `Price`; die Datenbank liefert die neue `insertId`.


**Im Browser testen:** `http://localhost:4200/products/new` öffnen oder im Menü «New product» wählen. Die fünf Felder ausfüllen und «Save product» anklicken. Bei Erfolg erscheint «The product was saved as no. …». Lehnt die Datenbank die Werte ab oder ist die API nicht erreichbar, erscheint «The product could not be saved» und die Eingaben bleiben erhalten.


**Dateien:** `api.ts` (`refusalReason`, `understandableReason`), `products/new-product.ts`, `products/product-service.ts` (`createProduct`), `products/product-form/` (TS, HTML), `app.routes.ts`, `app.html`.


**Tests:** `npm test`: `product-service.spec.ts` prüft POST, Nutzdaten und `insertId`; `product-form.spec.ts` Validierung, Erfolg und Formularreset sowie verständliche Ablehnung und API-Ausfall ohne technischen Text.


**Barrierefreiheit:** Firefox-Prüfung ohne Befund; Keine Bilder. Menülinks per Tab erreichbar; Formulareingaben und Speichern sind über die Tastatur bedienbar.


### Kategorie hinzufügen (POST)


**Was der Use Case tut:** Über die Seite «New category» können neue
Kategorien mit Namen und Beschreibung erfasst werden. Nach erfolgreichem
Speichern erscheint eine Erfolgsmeldung.

**Endpoint und Methode:** `POST /api/categories`. Der Angular-Entwicklungsserver
leitet die Anfrage an `POST http://localhost:3000/categories` weiter.

**Im Browser ausprobieren:**

1. Datenbank, REST-API und Angular starten.
2. Im Menü auf «New category» klicken.
3. Kategorienamen und Beschreibung eingeben.
4. Auf «Save category» klicken.
5. Unter «Categories» prüfen, ob die neue Kategorie angezeigt wird.

**Beteiligte Dateien** (in `src/app/`):

- `categories/new-category.ts`
- `categories/category-service.ts`
- `categories/category-form/category-form.ts`
- `categories/category-form/category-form.html`
- `categories/category-form/category-form.css`
- `categories/category-form/category-form.spec.ts`
- `categories/category-service.spec.ts`
- `app.routes.ts`
- `app.html`

**Tests:** Die automatisierten Tests wurden erfolgreich ausgeführt.
Der Service-Test prüft die POST-Methode, den Endpoint, die übermittelten
Daten und die zurückgegebene ID.

**Barrierefreiheit:** Die Eingabefelder sind beschriftet und das Formular
ist vollständig mit der Tastatur bedienbar. Der Speicherbutton ist bei
fehlendem Kategorienamen deaktiviert.

### Produkt bearbeiten (PATCH)


**Funktion:** «Change» auf einer Produktkarte öffnet `/products/<ID>/edit` mit den aktuellen fünf Feldern. «Save changes» speichert und zeigt «The product was saved.», die Werte bleiben stehen. 


**Endpoints:** `GET /api/products/<ID>` lädt den Datensatz (`rows[0]`); `PATCH /api/products/<ID>` sendet die fünf Felder. `affectedRows` zeigt, ob ein Datensatz gefunden wurde (1 oder 0). Der Proxy leitet an Port 3000 weiter.


**Im Browser testen:** `http://localhost:4200/products` öffnen und bei einem Produkt «Change» wählen. Das Formular zeigt die aktuellen Werte; nach einer Änderung und «Save changes» erscheint «The product was saved.». Ungültige Eingaben werden an den Feldern angezeigt. Bei einer unbekannten Produktnummer erscheint «The product could not be found.». Bei einer abgelehnten Änderung erscheint «The product could not be saved».


**Dateien:** `api.ts`, `products/product-service.ts` (`getProduct`, `updateProduct`), `products/product-edit/` (TS, HTML), `products/product-list/` (Change-Navigation), `app.routes.ts` (`/products/:id/edit`), `app.html` (`exact: true` für Products).


**Tests:** `npm test`: `product-service.spec.ts` prüft GET/PATCH, Nutzdaten und fehlende IDs; `product-edit.spec.ts` Laden, Ändern, Validierung und Fehlerfälle; `product-list.spec.ts` den Link zur richtigen Änderungsseite.


**Barrierefreiheit:** Firefox-Prüfung ohne Befund. Menü, Felder und Speichern mit Tab erreichbar.


### Kategorie bearbeiten (PATCH)



### Produkt löschen (DELETE)


**Funktion:** «Delete» steht neben «Change» auf jeder Produktkarte. Nach erfolgreichem Löschen wird die Liste neu geladen, die Karte entfernt und «The product «<Name>» was deleted.» angezeigt; 


**Endpoint:** `DELETE /api/products/<ID>` → `DELETE http://localhost:3000/products/<ID>`; kein Request-Body, `affectedRows` meldet 1 oder 0.


**Im Browser testen:** `http://localhost:4200/products` öffnen und bei einem eigenen Testprodukt «Delete» wählen. Bei Erfolg verschwindet die Karte und «The product «<Name>» was deleted.» erscheint. Verweigert die Datenbank das Löschen, erscheint «The product could not be deleted». 


**Dateien:** `products/product-service.ts` (`deleteProduct`), `products/product-list/` (TS, HTML, CSS: Buttons, Meldungen und Liste).


**Tests:** `npm test`: `product-service.spec.ts` prüft DELETE ohne Body und `affectedRows`; `product-list.spec.ts` ID, Erfolgsmeldung, Neuladen, verständliche Ablehnung und API-Ausfall bei unveränderter Karte.


**Barrierefreiheit:** Firefox-Prüfung ohne Befund. Keine Bilder. Menü und beide Buttons sind mit Tab erreichbar.


### Kategorie löschen (DELETE)


### Produktsuche


### Kategoriefilter


### Preissortierung



# w3schools-store


A small web shop built with Angular). It shows the products of the
w3schools database) and gets them from
that repository's REST API.


The store is a complete, working starting point. Run it, read the code, then fork it and add
your own features by following the product example.


## Get it running


You need the Feusi VM (Ubuntu 22.04 with Docker and VS Code). Run every command in a terminal.


### 1. Install Node.js


Angular runs on Node.js. Install it with nvm, the Node Version Manager:


```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.41.0/install.sh | bash
```


Close the terminal and open a new one, so that the `nvm` command is found. Then install
Node.js 24, the version this project uses (it is also written in `.nvmrc`):


```bash
nvm install 24
node -v
```


`node -v` prints a version starting with `v24`.


### 2. Start the database and the REST API


```bash
cd ~
git clone https://github.com/leandrolerena/w3schools-database.git
cd ~/w3schools-database
docker-compose up -d
```


The first start takes a few minutes. Open <http://localhost:3000/products> in the browser: you
should see the products as JSON.


### 3. Start the store


In a new terminal:


```bash
cd ~
git clone https://github.com/leandrolerena/w3schools-store.git
cd ~/w3schools-store
npm install
npm start
```


Leave `npm start` running and open <http://localhost:4200>. When you change a file, the page
reloads by itself.


To open the code, run `code ~/w3schools-store`.


## Commands


| Command | What it does |
| --------------- | -------------------------------------------- |
| `npm start` | Runs the store on <http://localhost:4200> |
| `npm test` | Runs all tests once (`*.spec.ts`) |
| `npm run build` | Builds the store for production into `dist/` |


## Why the store calls `/api`


The browser only lets a page read responses from its own origin (`http://localhost:4200`)
unless the other server allows it with CORS headers. The REST API on port 3000 sends no CORS
headers, so a direct call to `http://localhost:3000/products` is blocked.


The store therefore calls `/api/products` on its own origin. The Angular dev server forwards
every request that starts with `/api` to `http://localhost:3000` and removes the `/api` prefix.
This is configured in `src/proxy.conf.json` and only works while `npm start` is running.


## The files you work with


Read these ten files in this order. All paths are in `src/app/`.


1. `app.html` is the frame of every page: header with navigation, the page, footer.
2. `app.routes.ts` says which URL shows which page.
3. `products/product-list/product-list.ts` is the product page. It asks the service for the
   products.
4. `products/product-list/product-list.html` shows the products, or a loading, empty or error
   message.
5. `products/product-list/product-list.css` styles the text on a product card (number, name,
   unit, price).
6. `products/product-service.ts` loads the products from the REST API.
7. `api.ts` holds what every service needs to know about the REST API: `API_BASE_URL`, the path
   every call starts with (`/api`), the shapes of its answers to saving (`CreateResult`,
   `ChangeResult`), and `refusalReason`, which finds the database's message in a refused request.
8. `products/product.ts` describes a product with the field names the API returns. The database
   allows empty values in every field except the ID; this project treats them as always filled.
9. `products/product-service.spec.ts` tests the service.
10. `products/product-list/product-list.spec.ts` tests the product page.


A request travels like this: the URL `/products` shows the product page, which asks the
service, which sends `GET /api/products`, which the dev server forwards to the REST API.


### The write example


The page **New shipper** (`/shippers/new`) saves a new row. Its route and link are in
`app.routes.ts` and `app.html`. After the ten files above, read these six:


1. `shippers/shipper-form/shipper-form.ts` is the form page: the fields and their rules, what
   happens when you save, and how it tells a refused shipper from an API that does not answer.
2. `shippers/shipper-form/shipper-form.html` shows the form with labels and error texts, and
   after saving the success message or one of the two error messages.
3. `shippers/shipper-service.ts` sends the new shipper with `POST /api/shippers` and returns
   the ID the database gave it, read from a `CreateResult`.
4. `shippers/new-shipper.ts` describes what a new shipper needs. It has no ID, because the
   database picks it.
5. `shippers/shipper-service.spec.ts` tests the service.
6. `shippers/shipper-form/shipper-form.spec.ts` tests the form page.


All other files start the app or hold settings and shared styles, and you do not need to open
them to follow the pattern.


Every page can use the shared styles from `src/styles.css` without changing that file: the
classes `page-header`, `lead`, `card-grid`, `card`, `message`, `message-error` and
`message-success`, the form classes `form`, `form-field` and `field-error`, and colour variables
such as `var(--color-muted)` and `var(--color-accent)`. `product-list.html` and
`shipper-form.html` show how to use them; a page's own `.css` file only adds what is special
about that page.


### Adding a use case


To show another table, for example `categories`, copy the product example step by step:


1. **Model:** create `categories/category.ts` like `product.ts`, with the field names that
   <http://localhost:3000/categories> returns. Like `product.ts`, treat the fields as always
   filled, even though the database allows empty values.
2. **Service:** run `npm run ng -- generate service categories/category-service`. Write the test
   in `category-service.spec.ts` like `product-service.spec.ts` first, then the method in
   `category-service.ts` like `product-service.ts`.
3. **Page:** run `npm run ng -- generate component categories/category-list`. Write the tests in
   `category-list.spec.ts` like `product-list.spec.ts` first, then fill `category-list.ts`,
   `.html` and `.css` like the product page.
4. **Navigation:** import `CategoryList` and add a route for it in `app.routes.ts`, then add a
   link to `app.html`.


Run `npm test` after each step.


### Adding a write use case


To save new rows of another table, for example `categories`, copy the shipper example:


1. **Model:** create `categories/new-category.ts` like `new-shipper.ts`, with the fields the API
   needs for a new row, without the ID.
2. **Service:** add a method like `createShipper` to the table's service, typing the answer with
   `CreateResult` from `api.ts`. If the table has no service yet, generate one as in "Adding a
   use case". Write its test like `shipper-service.spec.ts` first.
3. **Page:** run `npm run ng -- generate component categories/category-form`. Write the tests in
   `category-form.spec.ts` like `shipper-form.spec.ts` first, then fill `category-form.ts` and
   `.html` like the shipper form. If the page needs no styles of its own, delete the empty
   `.css` file and the `styleUrl` line, as in `shipper-form.ts`.
4. **Navigation:** import the page, add a route such as `categories/new` in `app.routes.ts`, and
   add a link to `app.html`.


### Changing and deleting rows


This project has no example for these. Build them with the shipper form as the model. Every
HTTP call (`GET`, `PATCH`, `DELETE`) goes into the table's service, like `createShipper`, and
the page calls the service. The URL of one row is `` `${API_BASE_URL}/categories/${id}` ``.


- **Change:**
  - Add a route with the ID, such as `categories/:id/edit`.
  - In the page, read the ID with `Number(inject(ActivatedRoute).snapshot.paramMap.get('id'))`.
    `paramMap.get` returns the ID as text, or `null` if the route has none; `Number(...)` turns
    it into the number that the service methods take.
  - Load the row once when the page opens: call a private `async` method from the constructor
    that uses `firstValueFrom`, as `saveShipper` does.
  - `GET` answers with an array that holds this one row, so the service method takes its first
    element with `map((rows) => rows[0])`, as `createShipper` takes `insertId`. If there is no
    row, the result is `undefined`: show a message instead of the form. Otherwise put the row
    into the form model with `set`.
  - On save, send `http.patch` to the same URL with the fields from the form. The API changes
    only the fields you send.
- **Delete:** add a "Delete" button, for example to each card of a list page. It calls a
  service method that sends `http.delete` to the same URL, then reloads the list with
  `reload()`, as the "Try again" button does. The list's own error comes from `rxResource` and
  cannot be set, so give the page its own signal for a failed delete, such as
  `deleteFailed = signal(false)`.
- **Link from a card to its edit page:** add `RouterLink` from `@angular/router` to the `imports`
  of that page's component and write
  `<a [routerLink]="['/categories', category.CategoryID, 'edit']">Change</a>`.
- **Two links with the same start**, such as `/categories` and `/categories/new`: on
  `/categories/new` both are highlighted, unless the shorter one also gets
  `[routerLinkActiveOptions]="{ exact: true }"`.


`PATCH` and `DELETE` answer with the same kind of object as `POST`, but `insertId` is `0` there.
Use `affectedRows` instead: it is `1` when a row with that ID exists, even if a `PATCH` changed
nothing, and `0` when no row has that ID. Type the answer with `ChangeResult` from `api.ts`.


When the database refuses a request, the API still answers, with status 400 and
`{ "error": "<message from MySQL>" }`. A shipper or product that orders still use cannot be
deleted, for example, and a text longer than its column cannot be saved. The browser console
then shows a red `400 (Bad Request)` line; that is expected. Show the database's message
instead of the "cannot reach the REST API" text, which is meant for when no answer comes back at
all. `shipper-form.ts` shows how: `showSaveError` asks `refusalReason` from `api.ts` for the
message and shows it with `refusal`, otherwise it sets `saveFailed`, and `clearMessages` removes
both at the start of each save.


**Testing a page that reads the route:** once a page injects `ActivatedRoute`, its tests fail
with `NG0201: No provider found for ActivatedRoute`. The same error appears when a page only
uses `RouterLink`, for example for the edit link on a card; there, adding `provideRouter([])`
from `@angular/router` to the test's `providers` is enough. A page that reads the ID needs a fake
route with the ID instead, and change detection once more after the row has loaded, so that it
shows in the inputs:


```ts
TestBed.configureTestingModule({
  imports: [CategoryEdit],
  providers: [
    { provide: CategoryService, useValue: { getCategory: () => of(beverages) } },
    {
      provide: ActivatedRoute,
      useValue: { snapshot: { paramMap: convertToParamMap({ id: '1' }) } },
    },
  ],
});
const fixture = TestBed.createComponent(CategoryEdit);
fixture.detectChanges();
await fixture.whenStable();
fixture.detectChanges();
```


`ActivatedRoute` and `convertToParamMap` come from `@angular/router`, `of` from `rxjs`.


## Troubleshooting


**The page says "The products could not be loaded"** and the `npm start` terminal shows
`[vite] http proxy error: /products` with `ECONNREFUSED`: the REST API is not running. Run
`docker-compose up -d` in `~/w3schools-database`, wait a few seconds and press
**Try again**. `docker-compose ps` shows whether both containers are up.


**The page says "The products could not be loaded"** but the `npm start` terminal shows no
proxy error: the REST API is running, but the database behind it is still starting, which takes
a few seconds after `docker-compose up -d`. Wait a few seconds and press **Try again**. If the
message stays after a minute, `docker-compose ps` in `~/w3schools-database` shows whether both
containers are up.


**`Port 4200 is already in use.`** followed by `Would you like to use a different port?`:
another `npm start` is still running, often in a second terminal or in VS Code. Stop it with
`Ctrl+C` there, or answer `y` to use another port.


**`docker-compose up -d` ends with `Bind for 0.0.0.0:3000 failed: port is already allocated`**
(or the same for port 3309): an old container still uses the port. `docker ps` lists the
running containers; stop the old one with `docker stop <name>`. If the message ends with
`address already in use` instead, a program outside Docker uses the port.


**`nvm: command not found`:** close the terminal and open a new one after installing nvm.


**`docker-compose up -d` or `docker ps` fails with a message containing `permission denied` (any capitalisation):**
your user is not yet in the `docker` group. Log out of the VM and log in again.

