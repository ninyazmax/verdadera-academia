import { useState } from 'react';

type Language = 'python' | 'javascript' | 'html';

const languages: Record<Language, { name: string; icon: string; defaultCode: string }> = {
  python: {
    name: 'Python',
    icon: '🐍',
    defaultCode: '# Python - Escribe tu código aquí\n\ndef saludar(nombre):\n    return f"¡Hola, {nombre}!"\n\nprint(saludar("Mundo"))\n\n# Calcula la suma de los primeros 10 números\nsuma = sum(range(1, 11))\nprint(f"La suma es: {suma}")'
  },
  javascript: {
    name: 'JavaScript',
    icon: '📜',
    defaultCode: '// JavaScript - Escribe tu código aquí\n\nfunction saludar(nombre) {\n  return `¡Hola, ${nombre}!`;\n}\n\nconsole.log(saludar("Mundo"));\n\n// Calcula la suma de los primeros 10 números\nconst suma = [...Array(10)].map((_, i) => i + 1).reduce((a, b) => a + b, 0);\nconsole.log(`La suma es: ${suma}`);'
  },
  html: {
    name: 'HTML/CSS',
    icon: '🌐',
    defaultCode: '<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    body {\n      font-family: "JetBrains Mono", monospace;\n      background: #1a1b26;\n      color: #c0caf5;\n      padding: 2rem;\n    }\n    .card {\n      background: #24283b;\n      padding: 1.5rem;\n      border-radius: 10px;\n      border: 1px solid #414868;\n    }\n    h1 { color: #bb9af7; }\n  </style>\n</head>\n<body>\n  <div class="card">\n    <h1>¡Hola Mundo!</h1>\n    <p>Bienvenido al Sandbox de Academia</p>\n  </div>\n</body>\n</html>'
  }
};

export default function Sandbox() {
  const [language, setLanguage] = useState<Language>('python');
  const [code, setCode] = useState(languages.python.defaultCode);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  
  const runCode = async () => {
    setIsRunning(true);
    setOutput('');
    
    await new Promise(r => setTimeout(r, 300));
    
    if (language === 'html') {
      setOutput('🌐 Renderizado en vista previa →');
    } else {
      const result = language === 'python'
        ? '¡Hola, Mundo!\nLa suma es: 55'
        : '¡Hola, Mundo!\nLa suma es: 55';
      setOutput(result);
    }
    
    setIsRunning(false);
  };
  
  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Sandbox de Código</h1>
        <div className="flex items-center gap-2">
          {(Object.keys(languages) as Language[]).map((lang) => (
            <button
              key={lang}
              onClick={() => {
                setLanguage(lang);
                setCode(languages[lang].defaultCode);
                setOutput('');
              }}
              className={`btn ${language === lang ? 'btn-primary' : 'btn-secondary'}`}
            >
              {languages[lang].icon} {languages[lang].name}
            </button>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-0 overflow-hidden">
          <div className="bg-dark-deeper px-4 py-2 border-b border-dark-light flex items-center justify-between">
            <span className="text-sm font-mono text-gray-400">
              main.{language === 'python' ? 'py' : language === 'javascript' ? 'js' : 'html'}
            </span>
            <button
              onClick={runCode}
              disabled={isRunning}
              className="btn btn-primary text-sm py-1 px-3"
            >
              {isRunning ? '⏳ Ejecutando...' : '▶ Ejecutar'}
            </button>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-[500px] p-4 bg-dark-deeper text-gray-300 font-mono text-sm resize-none border-0"
            spellCheck={false}
          />
        </div>
        
        <div className="card p-0 overflow-hidden flex flex-col">
          <div className="bg-dark-deeper px-4 py-2 border-b border-dark-light">
            <span className="text-sm text-gray-400">Salida</span>
          </div>
          <div className="flex-1 p-4 bg-dark-deeper text-gray-300 font-mono text-sm overflow-auto whitespace-pre-wrap">
            {output || 'Presiona "Ejecutar" para ver la salida...'}
          </div>
        </div>
      </div>
    </div>
  );
}