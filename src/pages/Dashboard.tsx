import { useUserStore } from '../stores/userStore';

const courses = [
  { id: 'intro', name: 'Introducción', description: 'Aprende los fundamentos de la programación', icon: '🌱', color: 'green' },
  { id: 'python', name: 'Python', description: 'El lenguaje más versátil y popular', icon: '🐍', color: 'blue' },
  { id: 'web', name: 'Desarrollo Web', description: 'HTML, CSS, JavaScript', icon: '🌐', color: 'orange' },
  { id: 'database', name: 'Bases de Datos', description: 'SQL y bases de datos', icon: '🗄️', color: 'purple' },
  { id: 'ruby', name: 'Ruby', description: 'El lenguaje hermoso', icon: '💎', color: 'red' },
];

export default function Dashboard() {
  const { user } = useUserStore();
  
  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">
          ¡Bienvenido, <span className="text-gradient">{user?.name || 'Estudiante'}!</span>
        </h1>
        <p className="text-gray-400 text-lg">¿Qué aprenderás hoy?</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="col-span-full">
          <div className="card flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-1">Tu Progreso</h2>
              <p className="text-gray-400">Nivel {user?.level || 1} · {user?.xp || 0} XP</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold text-gradient">{user?.achievements?.length || 0}</div>
              <p className="text-gray-400 text-sm">Logros</p>
            </div>
          </div>
        </div>
        
        {courses.map((course) => (
          <a key={course.id} href={`/courses?course=${course.id}`} className="card group">
            <div className={`w-14 h-14 rounded-xl bg-${course.color}-500/20 flex items-center justify-center text-2xl mb-4`}>
              {course.icon}
            </div>
            <h3 className="text-xl font-bold mb-1 group-hover:text-purple-400 transition-colors">{course.name}</h3>
            <p className="text-gray-400 text-sm">{course.description}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="badge">Comenzar →</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}