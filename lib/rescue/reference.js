import { randomInt } from "node:crypto";

// No 0, 1, I, L, O or U, so a reference can be read out on a call.
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTVWXYZ";

export function createReference() {
  return `APR-${Array.from({ length: 8 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("")}`;
}
