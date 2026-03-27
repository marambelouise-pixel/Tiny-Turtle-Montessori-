import { motion } from 'motion/react';
import { Lightbulb, BookOpen, Brain, Compass } from 'lucide-react';

export default function Academics() {
  return (
    <div className="pt-24 min-h-screen bg-stone-50">
      {/* Header */}
      <section className="py-20 bg-stone-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-serif font-bold mb-6"
          >
            Academic Excellence
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-stone-300 max-w-2xl mx-auto font-light"
          >
            Blending time-tested Montessori traditions with innovative, inquiry-based methodologies.
          </motion.p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <h2 className="text-4xl font-serif font-bold text-stone-900 mb-6">Our Philosophy</h2>
              <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                At Tiny Turtle, we believe that education is not merely the transmission of knowledge, but the ignition of curiosity. Our curriculum is meticulously designed to foster independence, critical thinking, and a profound love for learning.
              </p>
              <p className="text-lg text-stone-600 leading-relaxed">
                We integrate the core tenets of the Montessori method—respect for the child, the prepared environment, and auto-education—with contemporary pedagogical research to ensure our students are uniquely prepared for the challenges of high school and beyond.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 mt-8">
                  <img src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=600&auto=format&fit=crop" alt="Child learning" className="rounded-2xl object-cover w-full h-48 shadow-lg" referrerPolicy="no-referrer" />
                  <img src="https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=600&auto=format&fit=crop" alt="Classroom materials" className="rounded-2xl object-cover w-full h-64 shadow-lg" referrerPolicy="no-referrer" />
                </div>
                <div className="space-y-4">
                  <img src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=600&auto=format&fit=crop" alt="Books" className="rounded-2xl object-cover w-full h-64 shadow-lg" referrerPolicy="no-referrer" />
                  <img src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=600&auto=format&fit=crop" alt="Child writing" className="rounded-2xl object-cover w-full h-48 shadow-lg" referrerPolicy="no-referrer" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-6">Pillars of Learning</h2>
            <p className="text-stone-600 text-lg max-w-2xl mx-auto">
              Our curriculum is built upon four foundational pillars that guide our educational approach.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {[
              {
                icon: <Lightbulb className="h-10 w-10 text-amber-600" />,
                title: 'Inquiry-Based Learning',
                description: 'Encouraging students to ask questions, investigate, and discover answers through hands-on exploration and critical analysis.',
              },
              {
                icon: <Brain className="h-10 w-10 text-amber-600" />,
                title: 'Critical Thinking',
                description: 'Developing the ability to evaluate information objectively, solve complex problems, and articulate reasoned arguments.',
              },
              {
                icon: <Compass className="h-10 w-10 text-amber-600" />,
                title: 'Self-Directed Exploration',
                description: 'Empowering children to take ownership of their learning journey within a carefully structured and supportive environment.',
              },
              {
                icon: <BookOpen className="h-10 w-10 text-amber-600" />,
                title: 'High School Preparation',
                description: 'Equipping students with the academic rigor, organizational skills, and emotional intelligence required for future success.',
              },
            ].map((pillar, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-stone-50 p-10 rounded-3xl border border-stone-100 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="bg-white w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                  {pillar.icon}
                </div>
                <h3 className="text-2xl font-serif font-bold text-stone-900 mb-4">{pillar.title}</h3>
                <p className="text-stone-600 leading-relaxed">{pillar.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
