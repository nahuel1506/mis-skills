import { existsSync, readFileSync, writeFileSync } from 'node:fs';

export function abrirRegistro(archivo) {
  const movimientos = existsSync(archivo) ? JSON.parse(readFileSync(archivo, 'utf8')) : [];

  return {
    listar(cuenta) {
      return movimientos.filter(m => m.cuenta === cuenta);
    },
    registrar(movimiento) {
      movimientos.push(movimiento);
      writeFileSync(archivo, JSON.stringify(movimientos));
    },
    importar(lote) {
      movimientos.push(...lote);
      return { importados: lote.length };
    },
  };
}
