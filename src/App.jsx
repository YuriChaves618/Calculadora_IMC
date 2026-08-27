import { useState } from 'react'
import './App.css'

function App() {
  const [Peso, setPeso] = useState('');
  const [Altura, setAltura] = useState('');
  const [Nome, setNome] = useState('');
  const [Resultado, setResultado] = useState(null);
  const [Classificacao, setClassificacao] = useState('');

  const calcularIMC = () => {
    const numeroPeso = parseFloat(Peso);
    const numeroAltura = parseFloat(Altura);
    let classificacao = "";

    if (numeroPeso > 0 && numeroAltura > 0) {
      const imc = numeroPeso / (numeroAltura * numeroAltura);
      setResultado(imc);

      if (imc < 18.5) {
        classificacao = "Baixo Peso";
      } else if (imc >= 18.5 && imc <= 24.9) {
        classificacao = "Peso Normal";
      } else if (imc >= 25 && imc <= 29.9) {
        classificacao = "Sobrepeso";
      } else if (imc >= 30 && imc <= 34.9) {
        classificacao = "Obesidade Grau I";
      } else if (imc >= 35 && imc <= 39.9) {
        classificacao = "Obesidade Grau II";
      } else if (imc >= 40) {
        classificacao = "Obesidade Grau III";
      }
      setClassificacao(classificacao);
    } else {
      alert("Por favor, insira valores válidos!");
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1> Calculadora IMC</h1>
      </header>

      <main className="main-container">
        <section className="calculator-card">
          <div className="form-group">
            <label htmlFor="nome">Nome</label>
            <input
              type="text"
              value={Nome}
              id="nome"
              placeholder="Digite seu nome"
              onChange={(evento) => setNome(evento.target.value)}
            />
          </div>

            <div className="saudacao">
              Olá, <strong>{Nome}</strong>! Seja bem-vindo(a).
            </div>
          

          <div className="form-group">
            <label htmlFor="peso">Peso (kg)</label>
            <input
              type="number"
              value={Peso}
              id="peso"
              placeholder="Ex: 82"
              onChange={(evento) => setPeso(evento.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="altura">Altura (m)</label>
            <input
              type="number"
              step="0.01"
              value={Altura}
              id="altura"
              placeholder="Ex: 1.80"
              onChange={(evento) => setAltura(evento.target.value)}
            />
          </div>

          <button className="calculo" onClick={calcularIMC}>
            Calcular
          </button>

          {Resultado && (
            <section className="Resultado">
              <h3>Resumo da Consulta</h3>
              <p><strong>Nome:</strong> {Nome || 'Não informado'}</p>
              <p><strong>Peso:</strong> {Peso} KG</p>
              <p><strong>Altura:</strong> {Altura} M</p>
              <p><strong>IMC:</strong> {Resultado.toFixed(2)}</p>
              <p><strong>Classificação:</strong> {Classificacao}</p>
            </section>
          )}
        </section>

        <section className="image-card">
          <img src= "https://play-lh.googleusercontent.com/7aSf0jBfThNoDvU-T3HHbs8CCg3rCxCzqS7YbxD4e3Eoaa8XjXawr3LMeMYfSsVHz0ZInio7IxB1Ejog7FKJqw" alt="Indicador de Classificação IMC" />
          <p>Indicador de Classificação IMC</p>
        </section>
      </main>
    </div>
  );
}
export default App;