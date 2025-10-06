# Slutreflektion - Grid-Bot Navigator

**Datum:** \***\*\_\_\_\*\***  2025-10-06
**Total tid:** \***\*\_\_\_\*\*** (ca 5 timmar)  
**Nivåer slutförda:** Nivå 1 X | Nivå 2 X | Nivå 3 X

---

## 🎯 Vad har du lärt dig?

### **Om state management:**
Förstår hur logiken i roboten ligger i robot.js. där det visas bara hur den rör sig och inget annat som lligger där. All "robotens" logik finns samlad på ett ställe.

### **Om separation av logik och UI:**
förstårr hur mycket enklare det är med separation mellan logik och ui och att inte blanda ohop dem. Det blir betydligt enklare när logiken ligger i robot och app kopplar ihop UI med logiken. 


### **Om asynkron programmering:**
hur man kan hämta missions, med acyns och await( att den väntar på att köras). 

---

## 🧠 Hjärna vs. Kropp

### **Förklara konceptet "UI är en spegel av state" med egna ord:**
När robotens state ädnras, ska det synas direkt i gränsnittet.

### **Konkret exempel:**

Beskriv ett tillfälle under övningen där du insåg vikten av att hålla state och UI separata:

När jag använde updateUI såg jag hur F1-bilen flyttade sig dit där x och y ändrades i logiken. Då förstod jag hur viktigt det är att hålla robotens position separat från UI, eftersom gränssnittet bara ska visa vad logiken bestämmer.
---

## ✅ Vad känner du dig trygg i nu?

Kryssa för vad du känner dig bekväm med:

**JavaScript/Logik:**

- [ x] Skapa objekt med egenskaper (state)
- [ x] Skapa metoder i objekt (actions)
- [ x] Använda `this` korrekt
- [ x] If/else eller switch-satser för logik
- [ ] Manipulera objekts egenskaper

**DOM-manipulation:**

- [ x] querySelector / getElementById
- [ x] createElement och appendChild
- [ x] Ändra CSS-klasser dynamiskt
- [ x] CSS Grid för positionering
- [ x] CSS transform (rotation)
- [ x] Event listeners

**Async/Await (Nivå 3):**

- [ ] Använda fetch för att hämta JSON
- [x ] async/await syntax
- [ x] Hantera errors med try/catch
- [ x] Arbeta med loopar och await

**Process:**

- [ x] Testa logik isolerat (utan UI först)
- [ x] Använda console.log för debugging
- [ x] Läsa och förstå felmeddelanden
- [ x] Bryta ner problem i mindre steg
- [ ] Strukturera kod i funktioner

**Beskriv det du känner dig MEST trygg i:**
Jag känner mig mest trygg i är testa logiken isolerat utan Ui först. Det blir lättare att dela upp de alla olika delarna och att förstå hur robotkoden fungerar innan man kopplar in UI, detta gör det också enklare att hitta felen och lösa problemen.
---

## 📊 Nivå-för-nivå utvärdering

Rangordna nivåerna (1-3, där 1 = mest värdefull):

- [ 2] Nivå 1: Kärnlogiken (ren JavaScript) - **\_**
- [ 1] Nivå 2: Visualisering (koppla till UI) - **\_**
- [ 3] Nivå 3: API-fjärrstyrning (async/await) - **\_**

**Vilken nivå gav mest aha-upplevelse? Varför?**
Nivå 2 för det var då hela logiken visade på skrämen.  

**Vilken nivå var svårast? Varför?**
nivå 3, då det var fortfarnade svårt att greppa hur allt gick til, behövde några några gånger för att förstå helt vad som hände.  

---

## 🎯 Aha-moment

**De 3 viktigaste insikterna från övningen:**

### **1.**
UI speglar robotens state
### **2.**
hur sleep functionen fungerafde att den vätntade med animationerna.
### **3.**
Hur robot logiken var, lätt att förstå hur den rörde sig, med enkla kommandom. 

## 📝 Från Robot till Riktiga Appar

**Roboten hade:**

- State: `x`, `y`, `direction`
- Actions: `moveForward()`, `turnRight()`, `turnLeft()`
- UI: Visuellt rutnät som speglar state

**En Todo-app har:**

- State: \***\*\_\_\_\*\*** Listan med antekcningar
- Actions: \***\*\_\_\_\*\*** (lägg till, tabort)
- UI: \***\*\_\_\_\*\*** visas på skrämnen.

**Kan du se mönstret?**
Yes, logken har sammma mönster. 
---

## 💪 Självkänsla-skala

**FÖRE övningen:**  
_"Jag förstår separation mellan logik och UI"_  
1 - 2 - 3 - 4 - 5 - 6 - 7 - 8 - 9 - 10
4

**EFTER övningen:**  
_"Jag förstår separation mellan logik och UI"_  
1 - 2 - 3 - 4 - 5 - 6 - 7 - 8 - 9 - 10
9

**FÖRE övningen:**  
_"Jag kan strukturera JavaScript-kod logiskt"_  
1 - 2 - 3 - 4 - 5 - 6 - 7 - 8 - 9 - 10
5


**EFTER övningen:**  
_"Jag kan strukturera JavaScript-kod logiskt"_  
1 - 2 - 3 - 4 - 5 - 6 - 7 - 8 - 9 - 10
7

**Vad förändrade din självkänsla mest?**
Att hämta mission via json
---

## ✅ Slutsats

**I en mening - vad är den viktigaste lärdomen från Grid-Bot Navigator?**
Att logiken styr vad det är som händer medans ui är det visuellt och att app.js kopplar ihop dem. 
---

**Färdigställd:** \***\*\_\_\_\*\*** (2025-10-06)

**Bra jobbat! Du behärskar nu grunderna i state management! 🎉**