
import React from 'react';
import { motion } from 'framer-motion';
import { Target, TrendingUp, Video } from 'lucide-react';

const features = [
  {
    icon: Target,
    title: 'Sensibilités Sur-Mesure',
    description: 'Trouve les paramètres parfaits pour Free Fire, Fortnite et PUBG selon ton style de jeu.',
    featured: false
  },
  {
    icon: TrendingUp,
    title: 'Coach Stratégique',
    description: 'Analyse tes rotations, trouve les meilleurs spots de loot et prends l\'avantage sur tes adversaires.',
    featured: false
  },
  {
    icon: Video,
    title: 'Booste ton Contenu',
    description: 'En panne d\'inspiration ? L\'IA te génère des scripts percutants pour tes vidéos YouTube et tes streams.',
    featured: true
  }
];

const ArsenalSection = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary glow-blue-text">
            Ton arsenal de gaming
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Des outils puissants pour élever ton niveau de jeu et ton contenu
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* First two cards side by side */}
          {features.slice(0, 2).map((feature, index) => (
            <motion.div
              key={index}
              className="bg-card border-glow rounded-2xl p-8 transition-gaming hover:-translate-y-2 hover:glow-blue group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-all duration-300">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h3 className="text-2xl font-semibold mb-3 text-card-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}

          {/* Featured card full width */}
          <motion.div
            className="md:col-span-2 bg-gradient-to-br from-card to-card/50 border-2 border-primary/50 rounded-2xl p-10 transition-gaming hover:-translate-y-2 hover:glow-blue group relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {/* Featured Badge */}
            <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
              Populaire
            </div>

            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="p-4 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-all duration-300">
                <Video className="w-10 h-10 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-3xl font-semibold mb-4 text-card-foreground">
                  {features[2].title}
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
                  {features[2].description}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ArsenalSection;
