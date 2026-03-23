import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Comanda from './components/Comanda.jsx'

function App() {
  // O array agora vive aqui no componente pai
  const pedidos = [
    { id: 1, nome: "Hambúrguer Gourmet", precoUnitario: 32.00, quantidade: 2 },
    { id: 2, nome: "Batata Rústica", precoUnitario: 18.50, quantidade: 1 },
    { id: 3, nome: "Suco Natural", precoUnitario: 9.00, quantidade: 2 },
    { id: 4, nome: "Pudim de Leite", precoUnitario: 12.00, quantidade: 1 },
  ];

  return (
    <div className="container-app">
      <Comanda itens={pedidos} />
    </div>
  )
}

export default App