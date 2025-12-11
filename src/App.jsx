import { useState } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, ABI } from "./config";

function App() {
  const [account, setAccount] = useState(null);
  const [result, setResult] = useState("");
  const [history, setHistory] = useState([]);

  async function connectWallet() {
    if (!window.ethereum) {
      alert("Установите MetaMask");
      return;
    }
    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });
    setAccount(accounts[0]);
  }

  async function play(move) {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);

      const tx = await contract.play(move);
      await tx.wait();

      const last = await contract.getLastGame(account);

      setHistory((prev) => [...prev, last]);

      setResult(
        `Вы выбрали: ${["Камень", "Бумага", "Ножницы"][move]}, ` +
        `Контракт выбрал: ${["Камень", "Бумага", "Ножницы"][last.contractMove]}, ` +
        `Вы ${last.playerWon ? "выиграли" : "проиграли"}`
      );
    } catch (err) {
      console.error(err);
      setResult("Ошибка транзакции");
    }
  }

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h1>Rock-Paper-Scissors</h1>

      {!account && (
        <button onClick={connectWallet}>Подключить MetaMask</button>
      )}

      {account && <p>Кошелёк: {account}</p>}

      <h2>Выберите жест</h2>
      <button onClick={() => play(0)}>Камень</button>
      <button onClick={() => play(1)}>Бумага</button>
      <button onClick={() => play(2)}>Ножницы</button>

      <h2>Результат:</h2>
      <p>{result}</p>

      <h2>История игр:</h2>
      {history.map((item, i) => (
        <div key={i}>
          <p>
            Вы: {["Камень", "Бумага", "Ножницы"][item.playerMove]} |
            Контракт: {["Камень", "Бумага", "Ножницы"][item.contractMove]} |
            {item.playerWon ? "Победа" : "Проигрыш"}
          </p>
        </div>
      ))}
    </div>
  );
}

export default App;
