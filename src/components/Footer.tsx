import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const footerLinks = {
    produit: ['Fonctionnalités', 'Tarifs', 'Roadmap', 'Changelog'],
    ressources: ['Documentation', 'Tutoriels', 'Blog', 'Support'],
    entreprise: ['À propos', 'Carrières', 'Contact', 'Presse'],
    légal: ['Mentions légales', 'CGU', 'Confidentialité', 'RGPD'],
  };

  const socialLinks = [
    { name: 'Twitter', icon: '🐦', href: '#' },
    { name: 'LinkedIn', icon: '💼', href: '#' },
    { name: 'Instagram', icon: '📷', href: '#' },
    { name: 'YouTube', icon: '▶️', href: '#' },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-black/40 backdrop-blur-xl border-t border-white/20 mt-16"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-8">
          <div className="col-span-2 md:col-span-1 lg:col-span-1">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3 mb-4"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-xl flex items-center justify-center">
                <span className="text-2xl">🎬</span>
              </div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                ScriptyVerse
              </h3>
            </motion.div>
            <p className="text-gray-400 text-sm mb-4">
              La plateforme de préproduction audiovisuelle nouvelle génération.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-xl hover:bg-gradient-to-br hover:from-cyan-500 hover:to-purple-500 transition-all duration-300 cursor-pointer"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: categoryIndex * 0.1 }}
            >
              <h4 className="text-white font-semibold mb-4 capitalize">{category}</h4>
              <ul className="space-y-2">
                {links.map((link, linkIndex) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: (categoryIndex * 0.1) + (linkIndex * 0.05) }}
                      whileHover={{ x: 5, color: '#40E0D0' }}
                      className="text-gray-400 text-sm hover:text-cyan-400 transition-colors duration-300 block"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center"
        >
          <p className="text-gray-400 text-sm mb-4 sm:mb-0">
            © 2024 ScriptyVerse. Tous droits réservés.
          </p>
          <div className="flex space-x-6 text-sm text-gray-400">
            <motion.a
              href="#"
              whileHover={{ color: '#40E0D0' }}
              className="hover:text-cyan-400 transition-colors duration-300"
            >
              Conditions
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ color: '#40E0D0' }}
              className="hover:text-cyan-400 transition-colors duration-300"
            >
              Confidentialité
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ color: '#40E0D0' }}
              className="hover:text-cyan-400 transition-colors duration-300"
            >
              Cookies
            </motion.a>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
