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

function Istruzioni() {
  return <Titoletto titoletto="Istruzioni">

    <ol>
      <li>
        <a target="_blank" href="https://iampe.agenziaentrate.gov.it/sam/UI/Login?realm=/agenziaentrate">Accedi all'area riservata</a> della Agenzia delle Entrate
      </li>

      <li>
        <a target="_blank" href="https://sister.agenziaentrate.gov.it/CitizenIspezioni/visCondizioniUtilizzo.jsp">Accetta le condizioni</a> e seleziona l'ufficio
      </li>

      <li>
        <a target="_blank" href="https://sister.agenziaentrate.gov.it/CitizenIspezioni/Vis/SceltaLink.do?tipoRicerca=VIMM">Esegui la ricerca per immobile sul Sister</a>
      </li>

      <li>Copia tutto il testo nella pagina ed incollalo nel campo <em>Testo pagina</em></li>
      <li>Indica il piano e la dimensione dell'immobile nella sezione <em>Filtri</em></li>
    </ol>

  </Titoletto>
}

export default function App() {
  const [pagina, setPagina] = useState("");
  const [dimensione, setDimensione] = useState("0");
  const [dimensioneMinimaVani, setDimensioneMinimaVani] = useState("15");
  const [piano, setPiano] = useState("");
  const [listaSubalterni, setListaSubalterni] = useState<Subalterno[]>(estraiSubalterniDaPagina(pagina));

  useEffect(() => {
    if (pagina) {
      setListaSubalterni(estraiSubalterniDaPagina(pagina));
    }
  }, [pagina]);

  const subalterniFiltrati = listaSubalterni.filter((s) => {
    const dimensioneNumero = parseInt(dimensione)
    const dimensioneMinimaVaniNumvero = parseInt(dimensioneMinimaVani)
    if (piano) {
      const regexPiano = new RegExp(`piano.*${piano}`, "i");
      if (!s.indirizzo.match(regexPiano)) return false;
    }

    if (dimensione) {
      const stimaMqMin = s.unita === 'mq' ? s.valore : s.valore * dimensioneMinimaVaniNumvero;
      const stimaMqMax = s.unita === 'mq' ? s.valore : s.valore * 20;

      if (dimensioneNumero < stimaMqMin || dimensioneNumero > stimaMqMax) {
        return false;
      }
    }

    return true;
  });

  function Tabella({ subalterni }: { subalterni: Subalterno[] }) {
    return <table>
      <thead><tr>
        <th>Subalterno</th>
        <th>Indirizzo</th>
        <th>Dimensione</th>
        <th>Categoria</th>
      </tr>
      </thead>
      <tbody>
        {subalterni.map((s) => (
          <tr key={`${s.sub}-${s.indirizzo}`}>
            <td>{s.sub}</td>
            <td>{s.indirizzo || "n.d."}</td>
            <td>{s.consistenza ? s.unita === 'mq' ? `${s.valore} m.q.` : `${s.valore} vani (da ${s.valore * parseInt(dimensioneMinimaVani)} a ${s.valore * 20} m.q.)` : "n.d."}</td>
            <td>{s.categoria}</td>
          </tr>
        ))}
      </tbody>
    </table>
  }

  const  testoPagina = <Titoletto titoletto="Testo pagina">
      <textarea value={pagina} rows={8} onChange={(e) => setPagina(e.target.value)}></textarea>
    </Titoletto>

  const filtri = <Titoletto titoletto="Filtri">
      <div className="lista">
        <div className="opzioni">
          Piano <input type="text" size={10} value={piano} onChange={(e) => setPiano(e.target.value)} />{" "}
          <span className="consiglio">
            Usare <em>t</em> per il piano terra.
          </span>
        </div>

        <div className="opzioni">
          Superficie{" "}
          <input type="number" size={5} value={dimensione} onChange={(e) => setDimensione(e.target.value)} />{" "}
          <span className="consiglio">Superficie dell'immobile in metri quadrati.</span>
        </div>

        <div className="opzioni">
          Dimensione minima vani{" "}
          <input size={2} value={dimensioneMinimaVani} onChange={(e) => setDimensioneMinimaVani(e.target.value)} />{" "}
          <span className="consiglio">In metri quadrati. Di default &egrave; 15, pu&ograve; essere abbassata fino a 9.</span>
        </div>
      </div>
    </Titoletto>

  return (
    <div>
      <div>
        <div className="titolo">Brother</div>
        <p>Strumento per filtrare i risultati prodotti dal Sister (Sistema InterScambio TERritorio)</p>
        <Istruzioni />
        {testoPagina}
        {filtri}

        <div className="titoletto">
          {subalterniFiltrati.length
            ? `Risultati (totali: ${listaSubalterni.length}, mostrati: ${subalterniFiltrati.length})`
            : `Nessun risultato corrisponde ai criteri`}
        </div>

        <Tabella subalterni={subalterniFiltrati} />
      </div>
    </div>
  );
}
