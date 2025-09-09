import { useEffect, useState, useRef } from "react";

interface Collegamento {
  nome: string;
  url: string;
}

export default function ({ collegamenti }: { collegamenti: Collegamento[] }) {
  const [ricerca, setRicerca] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div>
      <input ref={inputRef} type="text" value={ricerca} onChange={(ev) => setRicerca(ev.target.value)}></input>

      {collegamenti
        .filter((c) => c.nome.toLocaleLowerCase().includes(ricerca.toLocaleLowerCase()))
        .map((collegamento) => (
          <div key={collegamento.url}>
            <a href={collegamento.url} target="_blank">{collegamento.nome}</a>
          </div>
        ))}
    </div>
  );
}
