import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Logo from '../components/Logo';

function Register() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [vinculo, setVinculo] = useState('independente');
  const [ongName, setOngName] = useState('');
  
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    if (!nome || !email || !password) {
      alert("Preencha todos os campos obrigatórios!");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      alert("E-mail inválido!");
      return;
    }
    if (password.length < 6) {
      alert("A senha deve ter pelo menos 6 caracteres!");
      return;
    }
    if (vinculo === 'ong' && !ongName) {
      alert("O nome da ONG é obrigatório!");
      return;
    }
    
    // Simulated auth registration
    const users = JSON.parse(localStorage.getItem("nlwUsers")) || [];
    const userExists = users.some(u => u.email === email);
    
    if (userExists) {
      alert("Este e-mail já está cadastrado!");
      return;
    }

    const newUser = { email, password, nome, vinculo, ongName };
    users.push(newUser);
    localStorage.setItem("nlwUsers", JSON.stringify(users));

    // Log the user in immediately
    localStorage.setItem("nlwAuth", JSON.stringify(newUser));
    alert("Cadastro realizado com sucesso!");
    navigate('/dashboard');
  };

  return (
    <div className="auth-container">
      <header>
        <Logo />
      </header>
      <form className="auth-form" onSubmit={handleRegister}>
        <h2>Cadastro</h2>
        
        <div className="input-group">
          <label htmlFor="nome">Nome</label>
          <input 
            type="text" 
            id="nome"
            value={nome} 
            onChange={(e) => setNome(e.target.value)} 
            placeholder="Seu nome"
          />
        </div>

        <div className="input-group">
          <label htmlFor="email">E-mail</label>
          <input 
            type="email" 
            id="email"
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="Seu e-mail"
          />
        </div>

        <div className="input-group">
          <label htmlFor="password">Senha</label>
          <input 
            type="password" 
            id="password"
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            placeholder="Sua senha (mín. 6 caracteres)"
          />
        </div>

        <div className="input-group">
          <label>Vínculo</label>
          <div className="radio-group">
            <label>
              <input 
                type="radio" 
                name="vinculo" 
                value="independente" 
                checked={vinculo === 'independente'}
                onChange={() => setVinculo('independente')}
              />
              Protetor Independente
            </label>
            <label>
              <input 
                type="radio" 
                name="vinculo" 
                value="ong" 
                checked={vinculo === 'ong'}
                onChange={() => setVinculo('ong')}
              />
              ONG
            </label>
          </div>
        </div>

        {vinculo === 'ong' && (
          <div className="input-group">
            <label htmlFor="ongName">Nome da ONG</label>
            <input 
              type="text" 
              id="ongName"
              value={ongName} 
              onChange={(e) => setOngName(e.target.value)} 
              placeholder="Nome da sua ONG"
            />
          </div>
        )}

        <button type="submit" className="auth-button">Cadastrar</button>
        <div className="auth-links">
          <Link to="/">Já tem uma conta? Faça login</Link>
        </div>
      </form>
    </div>
  );
}

export default Register;
