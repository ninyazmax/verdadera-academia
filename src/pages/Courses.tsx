import { Link, useSearchParams } from 'react-router-dom';
import { useUserStore } from '../stores/userStore';

const courseData = {
  intro: {
    title: 'Introducción a la Programación',
    description: 'Aprende los conceptos básicos de la programación',
    levels: [
      { number: 1, title: 'Hola Mundo', xp: 50 },
      { number: 2, title: 'Variables', xp: 75 },
      { number: 3, title: 'Condicionales', xp: 100 },
      { number: 4, title: 'Bucles', xp: 100 },
      { number: 5, title: 'Funciones', xp: 150 },
    ]
  },
  python: {
    title: 'Python',
    description: 'El lenguaje más versátil y popular',
    levels: [
      { number: 1, title: 'Sintaxis Básica', xp: 50 },
      { number: 2, title: 'Tipos de Datos', xp: 75 },
      { number: 3, title: 'Listas', xp: 100 },
      { number: 4, title: 'Diccionarios', xp: 100 },
      { number: 5, title: 'Funciones', xp: 150 },
    ]
  },
  web: {
    title: 'Desarrollo Web',
    description: 'Crea páginas web amazing',
    levels: [
      { number: 1, title: 'HTML Básico', xp: 50 },
      { number: 2, title: 'CSS Estilos', xp: 75 },
      { number: 3, title: 'Flexbox', xp: 100 },
      { number: 4, title: 'JavaScript', xp: 100 },
      { number: 5, title: 'DOM', xp: 150 },
    ]
  },
  database: {
    title: 'Bases de Datos',
    description: 'Domina SQL y bases de datos',
    levels: [
      { number: 1, title: 'SELECT', xp: 50 },
      { number: 2, title: 'WHERE', xp: 75 },
      { number: 3, title: 'JOIN', xp: 100 },
      { number: 4, title: 'GROUP BY', xp: 100 },
      { number: 5, title: 'Subqueries', xp: 150 },
    ]
  },
  ruby: {
    title: 'Ruby',
    description: 'El lenguaje hermoso',
    levels: [
      { number: 1, title: 'Sintaxis', xp: 50 },
      { number: 2, title: 'Símbolos', xp: 75 },
      { number: 3, title: 'Bloques', xp: 100 },
      { number: 4, title: 'Clases', xp: 100 },
      { number: 5, title: 'Módulos', xp: 150 },
    ]
  }
};

export default function Courses() {
  const [searchParams] = useSearchParams();
  const currentCourse = searchParams.get('course') || 'intro';
  const course = courseData[currentCourse as keyof typeof courseData] || courseData.intro;
  const { user } = useUserStore();
  
  const completedLevels = user?.completedLevels?.[currentCourse] || [];
  
  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <Link to="/courses" className="text-purple-400 hover:text-purple-300 mb-2 inline-flex items-center gap-2">
          ← Volver a cursos
        </Link>
        <h1 className="text-4xl font-bold mb-2">{course.title}</h1>
        <p className="text-gray-400 text-lg">{course.description}</p>
      </div>
      
      <div className="grid gap-4">
        {course.levels.map((level, index) => {
          const isCompleted = completedLevels.includes(level.number);
          return (
            <div
              key={level.number}
              className={`card flex items-center justify-between ${
                isCompleted ? 'border-green-500/50' : ''
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${
                  isCompleted 
                    ? 'bg-green-500/20 text-green-400' 
                    : 'bg-purple-500/20 text-purple-400'
                }`}>
                  {isCompleted ? '✓' : index + 1}
                </div>
                <div>
                  <h3 className="text-lg font-bold">{level.title}</h3>
                  <p className="text-gray-400 text-sm">+{level.xp} XP</p>
                </div>
              </div>
              
              <Link
                to={`/challenges?course=${currentCourse}&level=${level.number}`}
                className={`btn ${isCompleted ? 'btn-secondary' : 'btn-primary'}`}
              >
                {isCompleted ? 'Repetir' : 'Jugar'}
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}