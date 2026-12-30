// Kerangka primitif bersama AveniaSTD. Isi nyata lahir dari pilot lulus.
// Jangan duplikasi primitif per kanal/akun; kanal memilih lewat config.
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const easeOutCubic = (v: number) => 1 - Math.pow(1 - clamp01(v), 3);
export const fmtID = (v: number, desimal = 2) =>
  v.toFixed(desimal).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
