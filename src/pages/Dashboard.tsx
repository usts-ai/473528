import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatsCard from '../components/StatsCard';
import ProjectCard from '../components/ProjectCard';
import StoryboardCard from '../components/StoryboardCard';
import ScriptyCupWidget from '../components/ScriptyCupWidget';
import ActivityFeed from '../components/ActivityFeed';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'projects' | 'storyboards' | 'planning'>('projects');

  const stats = [
    { title: 'Projets actifs', value: '12', icon: '📝', change: '+3', color: 'from-blue-500 to-cyan-500' },
    { title: 'Scénarios écrits', value: '47', icon: '✍️', change: '+8', color: 'from-purple-500 to-pink-500' },
    { title: 'Storyboards créés', value: '23', icon: '🎬', change: '+5', color: 'from-teal-500 to-emerald-500' },
    { title: 'Jours de tournage', value: '156', icon: '📅', change: '+12', color: 'from-orange-500 to-red-500' },
  ];

  const projects = [
    {
      id: 1,
      title: 'Nouveau court-métrage',
      type: 'Court-métrage',
      progress: 75,
      lastUpdate: 'Il y a 2 heures',
      image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=300&fit=crop',
    },
    {
      id: 2,
      title: 'Série documentaire',
      type: 'Documentaire',
      progress: 45,
      lastUpdate: 'Il y a 5 heures',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244b32a?w=400&h=300&fit=crop',
    },
    {
      id: 3,
      title: 'Publicité automobile',
      type: 'Publicité',
      progress: 90,
      lastUpdate: 'Il y a 1 jour',
      image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=300&fit=crop',
    },
    {
      id: 4,
      title: 'Clip musical',
      type: 'Clip',
      progress: 30,
      lastUpdate: 'Il y a 2 jours',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop',
    },
  ];

  const storyboards = [
    {
      id: 1,
      title: 'Séquence d\'ouverture',
      scenes: 12,
      thumbnail: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=400&h=300&fit=crop',
    },
    {
      id: 2,
      title: 'Scène d\'action',
      scenes: 8,
      thumbnail: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=300&fit=crop',
    },
    {
      id: 3,
      title: 'Dialogue principal',
      scenes: 15,
      thumbnail: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=300&fit=crop',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2">
            Bienvenue sur ScriptyVerse
          </h1>
          <p className="text-lg text-gray-300">
            Votre espace de travail pour la préproduction audiovisuelle
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8"
        >
          {stats.map((stat, index) => (
            <StatsCard key={index} {...stat} index={index} />
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-2xl">
              <div className="flex flex-wrap gap-2 mb-6">
                {(['projects', 'storyboards', 'planning'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                      activeTab === tab
                        ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg'
                        : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                  >
                    {tab === 'projects' && 'Projets'}
                    {tab === 'storyboards' && 'Storyboards'}
                    {tab === 'planning' && 'Planning'}
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                {activeTab === 'projects' &&
                  projects.map((project, index) => (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <ProjectCard project={project} />
                    </motion.div>
                  ))}

                {activeTab === 'storyboards' &&
                  storyboards.map((storyboard, index) => (
                    <motion.div
                      key={storyboard.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <StoryboardCard storyboard={storyboard} />
                    </motion.div>
                  ))}

                {activeTab === 'planning' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    className="text-center py-12 text-gray-300"
                  >
                    <div className="text-6xl mb-4">📅</div>
                    <p className="text-xl">Module de planning en développement</p>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>

          <div className="space-y-6">
            <ScriptyCupWidget />
            <ActivityFeed />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
