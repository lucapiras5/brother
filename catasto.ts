export interface Subalterno {
  foglio: string;
  particella: string;
  sub: string;
  indirizzo: string;
  categoria: string;
  consistenza: string;
  unita: 'vani' | 'mq';
  valore: number;
}

export function estraiSubalterniDaPagina(pagina: string) {
  return pagina.split(/\r?\n/).filter((riga) => riga.startsWith("\t")).map(estraiSubalternoDaRiga);
}

export function estraiSubalternoDaRiga(riga: string): Subalterno {
  const campi = riga.trim().split("\t");

  const foglio = campi[0],
    particella = campi[1],
    sub = campi[2],
    indirizzo = campi[3],
    categoria = campi[5],
    consistenza = campi[7];

  let unita: 'vani' | 'mq' = 'vani', valore = 0

  if (consistenza.includes("van")) {
    valore = parseFloat(consistenza.split(" ")[0].replace(",", "."));
  } else if (consistenza.includes("m2")) {
    unita = 'mq'
    valore = parseInt(consistenza.split(" ")[0]);
  }
  return { foglio, particella, sub, indirizzo, categoria, consistenza, unita, valore };
}
