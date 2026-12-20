/* Configuración de mantenimiento de esta app: solo lo que coincide aquí se puede borrar. */
(function (r) {
  var C = {
    "label": "Informe al hogar",
    "cache": "informe-al-hogar-",
    "prefixes": [
      "informe_hogar"
    ],
    "keys": [],
    "idb": []
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = C;
  else { r.CL_MANT = C; if (r.CLMant) r.CLMant.auto(C); }
})(typeof window !== 'undefined' ? window : globalThis);
