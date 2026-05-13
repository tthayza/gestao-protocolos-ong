import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';

const habitsConfig = [
  { name: 'agua', emoji: '💧' },
  { name: 'racao', emoji: '🥣' },
  { name: 'pilulas', emoji: '💊' },
  { name: 'injecao', emoji: '💉' },
  { name: 'limpeza', emoji: '🧹' },
  { name: 'brincadeiras', emoji: '🎾' },
];

function Dashboard() {
  const [habitsData, setHabitsData] = useState({});
  const [days, setDays] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Carregar dados iniciais do localStorage para manter compatibilidade
    const data = JSON.parse(localStorage.getItem("NLWSetup@habits")) || {};
    setHabitsData(data);

    // Extrair todos os dias únicos dos dados salvos
    const allDates = new Set();
    Object.values(data).forEach(dates => {
      if (Array.isArray(dates)) {
        dates.forEach(d => allDates.add(d));
      }
    });
    
    // Tentar carregar dias vazios salvos anteriormente (se houver)
    const savedDays = JSON.parse(localStorage.getItem("NLWSetup@days")) || [];
    savedDays.forEach(d => allDates.add(d));

    // Ordenar os dias de forma simples (como string)
    const sortedDays = Array.from(allDates).sort();
    setDays(sortedDays);
  }, []);

  const addDay = () => {
    const today = new Date().toLocaleDateString("pt-br").slice(0, -5);
    
    if (days.includes(today)) {
      alert("OPS! Esse dia já foi incluso 🤔");
      return;
    }
    
    alert("Dia adicionado com sucesso 🎉");
    const newDays = [...days, today];
    setDays(newDays);
    localStorage.setItem("NLWSetup@days", JSON.stringify(newDays));
  };

  const toggleHabit = (habitName, day) => {
    setHabitsData(prev => {
      const habitDates = prev[habitName] || [];
      let newDates;
      
      if (habitDates.includes(day)) {
        newDates = habitDates.filter(d => d !== day);
      } else {
        newDates = [...habitDates, day];
      }
      
      const newData = { ...prev, [habitName]: newDates };
      localStorage.setItem("NLWSetup@habits", JSON.stringify(newData));
      return newData;
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("nlwAuth");
    navigate("/");
  };

  return (
    <>
      <header>
        <Logo />
        <div style={{display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center'}}>
          <button onClick={addDay}>
            <img src="/assets/plus.svg" alt="Sinal de soma" />
            <div>Registrar meu dia</div>
          </button>
          <button onClick={() => navigate('/feed')} style={{borderColor: '#FACC15'}}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="3" y1="9" x2="21" y2="9"></line>
              <line x1="9" y1="21" x2="9" y2="9"></line>
            </svg>
            <div>Feed</div>
          </button>
          <button onClick={handleLogout} style={{borderColor: '#FDE047'}}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
            <div>Sair</div>
          </button>
        </div>
      </header>

      <form id="form-habits" onSubmit={(e) => e.preventDefault()}>
        <div className="habits">
          {habitsConfig.map(habit => (
            <div className="habit" data-name={habit.name} key={habit.name}>
              {habit.emoji}
            </div>
          ))}
        </div>

        <div className="days">
          {days.map(day => (
            <div className="day" key={day}>
              <div>{day}</div>
              {habitsConfig.map(habit => (
                <input 
                  type="checkbox" 
                  key={`${habit.name}-${day}`} 
                  checked={habitsData[habit.name]?.includes(day) || false}
                  onChange={() => toggleHabit(habit.name, day)}
                />
              ))}
            </div>
          ))}
        </div>
      </form>
    </>
  );
}

export default Dashboard;
