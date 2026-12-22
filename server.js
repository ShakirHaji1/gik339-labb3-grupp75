/** Labb 3 - Startkod **/

/* ********************************************************* */
/* *** Uppsättning av variabler och hjälpfunktioner. *** */

/* Läs, men förändra inte nedanstående funktioner.
 * Uppgifter kan bero på dem och du behöver veta vad uppgifterna refererar till.
 * Ändra inget i koden förrän du ser texten "Uppsättning färdig" i kommentarerna.
 */

const PORT = process.env.PORT || 3000;

// Hjälpare för id-generering (använd den i Uppgift 3)
function nextId() {
  const n = tasks.length + 1;
  return String(n).padStart(3, '0');
}

//Fördefinierad array som simulerar lagring av uppgifter
const tasks = []; // ändra inte namnet på denna variabel

/* *** Uppsättning färdig *** */

/* ********************************************************* */
/* *** Labb 3 start *** */

/* **  Uppgift 0:
 * I terminalen, kör npm install för att installera allt som krävs för att utföra och testa labben.
 ** */

/* ** Uppgift 1:
 * Importera express-modulen, skapa och starta servern.
 * Servern ska köras på porten lagrad i den *befintliga* variabeln PORT
 * Konfigurera servern så att den kan ta emot data i JSON-format.
 * Skriv din kod här nedanför: ** */
// Hämtar Express-biblioteket och skapar vår server (app)
const express = require('express');
const app = express();

// Gör att servern kan läsa JSON-data som skickas i request body
app.use(express.json());

// Startar servern på porten i variabeln PORT
app.listen(PORT, () => {
  console.log(`Servern körs på port ${PORT}`);
});

/* ** Uppgift 2:
 * Skapa endpointen GET /tasks.
 * Svaret ska bestå av hela tasks-arrayen, dvs. *alla* tasks.
 *
 * Skriv din kod här nedanför: ** */
// GET /tasks – skickar tillbaka alla tasks som JSON med statuskod 200 (OK)
app.get('/tasks', (req, res) => {
  res.status(200).json(tasks);
});

/* ** Uppgift 3:
 * Skapa endpointen POST /tasks. Den ska simulera att en ny uppgift (task) skapas,
 * genom att lägga till den i tasks-arrayen.
 * En task ska ha:
 *  - id: unikt, genereras med hjälpfunktionen nextId()
 *  - title: skickas av användaren, obligatorisk
 *  - dueDate: skickas av användaren
 *  - done: om uppgiften är klar eller inte (en nyskapad uppgift är inte klar)
 * Om indata är ofullständig (t.ex. title saknas) ska servern svara med en lämplig felkod.
 * Annars ska servern svara med den skapade uppgiften och en statuskod som visar att något har skapats.
 *
 * Skriv din kod här nedanför: ** */

// POST /tasks – skapar en ny task
app.post('/tasks', (req, res) => {
    // Plockar ut title och dueDate från datan som skickades in
    const { title, dueDate } = req.body;
    // Saknas title svarar vi med 422 (ogiltig data) och avbryter med return
    if (!title) {
        return res.status(422).json({ error: 'title saknas' });
    }
    // Bygger den nya tasken. id skapas med nextId(), done är false från början
    const task = {
        id: nextId(),
        title: title,
        dueDate: dueDate,
        done: false
    };
    // Sparar tasken i arrayen
    tasks.push(task);
    // Svarar med 201 (skapad) och den nya tasken
    res.status(201).json(task);
});

/* ** Uppgift 4:
 * Skapa en GET-endpoint för att hämta *en* task.
 * Id för önskad task ska tas emot som en url-parameter.
 * Servern ska svara med den task som hittas, eller med en lämplig felkod om ingen task med det id:t finns.
 *
 * Skriv din kod här nedanför: ** */
// GET /tasks/:id – hämtar en task. :id är en url-parameter, t.ex. /tasks/002
app.get('/tasks/:id', (req, res) => {
    // Letar i arrayen efter den task vars id matchar id:t i url:en
    const task = tasks.find((t) => t.id === req.params.id);
    // Hittas ingen task svarar vi med 404 (hittades inte)
    if (!task) {
        return res.status(404).json({ error: 'Uppgiften hittades inte' });
    }
    // Annars svarar vi med 200 och tasken
    res.status(200).json(task);
});