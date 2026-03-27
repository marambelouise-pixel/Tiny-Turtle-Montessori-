import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { motion } from 'motion/react';
import { ArrowRight, Star, BookOpen, Users, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import PanoramicSphere from '../components/PanoramicSphere';

// Using a high-quality placeholder panorama
const PANORAMA_URL = 'https://images.unsplash.com/photo-1584697964190-7383cbee8277?q=80&w=2000&auto=format&fit=crop';

const testimonials = [
  {
    name: 'Sarah M.',
    role: 'Parent of a 4-year-old',
    content: "Tiny Turtle has been a blessing for our family. The Montessori approach has nurtured our daughter's independence and love for learning in ways we never imagined.",
    rating: 5,
  },
  {
    name: 'David K.',
    role: 'Parent of a 6-year-old',
    content: "The environment is so serene and the teachers are incredibly dedicated. Our son is more than prepared for primary school thanks to the solid foundation built here.",
    rating: 5,
  },
  {
    name: 'Grace T.',
    role: 'Parent of a 3-year-old',
    content: "From the beautiful facilities to the warm, welcoming staff, every detail is thoughtfully designed to support child development. Highly recommended!",
    rating: 5,
  },
];

const features = [
  {
    icon: <BookOpen className="h-8 w-8 text-amber-600" />,
    title: 'Montessori Curriculum',
    description: 'Child-centered learning fostering independence and critical thinking.',
  },
  {
    icon: <Users className="h-8 w-8 text-amber-600" />,
    title: 'Experienced Educators',
    description: 'Over 15 years of excellence with highly trained, passionate teachers.',
  },
  {
    icon: <Heart className="h-8 w-8 text-amber-600" />,
    title: 'Nurturing Environment',
    description: 'A safe, serene space in Borrowdale designed for holistic growth.',
  },
];

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section with 3D Background */}
      <section className="relative h-screen w-full overflow-hidden bg-stone-900">
        <div className="absolute inset-0 z-0">
          <Canvas camera={{ position: [0, 0, 0.1] }}>
            <Suspense fallback={null}>
              <PanoramicSphere textureUrl={PANORAMA_URL} />
              <Environment preset="sunset" />
            </Suspense>
            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
          </Canvas>
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-stone-900/60 z-10" />
        </div>

        <div className="relative z-20 h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="max-w-4xl"
          >
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
              Inspiring Young Minds for <span className="text-amber-500 italic">Lifelong Success</span>
            </h1>
            <p className="text-xl md:text-2xl text-stone-200 mb-10 max-w-2xl mx-auto font-light">
              A premier Montessori preparatory school in Borrowdale, Harare, nurturing curiosity and character for over 15 years.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/admissions"
                className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full text-lg font-medium transition-all shadow-lg hover:shadow-xl flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                Apply Now <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/about"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full text-lg font-medium transition-all w-full sm:w-auto justify-center flex"
              >
                Discover Our Story
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Welcome / Features Section */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-amber-600 font-semibold tracking-wider uppercase text-sm mb-3"
            >
              Welcome to Tiny Turtle
            </motion.h2>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-6"
            >
              15+ Years of Educational Excellence
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-stone-600 leading-relaxed"
            >
              We believe that every child is a unique individual with boundless potential. Our carefully prepared environment and dedicated educators guide children to discover their passions and develop a lifelong love for learning.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="bg-white p-10 rounded-2xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow"
              >
                <div className="bg-amber-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-serif font-bold text-stone-900 mb-3">{feature.title}</h4>
                <p className="text-stone-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Image / Content Split Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2 relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1000&auto=format&fit=crop"
                  alt="Children learning"
                  className="object-cover w-full h-full"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 to-transparent" />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-8 -right-8 bg-amber-100 w-48 h-48 rounded-full -z-10 blur-3xl opacity-60" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2"
            >
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-6">
                A Foundation for the Future
              </h2>
              <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                At Tiny Turtle, we go beyond traditional education. Our holistic approach ensures that children not only excel academically but also develop strong character, empathy, and resilience.
              </p>
              <p className="text-lg text-stone-600 mb-10 leading-relaxed">
                Located in the heart of Borrowdale, our campus provides a safe, stimulating environment where nature and learning seamlessly intertwine.
              </p>
              <Link
                to="/school-life"
                className="inline-flex items-center gap-2 text-amber-600 font-semibold hover:text-amber-700 transition-colors group"
              >
                Explore School Life
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">What Parents Say</h2>
            <p className="text-stone-400 text-lg max-w-2xl mx-auto">
              Hear from the families who have experienced the Tiny Turtle difference.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-stone-800 p-8 rounded-2xl border border-stone-700"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <p className="text-stone-300 mb-8 text-lg italic leading-relaxed">"{testimonial.content}"</p>
                <div>
                  <h4 className="font-bold text-white font-serif text-lg">{testimonial.name}</h4>
                  <p className="text-stone-400 text-sm">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-amber-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-serif font-bold text-white mb-6"
          >
            Join the Tiny Turtle Family
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-amber-100 mb-10 max-w-2xl mx-auto"
          >
            We are currently accepting applications for the upcoming academic year. Secure your child's place today.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link
              to="/admissions"
              className="bg-stone-900 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-stone-800 transition-colors shadow-lg"
            >
              Start Application
            </Link>
            <Link
              to="/contact"
              className="bg-white text-amber-700 px-8 py-4 rounded-full text-lg font-medium hover:bg-stone-50 transition-colors shadow-lg"
            >
              Book a Visit
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
