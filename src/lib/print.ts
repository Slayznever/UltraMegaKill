/**
 * Ouvre la boîte d'impression du navigateur.
 * Seul point d'entrée pour imprimer le guide : le journal et le pied de page passent par ici.
 */
export function printGuide(): void {
  if (typeof window === 'undefined') return;
  window.print();
}
