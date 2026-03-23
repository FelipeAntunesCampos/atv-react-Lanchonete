import React from 'react';
import styles from "./Comanda.module.css";

// Recebemos 'props' como argumento da função
function Comanda(props) {
  // A lógica do reduce agora usa props.itens
  const valorTotal = props.itens.reduce((acc, item) => {
    return acc + (item.precoUnitario * item.quantidade);
  }, 0);
  const taxaServico = (valorTotal * 0.1)

  return (
    <>
      <div className={styles.recibo}>
        <div className={styles.cabecalho}>
          <h2>🧾 Resumo do Pedido</h2>
          <p>Mesa 04 - Atendente: João</p>
        </div>

        <ul className={styles.lista}>
          {/* Mapeamos os itens que vieram do App.jsx */}
          {props.itens.map((item) => {
            const subtotal = item.precoUnitario * item.quantidade;
            
            return (
              <li key={item.id} className={styles.itemLista}>
                <div className={styles.nomeQuantidade}>
                  <span>{item.quantidade}x</span>
                  <span>{item.nome}</span>
                </div>
                <span>R$ {subtotal.toFixed(2)}</span>
              </li>
            );
          })}
        </ul>
          
        <hr className={styles.linhaDivisoria} />
        <div className={styles.subtotal}>
          <span>taxas de servico:</span>
          <span className={styles.taxaServico}>R$ {taxaServico.toFixed(2)}</span>
        </div>
        <div className={styles.totalDiv}>
          <span>Total a Pagar:</span>
          <span className={styles.valorTotal}>R$ {valorTotal.toFixed(2)}</span>
        </div>
      </div>
    </>
  );
}

export default Comanda;