export function validarCep(cep: string): string | null {
  const digitos = cep.replace(/\D/g, '');

  if (!digitos) {
    return 'Informe o CEP.';
  }

  if (digitos.length !== 8) {
    return 'O CEP deve ter 8 dígitos.';
  }

  return null;
}
