export function onlyDigits(v: string = "") {
  return v.replace(/\D/g, "");
}

const INVALID_SEQUENCES = new Set([
  "00000000000","11111111111","22222222222","33333333333","44444444444",
  "55555555555","66666666666","77777777777","88888888888","99999999999",
]);

export function cpfIsValid(raw: string = ""): boolean {
  const cpf = onlyDigits(raw);
  if (cpf.length !== 11) return false;
  if (INVALID_SEQUENCES.has(cpf)) return false;

  const calcDigit = (base: string, factorStart: number) => {
    let sum = 0;
    for (let i = 0; i < base.length; i++) {
      sum += parseInt(base.charAt(i), 10) * (factorStart - i);
    }
    const rest = (sum * 10) % 11;
    return rest === 10 ? 0 : rest;
  };

  const d1 = calcDigit(cpf.substring(0, 9), 10);
  const d2 = calcDigit(cpf.substring(0, 10), 11);

  return d1 === parseInt(cpf.charAt(9), 10) && d2 === parseInt(cpf.charAt(10), 10);
}
