/*
 * Estado do checklist mobile (/access/checklist): fica só no aparelho (localStorage).
 * Critério de aceite do 06: itens marcados salvos localmente · reset · funciona sem conexão.
 */
const KEY = 'testdrivehub:checklist';

export type Checked = Record<string, boolean>;

export function readChecked(): Checked {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Checked) : {};
  } catch {
    return {};
  }
}

export function writeChecked(c: Checked) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(c));
  } catch {
    // Sem storage (navegação privada): o checklist funciona, só não lembra depois.
  }
}

export const itemId = (moment: string, index: number) => `${moment}-${index}`;
