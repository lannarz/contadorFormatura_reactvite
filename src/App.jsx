import { useState, useEffect } from "react";
import "./style.css";

import foto1 from "./assets/foto1.jpg";
import foto2 from "./assets/foto2.jpg";
import foto3 from "./assets/foto3.jpg";
import foto4 from "./assets/foto4.jpg";

function App() {

  const [tempoRestante, setTempoRestante] = useState({
    dias: 0,
    horas: 0,
    minutos: 0,
    segundos: 0,
    acabou: false,
  });

  useEffect(() => {
    const dataFormatura = new Date("2025-12-15T00:00:00").getTime();

    const atualizarTempo = () => {
      const agora = new Date().getTime();
      const diferenca = dataFormatura - agora;

      if (diferenca <= 0) {
        setTempoRestante({ dias: 0, horas: 0, minutos: 0, segundos: 0, acabou: true });
        return;
      }

      const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
      const horas = Math.floor((diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutos = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));
      const segundos = Math.floor((diferenca % (1000 * 60)) / 1000);

      setTempoRestante({ dias, horas, minutos, segundos, acabou: false });
    };

    atualizarTempo();
    const intervalo = setInterval(atualizarTempo, 1000);

    return () => clearInterval(intervalo);
  }, []);


  return (
    <div className="container">

      <h1>🎓 Contagem Regressiva para a Formatura 🎓</h1>

      <p className="nome">
        Lanna Rodrigues Rizzo - Curso Técnico em Informática 6B
      </p>

      {!tempoRestante.acabou ? (
        <>
          <div className="contador">
            <div className="bloco">
              <span className="numero">{tempoRestante.dias}</span>
              <span className="rotulo">dias</span>
            </div>

            <div className="bloco">
              <span className="numero">{tempoRestante.horas}</span>
              <span className="rotulo">horas</span>
            </div>

            <div className="bloco">
              <span className="numero">{tempoRestante.minutos}</span>
              <span className="rotulo">min</span>
            </div>

            <div className="bloco">
              <span className="numero">{tempoRestante.segundos}</span>
              <span className="rotulo">seg</span>
            </div>
          </div>

          <p className="frase">
            Depois da formatura, vou terminar minhas práticas da autoescola, viajar
            e aproveitar as férias antes de ingressar na faculdade.
          </p>
        </>
      ) : (
        <div className="mensagem-final">
          <h2>🎉 Parabéns, chegou o grande dia da nossa formatura! 🎉</h2>
          <p>Comemore muito — você conquistou esse momento! 🥳</p>
        </div>
      )}

      <div className="galeria">
        <img src={foto1} alt="Foto 1" />
        <img src={foto2} alt="Foto 2" />
        <img src={foto3} alt="Foto 3" />
        <img src={foto4} alt="Foto 4" />
      </div>

    </div>
  );
}

export default App;
