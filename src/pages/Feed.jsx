import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';

const habitsConfig = [
  { name: 'agua', emoji: '💧', label: 'Água' },
  { name: 'racao', emoji: '🥣', label: 'Ração' },
  { name: 'pilulas', emoji: '💊', label: 'Pílulas' },
  { name: 'injecao', emoji: '💉', label: 'Injeção' },
  { name: 'limpeza', emoji: '🧹', label: 'Limpeza' },
  { name: 'brincadeiras', emoji: '🎾', label: 'Brincadeiras' },
];

function Feed() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const authData = JSON.parse(localStorage.getItem("nlwAuth")) || {};
    let userName = authData.nome;
    if (!userName && authData.email) {
      userName = authData.email.split('@')[0];
    }
    userName = userName || "Um protetor";

    const days = JSON.parse(localStorage.getItem("NLWSetup@days")) || [];
    const habitsData = JSON.parse(localStorage.getItem("NLWSetup@habits")) || {};

    const generatedPosts = days.map(day => {
      const completedHabits = habitsConfig.filter(h => 
        habitsData[h.name] && habitsData[h.name].includes(day)
      );
      
      return {
        day,
        userName,
        completedHabits
      };
    }).reverse();

    setPosts(generatedPosts);
  }, []);

  return (
    <div className="feed-container">
      <header className="feed-header">
        <Logo />
        <button onClick={() => navigate('/dashboard')} style={{borderColor: '#FDE047'}}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          <div>Voltar</div>
        </button>
      </header>
      
      <main className="feed-content">
        <h2>Feed de Atividades</h2>
        {posts.length === 0 ? (
          <p className="no-posts">Ainda não há atividades registradas.</p>
        ) : (
          posts.map(post => (
            <div key={post.day} className="feed-card">
              <div className="feed-card-header">
                <div className="avatar">🐾</div>
                <div className="user-info">
                  <strong>{post.userName}</strong>
                  <span>Atualizou as atividades do dia {post.day}</span>
                </div>
              </div>
              <div className="feed-card-body">
                {post.completedHabits.length > 0 ? (
                  <p>Cuidou das seguintes atividades:</p>
                ) : (
                  <p>Não marcou nenhuma atividade neste dia.</p>
                )}
                <ul className="feed-habits-list">
                  {post.completedHabits.map(h => (
                    <li key={h.name}>{h.emoji} {h.label}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))
        )}
      </main>
    </div>
  );
}

export default Feed;
