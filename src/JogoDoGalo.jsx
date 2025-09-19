import React from "react";
import { useJogoDoGalo } from "./useJogoDoGalo";
import "./JogoDoGalo.css";

export function JogoDoGalo() {
  const {
    jogo,
    adicionarJogada,
    verificarVencedor,
    reiniciarJogo,
    verificarFimDoJogo,
  } = useJogoDoGalo();

  const vencedor = verificarVencedor(jogo);
  const fimDoJogo = verificarFimDoJogo(jogo);

  return (
    <div className="jogo-container">
      <h2 className="jogo-titulo">
        {vencedor
          ? `Vencedor: ${vencedor === "X" ? "Cristiano Ronaldo" : "Lionel Messi"}`
          : fimDoJogo
          ? "Empate!"
          : `Vez do jogador: ${jogo.jogadorAtual === "X" ? "Cristiano Ronaldo" : "Lionel Messi"}`}
      </h2>

      <div className="tabuleiro">
        {jogo.tabuleiro.map((linha, i) =>
          linha.map((casa, j) => (
            <div
              key={`${i}-${j}`}
              className={`celula ${casa !== " " ? "ocupada" : ""}`}
              onClick={() => {
                if (!fimDoJogo && casa === " ") {
                  adicionarJogada(jogo, jogo.jogadorAtual, i, j);
                }
              }}
            >
              {casa === "X" && (
                <img
                  src="./cristiano-ronaldo.jpg"
                  alt="Cristiano Ronaldo"
                  className="player-img"
                />
              )}
              {casa === "O" && (
                <img
                  src="./Lionel_Messi(7).jpg.webp"
                  alt="Lionel Messi"
                  className="player-img"
                />
              )}
            </div>
          ))
        )}
      </div>

      <button className="reiniciar" onClick={reiniciarJogo}>
        Reiniciar
      </button>
    </div>
  );
}
