/* ================================
   BASE DATA (YOU CONTROL THIS)
================================ */

const BASE_DATA = {
  "NC": {
    city: "Forest City",
    zipStart: 28001,
    streets: [
      "McVaney Road",
      "Oak Street",
      "Pine Avenue",
      "Maple Drive",
      "Cedar Lane",
      "Elm Street",
      "Washington Street",
      "Church Road",
      "Hillcrest Drive",
      "Lake View Road",
      "Riverside Drive",
      "Meadow Lane",
      "Highland Avenue",
      "Spring Street",
      "Valley Road",
      "Westwood Drive",
      "East Main Street",
      "North Street",
      "South Street",
      "Park Avenue",
      "School Road",
      "Mill Road",
      "Railroad Street",
      "River Road",
      "Sunset Drive",
      "Sycamore Street",
      "Dogwood Lane",
      "Magnolia Avenue",
      "Holly Street",
      "Poplar Street",
      "Chestnut Street",
      "Willow Drive",
      "Aspen Lane",
      "Birch Street",
      "Locust Avenue",
      "Beech Street",
      "Walnut Street",
      "Spruce Street",
      "Laurel Road",
      "Cypress Drive",
      "Juniper Lane",
      "Pecan Street",
      "Mulberry Street",
      "Ash Avenue",
      "Cherry Lane",
      "Peachtree Road",
      "Cottonwood Drive",
      "Redwood Lane",
      "Hickory Street",
      "Basswood Avenue"
    ]
  },

  "CA": {
    city: "Los Angeles",
    zipStart: 90001,
    streets: [
      "Sunset Blvd",
      "Hollywood Blvd",
      "Main Street",
      "Broadway",
      "Wilshire Blvd",
      "Melrose Avenue",
      "Vine Street",
      "Santa Monica Blvd",
      "Figueroa Street",
      "Western Avenue",
      "La Brea Avenue",
      "Sepulveda Blvd",
      "Ventura Blvd",
      "Pico Boulevard",
      "Olympic Boulevard",
      "Venice Boulevard",
      "Sunset Plaza Drive",
      "Franklin Avenue",
      "Highland Avenue",
      "Normandie Avenue",
      "Crenshaw Boulevard",
      "Alvarado Street",
      "Vermont Avenue",
      "Hoover Street",
      "Flower Street",
      "Hope Street",
      "Spring Street",
      "Hill Street",
      "Temple Street",
      "Cesar Chavez Avenue",
      "Mission Road",
      "Pacific Coast Highway",
      "Mulholland Drive",
      "Coldwater Canyon Drive",
      "Beverly Drive",
      "Rodeo Drive",
      "Robertson Boulevard",
      "Cahuenga Boulevard",
      "Hyperion Avenue",
      "Echo Park Avenue",
      "Silver Lake Boulevard",
      "Los Feliz Boulevard",
      "Sunland Boulevard",
      "San Fernando Road",
      "Imperial Highway",
      "Manchester Avenue",
      "Century Boulevard",
      "Aviation Boulevard",
      "Artesia Boulevard",
      "Rosecrans Avenue"
    ]
  }
};

/* ================================
   AUTO-GENERATE 200+ ZIP DATA
================================ */

const ZIP_DATASET = {};

Object.keys(BASE_DATA).forEach(stateCode => {
  const base = BASE_DATA[stateCode];
  ZIP_DATASET[stateCode] = [];

  // 100 ZIP per state × 2 states = 200+
  for (let i = 0; i < 100; i++) {
    ZIP_DATASET[stateCode].push({
      city: base.city,
      zip: String(base.zipStart + i),
      streets: base.streets.map(
        s => `${Math.floor(100 + Math.random() * 9000)} ${s}`
      )
    });
  }
});

/* ================================
   HELPER FUNCTIONS (DO NOT TOUCH)
================================ */

function getRandomStateCode() {
  const states = Object.keys(ZIP_DATASET);
  return states[Math.floor(Math.random() * states.length)];
}

function getRandomLocationByState(code) {
  const list = ZIP_DATASET[code];
  const r = list[Math.floor(Math.random() * list.length)];
  const street = r.streets[Math.floor(Math.random() * r.streets.length)];

  return {
    street,
    city: r.city,
    zip: r.zip,
    state_code: code
  };
}
