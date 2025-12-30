import React from 'react';
import { motion } from 'framer-motion';

interface Project {
  id: number;
  title: string;
  type: string;
  progress: number;
  lastUpdate: string;
  image: string;
}

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:border-cyan-500/50 transition-all duration-300 cursor-pointer group"
    >
      <div className="flex flex-col sm:flex-row gap-4">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="relative w-full sm:w-32 h-32 rounded-lg overflow-hidden flex-shrink-0"
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="text-white font-semibold text-lg mb-1 group-hover:text-cyan-400 transition-colors duration-300">
                {project.title}
              </h3>
              <span className="text-gray-400 text-sm">{project.type}</span>
            </div>
            <span className="text-gray-500 text-xs whitespace-nowrap ml-2">{project.lastUpdate}</span>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm">Progression</span>
              <span className="text-white font-semibold text-sm">{project.progress}%</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${project.progress}%` }}
                transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
