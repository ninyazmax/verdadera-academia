import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore, type User } from '../stores/userStore';
import { getUserFromFirestore, syncUserToFirestore } from '../lib/firebase';

const avatars = ['👤', '👨‍💻', '👩‍💻', '🧙', '🧙‍♀️', '🦸', '🦹‍♀️', '🧑‍💼', '👩‍🔬', '🤖', '🐱', '🐼', '🦊'];

const predefinedUsers: Record<string, User> = {
  'admin': { id: 'admin', name: 'Admin', email: 'admin@academia.local', avatar: '👨‍💻', xp: 9999, level: 10, achievements: [], completedCourses: [], completedLevels: {}, createdAt: new Date().toISOString(), lastSeen: new Date().toISOString() },
  'prof_steve': { id: 'prof_steve', name: 'Prof Steve', email: 'steve@academia.local', avatar: '👨‍🏫', xp: 5000, level: 5, achievements: ['first_code', 'python_master'], completedCourses: ['python'], completedLevels: { python: [1,2,3,4,5] }, createdAt: new Date().toISOString(), lastSeen: new Date().toISOString() },
  'steven': { id: 'steven', name: 'Steven', email: 'steven@academia.local', avatar: '🧙', xp: 3500, level: 4, achievements: ['first_code', 'python_master', 'web_dev'], completedCourses: ['python', 'web'], completedLevels: { python: [1,2,3,4,5], web: [1,2,3,4,5] }, createdAt: new Date().toISOString(), lastSeen: new Date().toISOString() },
  'owner': { id: 'owner', name: 'Owner', email: 'owner@academia.local', avatar: '👑', xp: 9999, level: 99, achievements: ['first_code', 'python_master', 'web_dev', 'db_expert', 'rubyist', 'perfectionist', 'streak_3'], completedCourses: ['intro', 'python', 'web', 'database', 'ruby'], completedLevels: { intro: [1,2,3,4,5], python: [1,2,3,4,5], web: [1,2,3,4,5], database: [1,2,3,4,5], ruby: [1,2,3,4,5] }, createdAt: new Date().toISOString(), lastSeen: new Date().toISOString() },
};

export default function Login() {
  const navigate = useNavigate();
  const { login } = useUserStore();
  const [username, setUsername] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const handleLogin = async () => {
    if (!username.trim()) {
      setError('Ingresa un nombre de usuario');
      return;
    }
    
    setIsLoading(true);
    setError('');
    
    const userId = username.toLowerCase().trim();
    
    if (predefinedUsers[userId]) {
      const user = predefinedUsers[userId];
      login(user);
      localStorage.setItem('currentUser', JSON.stringify(user));
      navigate('/');
      return;
    }
    
    try {
      const firestoreUser = await getUserFromFirestore(userId);
      
      if (firestoreUser) {
        login(firestoreUser as User);
        localStorage.setItem('currentUser', JSON.stringify(firestoreUser));
        navigate('/');
        return;
      }
      
      const newUser: User = {
        id: userId,
        name: username.trim(),
        email: `${userId}@academia.local`,
        avatar: avatars[Math.floor(Math.random() * avatars.length)],
        xp: 0,
        level: 1,
        achievements: [],
        completedCourses: [],
        completedLevels: {},
        createdAt: new Date().toISOString(),
        lastSeen: new Date().toISOString()
      };
      
      login(newUser);
      localStorage.setItem('currentUser', JSON.stringify(newUser));
      
      try {
        await syncUserToFirestore(newUser);
      } catch (e) {
        console.log('User created locally');
      }
      
      navigate('/');
    } catch (e) {
      setError('Error al iniciar sesión. Intenta de nuevo.');
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen bg-grid flex items-center justify-center p-4">
      <div className="card w-full max-w-md animate-slide-up">
        <div className="text-center mb-8">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-4xl mx-auto mb-4">
            🔮
          </div>
          <h1 className="text-3xl font-bold text-gradient">Academia</h1>
          <p className="text-gray-400 mt-2">Aprende a programar jugando</p>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Nombre de usuario</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              placeholder="Ingresa tu nombre..."
              className="input"
              autoFocus
            />
            {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
          </div>
          
          <button
            onClick={handleLogin}
            disabled={isLoading}
            className="btn btn-primary w-full"
          >
            {isLoading ? '⏳ Entrando...' : 'Comenzar ↓'}
          </button>
        </div>
        
        <div className="mt-6 pt-6 border-t border-dark-light">
          <p className="text-gray-400 text-sm text-center mb-3">Usuarios predefinidos:</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {Object.keys(predefinedUsers).map((name) => (
              <button
                key={name}
                onClick={() => setUsername(name)}
                className="badge hover:bg-purple-500/20 cursor-pointer transition-colors"
              >
                {predefinedUsers[name].avatar} {name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}