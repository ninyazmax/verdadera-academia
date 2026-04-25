import { useUserStore } from '../stores/userStore';

const achievementsList = [
  { id: 'first_code', name: '¡Hola Mundo!', description: 'Escribe tu primer código', icon: '🌱' },
  { id: 'python_master', name: 'Maestro Python', description: 'Completa 5 niveles de Python', icon: '🐍' },
  { id: 'web_dev', name: 'Desarrollador Web', description: 'Completa 5 niveles de Web', icon: '🌐' },
  { id: 'db_expert', name: 'Experto en DB', description: 'Completa 5 niveles de Bases de Datos', icon: '🗄️' },
  { id: 'rubyist', name: 'Rubyist', description: 'Completa 5 niveles de Ruby', icon: '💎' },
  { id: 'perfectionist', name: 'Perfeccionista', description: 'Obtén 10/10 en un nivel', icon: '💯' },
  { id: 'streak_3', name: 'Racha', description: 'Completa 3 niveles seguidos', icon: '🔥' },
  { id: 'night_owl', name: 'Búho Nocturno', description: 'Estudia de noche', icon: '🦉' },
];

export default function Profile() {
  const { user } = useUserStore();
  
  const userAchievements = user?.achievements || [];
  const unlockedCount = userAchievements.length;
  
  return (
    <div className="animate-fade-in">
      <div className="card mb-8">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-5xl">
            {user?.avatar || '👤'}
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-1">{user?.name || 'Estudiante'}</h1>
            <p className="text-gray-400 mb-3">{user?.email || ''}</p>
            <div className="flex items-center gap-4">
              <div>
                <span className="text-2xl font-bold text-gradient">{user?.level || 1}</span>
                <span className="text-gray-400 text-sm ml-1">Nivel</span>
              </div>
              <div>
                <span className="text-2xl font-bold text-green-400">{user?.xp || 0}</span>
                <span className="text-gray-400 text-sm ml-1">XP</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <h2 className="text-2xl font-bold mb-4">Logros ({unlockedCount}/{achievementsList.length})</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {achievementsList.map((achievement) => {
          const isUnlocked = userAchievements.includes(achievement.id);
          return (
            <div
              key={achievement.id}
              className={`card p-4 text-center ${!isUnlocked ? 'opacity-50' : ''}`}
            >
              <div className="text-4xl mb-2">{achievement.icon}</div>
              <h3 className="font-bold mb-1">{achievement.name}</h3>
              <p className="text-gray-400 text-sm">{achievement.description}</p>
              {isUnlocked && <span className="badge badge-green mt-2">✓ Desbloqueado</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}