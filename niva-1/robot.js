// robot.js

const robot = {
  // STATE - Vad roboten kommer ihåg
  x: 0,
  y: 0,
  direction: "NORTH",

  // ACTIONS - Vad roboten kan göra

  /**
   * Flyttar roboten ett steg framåt i den riktning den tittar
   */
  moveForward() {
     // TODO: Implementera logik för att flytta roboten
    // Tips: Använd if/else eller switch för att kolla this.direction
    // och uppdatera antingen this.x eller this.y
    
    // Exempel:
    // if (this.direction === 'NORTH') {
    //   this.y++;
    // } else if ...
    if (this.direction === "NORTH") {
      this.y++;
    } else if (this.direction === "EAST") {
      this.x++;
    } else if (this.direction === "SOUTH") {
      this.y--;
    } else if (this.direction === "WEST") {
      this.x--;
    }
  },

  /**
   * Svänger roboten 90 grader åt höger (medurs)
   */
  turnRight() {
     // TODO: Implementera logik för att rotera medurs
    // NORTH -> EAST -> SOUTH -> WEST -> NORTH
    
    // Tips: if/else eller switch fungerar bra här också
    if (this.direction === "NORTH") {
      this.direction = "EAST";
    } else if (this.direction === "EAST") {
      this.direction = "SOUTH";
    } else if (this.direction === "SOUTH") {
      this.direction = "WEST";
    } else if (this.direction === "WEST") {
      this.direction = "NORTH";
    }
  },

  /**
   * Svänger roboten 90 grader åt vänster (moturs)
   */
      // NORTH -> WEST -> SOUTH -> EAST -> NORTH

  turnLeft() {
    if (this.direction === "NORTH") {
      this.direction = "WEST";
    } else if (this.direction === "WEST") {
      this.direction = "SOUTH";
    } else if (this.direction === "SOUTH") {
      this.direction = "EAST";
    } else if (this.direction === "EAST") {
      this.direction = "NORTH";
    }
  },

  reset() {
    this.x = 0;
    this.y = 0;
    this.direction = "NORTH";
  },

  /**
   * Returnerar en beskrivning av robotens position
   * @returns {string} Beskrivning av position och riktning
   */
  getPosition() {
    return `Jag är på x:${this.x}, y:${this.y} och tittar åt ${this.direction}`;
  },
};

// Gör roboten tillgänglig globalt för testning
window.robot = robot;
