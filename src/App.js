// App.jsx - Portfolio simple pour Nour El Eslem Ganzoui
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useNavigate } from "react-router-dom";

function Navbar({ isLoggedIn, onLogout }) {
  return (
    <nav style={{ padding: "10px", background: "#eee" }}>
      {isLoggedIn && (
        <>
          <Link to="/home">Accueil</Link> | <Link to="/projects">Projets</Link> | <Link to="/contact">Contact</Link> |{" "}
          <button onClick={onLogout}>Déconnexion</button>
        </>
      )}
    </nav>
  );
}

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      onLogin(true);
      navigate("/home");
    }
  };
  return (
    <div style={{ margin: 40 }}>
      <h2>Connexion</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} /><br />
        <input type="password" placeholder="Mot de passe" onChange={(e) => setPassword(e.target.value)} /><br />
        <button>Se connecter</button>
      </form>
    </div>
  );
}

function Home() {
  return (
    <div style={{ margin: 40 }}>
      <h1>Nour El Eslem Ganzoui</h1>
      <h3>Future Data Analyst</h3>
      <p>
        Étudiante en 3ᵉ année Informatique de Gestion à l’ISGB. Passionnée par l’analyse de données, Power BI, Excel et le
        développement web avec React et Python.
      </p>
      <p>
        <strong>Compétences :</strong> Power BI, Excel, C, Python, React, Trello, UML, Figma
      </p>
    </div>
  );
}

function Projects() {
  const projects = [
    { id: 1, name: "Allo Urgent", desc: "Site web de services d’urgence avec MySQL et UML." },
    { id: 2, name: "Pizza Pete’s", desc: "Application e-commerce MERN et mobile Flutter." },
  ];
  return (
    <div style={{ margin: 40 }}>
      <h2>Mes Projets</h2>
      <ul>
        {projects.map((p) => (
          <li key={p.id}>
            <strong>{p.name}</strong> — {p.desc}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Contact() {
  return (
    <div style={{ margin: 40 }}>
      <h2>Contact</h2>
      <p>Email : <a href="mailto:nourganzoui14@gmail.com">nourganzoui14@gmail.com</a></p>
      <p><a href="https://linkedin.com/in/nour-ganzoui-9a275638b">LinkedIn</a> | <a href="https://github.com/Nourganzoui">GitHub</a></p>
    </div>
  );
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <Router>
      <Navbar isLoggedIn={isLoggedIn} onLogout={() => setIsLoggedIn(false)} />
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login onLogin={setIsLoggedIn} />} />
        {isLoggedIn && (
          <>
            <Route path="/home" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </>
        )}
      </Routes>
    </Router>
  );
}



