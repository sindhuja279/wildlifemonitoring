import { MainLayout } from '@/components/layout/MainLayout';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  TreePine, 
  Shield, 
  Mic2, 
  Eye,
  MapPin,
  Users,
  Building2
} from 'lucide-react';

const teamMembers = [
  { name: 'Tarun M. M.', role: 'Team Member' },
  { name: 'Shreya C. Y.', role: 'Team Member' },
  { name: 'Sindhuja Narasimhan', role: 'Team Member' },
  { name: 'Sinchana R.', role: 'Team Member' },
];

const collaborations = [
  {
    name: 'Bannerghatta National Park',
    description: 'Bioacoustics data collection partner',
    icon: TreePine,
  },
  {
    name: 'Bandipur Tiger Reserve',
    description: 'Pilot testing partner',
    icon: Shield,
  },
];

const features = [
  {
    icon: Mic2,
    title: 'Audio Detection',
    description: 'AI-powered detection of gunshots, chainsaws, and other threats',
  },
  {
    icon: Eye,
    title: 'Visual Analysis',
    description: 'YOLO-based wildlife and intruder detection',
  },
  {
    icon: MapPin,
    title: 'Real-time Tracking',
    description: 'GPS-enabled monitoring across forest zones',
  },
];

export default function About() {
  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <GraduationCap className="h-4 w-4" />
            Research Project
          </div>
          <h1 className="text-4xl lg:text-5xl font-serif font-medium text-foreground">
            ML BASED WILDLIFE MONITORING AND ANTI-POACHING SYSTEM
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Building an intelligent anti-poaching system using audio-visual detection 
            for real-time forest threat monitoring.
          </p>
        </motion.div>

        {/* Institution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-8 text-center"
        >
          <div className="flex justify-center mb-4">
            <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center">
              <Building2 className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h2 className="text-xl font-serif font-medium mb-2">
            Department of Computer Science & Engineering
          </h2>
          <p className="text-lg text-muted-foreground mb-1">
            B.M.S. College of Engineering
          </p>
          <p className="text-sm text-muted-foreground">
            Under the guidance of <span className="font-medium text-foreground">Assistant Professor Prameetha Pai</span>
          </p>
        </motion.div>

        {/* Mission */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="space-y-6"
        >
          <h2 className="text-2xl font-serif font-medium text-center">Our Mission</h2>
          <div className="glass-card p-8">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our project focuses on helping forest departments monitor threats like 
              <span className="text-foreground font-medium"> gunshots</span>, 
              <span className="text-foreground font-medium"> chainsaw activity</span>, 
              <span className="text-foreground font-medium"> vehicle intrusion</span>, and 
              <span className="text-foreground font-medium"> wildlife movements</span> through 
              real-time, low-cost edge intelligence deployed across protected forest areas.
            </p>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <h2 className="text-2xl font-serif font-medium text-center">Technology</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + index * 0.05 }}
                className="glass-card p-6 text-center"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-medium mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          <div className="flex items-center justify-center gap-3">
            <Users className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-serif font-medium">Team Members</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.35 + index * 0.05 }}
                className="glass-card p-6 text-center"
              >
                <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-serif text-primary">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <h3 className="font-medium text-sm">{member.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Collaborations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-6"
        >
          <h2 className="text-2xl font-serif font-medium text-center">Collaborations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {collaborations.map((collab, index) => (
              <motion.div
                key={collab.name}
                initial={{ opacity: 0, x: index === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45 + index * 0.1 }}
                className="glass-card p-6 flex items-start gap-4"
              >
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <collab.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium">{collab.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {collab.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Footer Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center py-8 border-t border-border"
        >
          <p className="text-lg font-serif italic text-muted-foreground">
            "Protecting wildlife through the power of artificial intelligence"
          </p>
        </motion.div>
      </div>
    </MainLayout>
  );
}
