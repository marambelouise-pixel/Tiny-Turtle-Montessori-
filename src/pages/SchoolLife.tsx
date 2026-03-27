import { motion } from 'motion/react';
import { Sun, Music, Palette, Activity } from 'lucide-react';

export default function SchoolLife() {
  return (
    <div className="pt-24 min-h-screen bg-stone-50">
      {/* Header */}
      <section className="py-20 bg-stone-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-serif font-bold mb-6"
          >
            School Life
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-stone-300 max-w-2xl mx-auto font-light"
          >
            A holistic environment where character, creativity, and community flourish.
          </motion.p>
        </div>
      </section>

      {/* Daily Routine */}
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
              <h2 className="text-4xl font-serif font-bold text-stone-900 mb-6">A Day at Tiny Turtle</h2>
              <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                Our daily routine is carefully structured to provide a balance of focused learning, creative expression, and physical activity. We believe that a predictable rhythm helps children feel secure and confident in their environment.
              </p>
              <ul className="space-y-4 text-stone-600">
                <li className="flex items-start gap-3">
                  <Sun className="h-6 w-6 text-amber-500 shrink-0 mt-0.5" />
                  <span><strong>Morning Work Cycle:</strong> Uninterrupted time for self-directed learning with Montessori materials.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Activity className="h-6 w-6 text-amber-500 shrink-0 mt-0.5" />
                  <span><strong>Outdoor Exploration:</strong> Structured and unstructured play in our expansive gardens.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Palette className="h-6 w-6 text-amber-500 shrink-0 mt-0.5" />
                  <span><strong>Creative Arts:</strong> Dedicated time for music, art, and dramatic expression.</span>
                </li>
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl relative">
                <img
                  src="https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=1000&auto=format&fit=crop"
                  alt="Children playing"
                  className="object-cover w-full h-full"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Extracurriculars */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-6">Beyond the Classroom</h2>
            <p className="text-stone-600 text-lg max-w-2xl mx-auto">
              We offer a rich array of extracurricular activities designed to develop well-rounded individuals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Music & Movement',
                image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?q=80&w=600&auto=format&fit=crop',
                description: 'Fostering rhythm, coordination, and a love for musical expression.',
              },
              {
                title: 'Visual Arts',
                image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=600&auto=format&fit=crop',
                description: 'Exploring various mediums to encourage creativity and fine motor skills.',
              },
              {
                title: 'Sports & Athletics',
                image: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?q=80&w=600&auto=format&fit=crop',
                description: 'Building teamwork, physical fitness, and sportsmanship.',
              },
            ].map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img
                    src={activity.image}
                    alt={activity.title}
                    className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 to-transparent opacity-80" />
                  <div className="absolute bottom-0 left-0 p-6">
                    <h3 className="text-2xl font-serif font-bold text-white mb-2">{activity.title}</h3>
                    <p className="text-stone-200 text-sm">{activity.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
