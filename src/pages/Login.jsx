import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Logo from '../components/Logo';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert("Preencha todos os campos!");
      return;
    }
    // Basic email validation
    if (!/\S+@\S+\.\S+/.test(email)) {
      alert("E-mail inválido!");
      return;
    }
    // Simulated auth check
    const users = JSON.parse(localStorage.getItem("nlwUsers")) || [];
    const foundUser = users.find(u => u.email === email && u.password === password);

    if (!foundUser) {
      alert("Usuário não encontrado ou senha incorreta. Por favor, verifique ou faça o cadastro.");
      return;
    }

    localStorage.setItem("nlwAuth", JSON.stringify(foundUser));
    navigate('/dashboard');
  };

  return (
    <div className="auth-container">
      <header>
        <Logo />
      </header>
      <form className="auth-form" onSubmit={handleLogin}>
        <h2>Login</h2>
        <div className="input-group">
          <label htmlFor="email">E-mail</label>
          <input 
            type="email" 
            id="email"
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="Digite seu e-mail"
          />
        </div>
        <div className="input-group">
          <label htmlFor="password">Senha</label>
          <input 
            type="password" 
            id="password"
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            placeholder="Digite sua senha"
          />
        </div>
        <button type="submit" className="auth-button">Entrar</button>
        <div className="auth-links">
          <Link to="/cadastro">Ainda não tem conta? Cadastre-se</Link>
        </div>
      </form>
    </div>
  );
}

export default Login;
