/**
 * Ouvre la boîte d'impression du navigateur.
 * Seul point d'entrée pour imprimer le guide : le pied de page passe par ici.
 */
export function printGuide(): void {
  if (typeof window === 'undefined') return;
  window.print();
}
