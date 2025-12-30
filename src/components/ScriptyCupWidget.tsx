import React from 'react';
import { motion } from 'framer-motion';

const ScriptyCupWidget: React.FC = () => {
  const userStats = {
    points: 2847,
    level: 5,
    rank: 12,
    badges: 8,
  };

  const recentBadges = [
    { name: 'Scénariste', icon: '✍️', color: 'from-yellow-400 to-orange-500' },
    { name: 'Storyboarder', icon: '🎨', color: 'from-pink-400 to-purple-500' },
    { name: 'Productif', icon: '⚡', color: 'from-cyan-400 to-blue-500' },
  ];

  const leaderboard = [
    { rank: 1, name: 'Alex M.', points: 5420, isCurrent: false },
    { rank: 2, name: 'Sarah L.', points: 4890, isCurrent: false },
    { rank: 3, name: 'Vous', points: 2847, isCurrent: true },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-2xl"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="text-2xl">🏆</span>
          ScriptyCup
        </h2>
        <div className="px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full text-black text-xs font-bold">
          Niveau {userStats.level}
        </div>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-gray-300 text-sm">Vos points</span>
          <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            {userStats.points.toLocaleString()}
          </span>
        </div>
        <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '65%' }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"
          />
        </div>
        <p className="text-gray-400 text-xs mt-1">650 points jusqu'au niveau suivant</p>
      </div>

      <div className="mb-6">
        <h3 className="text-white font-semibold mb-3 text-sm">Badges récents</h3>
        <div className="flex gap-2">
          {recentBadges.map((badge, index) => (
            <motion.div
              key={badge.name}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className={`w-12 h-12 rounded-xl bg-gradient-to-br ${badge.color} flex items-center justify-center text-xl shadow-lg cursor-pointer`}
              title={badge.name}
            />
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-white font-semibold mb-3 text-sm">Classement</h3>
        <div className="space-y-2">
          {leaderboard.map((entry, index) => (
            <motion.div
              key={entry.rank}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
              className={`flex items-center justify-between p-2 rounded-lg ${
                entry.isCurrent
                  ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/50'
                  : 'bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-gray-400 text-sm w-6">#{entry.rank}</span>
                <span className={`text-sm ${entry.isCurrent ? 'text-cyan-400 font-semibold' : 'text-gray-300'}`}>
                  {entry.name}
                </span>
              </div>
              <span className="text-gray-400 text-sm">{entry.points.toLocaleString()} pts</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ScriptyCupWidget;
