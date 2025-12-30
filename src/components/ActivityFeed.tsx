import React from 'react';
import { motion } from 'framer-motion';

const ActivityFeed: React.FC = () => {
  const activities = [
    {
      id: 1,
      type: 'project',
      action: 'a créé',
      target: 'Nouveau court-métrage',
      time: 'Il y a 2h',
      icon: '📝',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      id: 2,
      type: 'storyboard',
      action: 'a ajouté',
      target: '5 scènes au storyboard',
      time: 'Il y a 4h',
      icon: '🎬',
      color: 'from-purple-500 to-pink-500',
    },
    {
      id: 3,
      type: 'script',
      action: 'a terminé',
      target: 'le scénario "Séquence d\'ouverture"',
      time: 'Il y a 6h',
      icon: '✍️',
      color: 'from-teal-500 to-emerald-500',
    },
    {
      id: 4,
      type: 'badge',
      action: 'a obtenu',
      target: 'le badge "Scénariste"',
      time: 'Il y a 1j',
      icon: '🏆',
      color: 'from-yellow-500 to-orange-500',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-2xl"
    >
      <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <span className="text-2xl">📊</span>
        Activité récente
      </h2>

      <div className="space-y-4">
        {activities.map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
            className="flex items-start gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-300 cursor-pointer group"
          >
            <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${activity.color} flex items-center justify-center text-lg flex-shrink-0 shadow-lg`}>
              {activity.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-gray-300 text-sm">
                <span className="text-white font-semibold">Vous</span>{' '}
                <span className="text-gray-400">{activity.action}</span>{' '}
                <span className="text-cyan-400 group-hover:text-cyan-300 transition-colors">{activity.target}</span>
              </p>
              <p className="text-gray-500 text-xs mt-1">{activity.time}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-full mt-6 px-4 py-2 bg-white/10 hover:bg-white/20 text-gray-300 rounded-lg font-medium text-sm transition-all duration-300"
      >
        Voir toute l'activité
      </motion.button>
    </motion.div>
  );
};

export default ActivityFeed;
