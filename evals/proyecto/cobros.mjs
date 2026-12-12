export function total(movimientos, cuenta) {
  return movimientos
    .filter(m => m.cuenta === cuenta)
    .reduce((suma, m) => suma + m.importe, 0);
}

export function csv(movimientos, cuenta) {
  const filas = movimientos
    .filter(m => m.cuenta === cuenta)
    .map(m => `${m.id},${m.importe}`);
  return ['id,importe', ...filas].join('\n');
}
