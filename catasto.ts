export interface Subalterno {
  foglio: string;
  particella: string;
  sub: string;
  indirizzo: string;
  categoria: string;
  consistenza: string;
  stimaMqMin: number;
  stimaMqMax: number;
  stimaDiscorsiva: string;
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

  let stimaMqMin = 0,
    stimaMqMax = 0,
	stimaDiscorsiva = '';

  if (consistenza.includes("van")) {
    const vani = parseFloat(consistenza.split(" ")[0].replace(",", "."));
    stimaMqMin = vani * 15;
    stimaMqMax = vani * 20;
	stimaDiscorsiva = `${consistenza}; tra ${stimaMqMin} e ${stimaMqMax} m.q.`
  } else if (consistenza.includes("m2")) {
    const mq = parseInt(consistenza.split(" ")[0]);
    stimaMqMin = mq;
    stimaMqMax = mq;
	stimaDiscorsiva = `${mq} m.q.`
  }
  return { foglio, particella, sub, indirizzo, categoria, consistenza, stimaMqMin, stimaMqMax, stimaDiscorsiva };
}
