import { useEffect, useState } from "react";

import { Subalterno, estraiSubalterniDaPagina } from "./catasto.ts";

function Titoletto({ titoletto, children }: { titoletto: string; children: React.ReactNode }) {
  return (
    <>
      <div className="titoletto">{titoletto}</div>
      {children}
    </>
  );
}

export default function App() {
  const [pagina, setPagina] = useState("");
  const [dimensione, setDimensione] = useState(0);
  const [piano, setPiano] = useState("");
  const [listaSubalterni, setListaSubalterni] = useState<Subalterno[]>(estraiSubalterniDaPagina(pagina));
  const [mostraTextarea, setMostraTextarea] = useState(false);

  useEffect(() => {
    if (pagina) {
      setListaSubalterni(estraiSubalterniDaPagina(pagina));
    }
  }, [pagina]);

  const subalterniFiltrati = listaSubalterni.filter((s) => {
    if (piano) {
      const regexPiano = new RegExp(`piano.*${piano}`, "i");
      if (!s.indirizzo.match(regexPiano)) return false;
    }

    if (dimensione) {
      console.log(s.stimaMqMin, dimensione, s.stimaMqMax);
      if (dimensione < s.stimaMqMin || dimensione > s.stimaMqMax) {
        return false;
      }
    }

    return true;
  });

  const istruzioni = (
    <>
      <div className="titoletto">Istruzioni</div>

      <ol>
        <li>
          Esegui la ricerca sul{" "}
          <a href="https://sister.agenziaentrate.gov.it/CitizenIspezioni/Vis/SceltaLink.do?tipoRicerca=VIMM">Sister</a>
        </li>
        <li>
          Copia l'intera pagina con <em>Ctrl-A Ctrl-C</em> e{" "}
          <button type="button" onClick={() => navigator.clipboard.readText().then(setPagina)}>
            clicca per analizzarla
          </button>
        </li>
        <li>
          In alternativa{" "}
          <button type="button" onClick={() => setMostraTextarea(!mostraTextarea)}>
            {mostraTextarea ? "nascondi" : "mostra"} l'input per il testo della pagina
          </button>{" "}
          ed incollala manualmente
        </li>
      </ol>
    </>
  );

  const filtri = (
    <>
      <div className="titoletto">Filtri</div>

      <div className="lista">
        <div className="opzioni">
          Piano <input type="text" value={piano} onChange={(e) => setPiano(e.target.value)} />{" "}
          <span className="consiglio">
            Usare <em>t</em> per il piano terra.
          </span>
        </div>

        <div className="opzioni">
          Superficie{" "}
          <input type="number" value={dimensione} onChange={(e) => setDimensione(parseInt(e.target.value))} />{" "}
          <span className="consiglio">In metri quadrati.</span>
        </div>
      </div>
    </>
  );

  const tabella = (
    <table>
      <tr>
        <th>Subalterno</th>
        <th>Indirizzo</th>
        <th>Dimensione</th>
        <th>Categoria</th>
      </tr>
      {subalterniFiltrati.map((s) => (
        <tr key={s.sub}>
          <td>{s.sub}</td>
          <td>{s.indirizzo || "n.d."}</td>
          <td>{s.consistenza ? s.stimaDiscorsiva : "n.d."}</td>
          <td>{s.categoria}</td>
        </tr>
      ))}
    </table>
  );

  return (
    <div onPaste={() => navigator.clipboard.readText().then(setPagina)}>
      <div>
        {istruzioni}

        {filtri}

        {/* <textarea value={pagina} onChange={(e) => setPagina(e.target.value)}></textarea> */}

        <div className="titoletto">
          {subalterniFiltrati.length
            ? `Risultati (totali: ${listaSubalterni.length}, mostrati: ${subalterniFiltrati.length})`
            : `Nessun risultato corrisponde ai criteri`}
        </div>

        {subalterniFiltrati.length ? tabella : null}

        {mostraTextarea && (
          <Titoletto titoletto="Testo della pagina">
            <textarea onChange={(ev) => setPagina(ev.target.value)}>{pagina}</textarea>
          </Titoletto>
        )}
      </div>
    </div>
  );
}
