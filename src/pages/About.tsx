import { motion } from 'motion/react';
import { Target, Eye, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-24 min-h-screen bg-stone-50">
      {/* Header */}
      <section className="py-20 bg-stone-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-serif font-bold mb-6"
          >
            Our Heritage
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-stone-300 max-w-2xl mx-auto font-light"
          >
            A legacy of nurturing young minds and shaping the leaders of tomorrow in the heart of Borrowdale.
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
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
              <h2 className="text-4xl font-serif font-bold text-stone-900 mb-6">The Tiny Turtle Story</h2>
              <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                Founded over 15 years ago, Tiny Turtle Montessori began with a simple yet profound vision: to create an educational sanctuary where children are respected as individuals and guided to reach their full potential.
              </p>
              <p className="text-lg text-stone-600 leading-relaxed">
                What started as a small, passionate community of educators has grown into a premier preparatory school. We have remained steadfast in our commitment to the Montessori philosophy, blending time-tested traditions with innovative methodologies to prepare our students for the complexities of the modern world.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl relative">
                <img
                  src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1000&auto=format&fit=crop"
                  alt="School building"
                  className="object-cover w-full h-full"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-stone-50 p-12 rounded-3xl border border-stone-100"
            >
              <Target className="h-12 w-12 text-amber-600 mb-6" />
              <h3 className="text-3xl font-serif font-bold text-stone-900 mb-4">Our Mission</h3>
              <p className="text-lg text-stone-600 leading-relaxed">
                To provide a nurturing, stimulating, and inclusive Montessori environment that empowers children to become independent, confident, and compassionate lifelong learners.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-stone-50 p-12 rounded-3xl border border-stone-100"
            >
              <Eye className="h-12 w-12 text-amber-600 mb-6" />
              <h3 className="text-3xl font-serif font-bold text-stone-900 mb-4">Our Vision</h3>
              <p className="text-lg text-stone-600 leading-relaxed">
                To be the leading preparatory school in Zimbabwe, recognized for academic excellence, holistic character development, and a steadfast commitment to the Montessori methodology.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Meet Our Educators</h2>
            <p className="text-stone-400 text-lg max-w-2xl mx-auto">
              Our team of highly qualified, passionate professionals is dedicated to guiding your child's educational journey.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Eleanor Vance', role: 'Principal & Founder', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop' },
              { name: 'Michael Chang', role: 'Head of Academics', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop' },
              { name: 'Sarah Ndlovu', role: 'Early Childhood Director', img: 'https://images.unsplash.com/photo-1531123897727-8f129e1bf98c?q=80&w=400&auto=format&fit=crop' },
              { name: 'David Smith', role: 'Montessori Guide', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop' },
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-6 relative group">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-stone-900/20 group-hover:bg-transparent transition-colors duration-500" />
                </div>
                <h4 className="text-xl font-serif font-bold mb-1">{member.name}</h4>
                <p className="text-amber-500 text-sm font-medium">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
