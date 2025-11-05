// App.js — Portfolio React amélioré
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useNavigate } from "react-router-dom";

// ---------------- Navbar ----------------
function Navbar({ isLoggedIn, onLogout }) {
  return (
    <nav style={styles.navbar}>
      {isLoggedIn && (
        <div style={styles.navContainer}>
          <h2 style={styles.logo}>Portfolio</h2>
          <div>
            <Link to="/home" style={styles.link}>Accueil</Link>
            <Link to="/projects" style={styles.link}>Projets</Link>
            <Link to="/contact" style={styles.link}>Contact</Link>
            <button style={styles.logoutBtn} onClick={onLogout}>Déconnexion</button>
          </div>
        </div>
      )}
    </nav>
  );
}

// ---------------- Page Login ----------------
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
    <div style={styles.page}>
      <h2>Connexion</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
          required
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          required
        />
        <button type="submit" style={styles.button}>Se connecter</button>
      </form>
    </div>
  );
}

// ---------------- Page Accueil ----------------
function Home() {
  return (
    <div style={styles.page}>
      <img
        src="https://via.placeholder.com/120"
        alt="Profil"
        style={styles.avatar}
      />
      <h1>Nour El Eslem Ganzoui</h1>
      <h3>Future Data Analyst</h3>
      <p>
        Étudiante en 3ᵉ année Informatique de Gestion à l’ISGB. Passionnée par
        l’analyse et la visualisation de données, le développement web et la
        gestion de projet agile.
      </p>

      <h4>🧠 Compétences clés</h4>
      <ul style={styles.skills}>
        <li>Analyse de données (Power BI, Excel)</li>
        <li>Développement web : React, Node.js, PHP</li>
        <li>Programmation : Python, C</li>
        <li>Modélisation : UML, Figma</li>
        <li>Gestion de projet : Trello, Scrum</li>
      </ul>
    </div>
  );
}

// ---------------- Page Projets ----------------
function Projects() {
  const projects = [
    {
      id: 1,
      title: "Allo Urgent",
      description:
        "Site web de services d’urgence (MySQL, UML, HTML/CSS, Trello). Conception, modélisation et développement collaboratif.",
    },
    {
      id: 2,
      title: "Pizza Pete’s",
      description:
        "Application e-commerce de vente de pizzas (MERN Stack + Flutter). Développement full-stack et expérience utilisateur fluide.",
    },
  ];

  return (
    <div style={styles.page}>
      <h2>Mes Projets</h2>
      {projects.map((p) => (
        <div key={p.id} style={styles.card}>
          <h3>{p.title}</h3>
          <p>{p.description}</p>
        </div>
      ))}
    </div>
  );
}

// ---------------- Page Contact ----------------
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message envoyé avec succès ✅");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div style={styles.page}>
      <h2>Contact</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          name="name"
          placeholder="Nom"
          value={form.name}
          onChange={handleChange}
          style={styles.input}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          style={styles.input}
          required
        />
        <textarea
          name="message"
          placeholder="Message"
          value={form.message}
          onChange={handleChange}
          style={{ ...styles.input, height: "100px" }}
          required
        />
        <button type="submit" style={styles.button}>Envoyer</button>
      </form>

      <p>Email : <a href="mailto:nourganzoui14@gmail.com">nourganzoui14@gmail.com</a></p>
      <p>
        <a href="https://linkedin.com/in/nour-ganzoui-9a275638b">LinkedIn</a> |
        <a href="https://github.com/Nourganzoui"> GitHub</a>
      </p>
    </div>
  );
}

// ---------------- Footer ----------------
function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© 2025 Nour El Eslem Ganzoui — Portfolio React</p>
    </footer>
  );
}

// ---------------- App principale ----------------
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
      {isLoggedIn && <Footer />}
    </Router>
  );
}

// ---------------- Styles ----------------
const styles = {
  navbar: {
    background: "#282c34",
    padding: "10px 20px",
    color: "white",
  },
  navContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  link: {
    color: "white",
    marginRight: 15,
    textDecoration: "none",
  },
  logoutBtn: {
    background: "#ff6666",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  logo: { margin: 0 },
  page: { padding: "40px", textAlign: "center" },
  form: { display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", width: "100%", maxWidth: "400px", margin: "auto" },
  input: { width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #ccc" },
  button: { background: "#007bff", color: "white", border: "none", padding: "10px 15px", borderRadius: "6px", cursor: "pointer" },
  avatar: { borderRadius: "50%", marginBottom: "20px" },
  card: { background: "#f9f9f9", margin: "10px auto", padding: "15px", maxWidth: "600px", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" },
  skills: { listStyle: "none", padding: 0 },
  footer: { background: "#282c34", color: "white", padding: "10px", marginTop: "30px" },
};



