const CARD_TYPES = [
  { type: "Visa", prefix: "4" },
  { type: "MasterCard", prefix: "5" }
];

function generateCardNumber(prefix) {
  let n = prefix;
  while (n.length < 16) n += Math.floor(Math.random() * 10);
  return n.replace(/(.{4})/g, "$1 ").trim();
}

function generateTestCard() {
  const c = CARD_TYPES[Math.floor(Math.random() * CARD_TYPES.length)];
  return {
    type: c.type,
    number: generateCardNumber(c.prefix),
    expiry: "11/2029",
    cvc: Math.floor(100 + Math.random() * 900).toString()
  };
}
