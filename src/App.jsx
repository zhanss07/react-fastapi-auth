
import { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("login");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function register(e) {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:8000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Регистрация успешна! Теперь войдите.");
        setPage("login");
      } else {
        setMessage(data.detail || "Ошибка регистрации");
      }
    } catch {
      setMessage("Сервер не работает");
    }
  }

  async function login(e) {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:8000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Добро пожаловать, " + (data.name || "пользователь") + "!");
      } else {
        setMessage(data.detail || "Неверный Email или пароль");
      }
    } catch {
      setMessage("Сервер не работает");
    }
  }

  return (
    <div className="page">
      <div className="card">
        <h1>{page === "login" ? "Вход" : "Регистрация"}</h1>
        <p>
          {page === "login"
            ? "Войдите в свой аккаунт"
            : "Создайте новый аккаунт"}
        </p>

        <form onSubmit={page === "login" ? login : register}>
          {page === "register" && (
            <input
              type="text"
              placeholder="Ваше имя"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">
            {page === "login" ? "Войти" : "Зарегистрироваться"}
          </button>
        </form>

        <div className="message">{message}</div>

        {page === "login" ? (
          <p>
            Нет аккаунта?{" "}
            <span onClick={() => { setPage("register"); setMessage(""); }}>
              Зарегистрироваться
            </span>
          </p>
        ) : (
          <p>
            Уже есть аккаунт?{" "}
            <span onClick={() => { setPage("login"); setMessage(""); }}>
              Войти
            </span>
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
