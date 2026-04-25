import { useState, useEffect } from 'react';
import { getGlobalRanking } from '../lib/firebase';

export default function Leaderboard() {
  const [ranking, setRanking] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    async function loadRanking() {
      try {
        const data = await getGlobalRanking(20);
        setRanking(data);
      } catch (e) {
        console.log('Using local ranking');
        setRanking([]);
      } finally {
        setLoading(false);
      }
    }
    loadRanking();
  }, []);
  
  return (
    <div className="animate-fade-in">
      <h1 className="text-4xl font-bold mb-8">Clasificación Global</h1>
      
      {loading ? (
        <div className="card text-center py-12">
          <p className="text-gray-400">Cargando rankings...</p>
        </div>
      ) : ranking.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-400 mb-4">Aún no hay jugadores</p>
          <p className="text-sm text-gray-500">¡Sé el primero en conseguir XP!</p>
        </div>
      ) : (
        <div className="card overflow-hidden p-0">
          <table className="w-full">
            <thead className="bg-dark-deeper">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">#</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">Jugador</th>
                <th className="px-4 py-3 text-right text-sm font-medium text-gray-400">XP Total</th>
                <th className="px-4 py-3 text-right text-sm font-medium text-gray-400">Runs Perfectos</th>
              </tr>
            </thead>
            <tbody>
              {ranking.map((player, index) => (
                <tr key={index} className="border-t border-dark-light">
                  <td className="px-4 py-3">
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      index === 0 ? 'bg-yellow-500/20 text-yellow-400' :
                      index === 1 ? 'bg-gray-400/20 text-gray-300' :
                      index === 2 ? 'bg-orange-700/20 text-orange-400' :
                      'text-gray-400'
                    }`}>
                      {index + 1}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{player.userAvatar || '👤'}</span>
                      <span className="font-medium">{player.userName}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-gradient font-bold">{player.totalXP || 0}</span>
                  </td>
                  <td className="px-4 py-3 text-right text-gray-400">
                    {player.perfectRuns || 0}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}