// Recognises common key formats and "password: abc123" so secrets are stopped before they are sent.
const SECRET =
  /(\b(sk|rk)_(live|test)_\w{8,}|\bsk-[\w-]{20,}|\bsb_secret_\w+|\bAKIA[0-9A-Z]{12,}|\bgh[pousr]_\w{20,}|\bgithub_pat_\w+|-----BEGIN [A-Z ]*PRIVATE KEY|\b(password|passwd|pwd|api[ _-]?key|secret)\s*(is|[:=])\s*[^\s,.]*\d[^\s,.]*)/i;

export const SECRET_MESSAGE = "This looks like it includes a password or key. Please remove it before sending.";

export function containsSecret(text) {
  return SECRET.test(text);
}
