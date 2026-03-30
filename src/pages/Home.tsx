import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { motion } from 'motion/react';
import { ArrowRight, MapPin, Phone, Mail, Clock } from 'lucide-react';
import PanoramicSphere from '../components/PanoramicSphere';

const PANORAMA_URL = '/images/padlet_img_v4_0.jpg';

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section id="home" className="relative h-screen w-full overflow-hidden bg-sky-400">
        <div className="absolute inset-0 z-0">
          <Canvas camera={{ position: [0, 0, 0.1] }}>
            <Suspense fallback={null}>
              <PanoramicSphere textureUrl={PANORAMA_URL} />
              <Environment preset="sunset" />
            </Suspense>
            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
          </Canvas>
          <div className="absolute inset-0 bg-sky-900/40 z-10" />
        </div>

        <div className="relative z-20 h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="max-w-4xl"
          >
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
              Inspiring Young Minds for <span className="text-amber-400 italic">Lifelong Success</span>
            </h1>
            <p className="text-xl md:text-2xl text-sky-50 mb-10 max-w-2xl mx-auto font-light">
              Give your child the gift of Montessori and see them flourish. Catering to children aged 1 to 6 years.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#admissions"
                className="bg-rose-500 hover:bg-rose-600 text-white px-8 py-4 rounded-full text-lg font-bold transition-all shadow-lg hover:shadow-xl flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                Apply Now <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href="#about"
                className="bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/40 text-white px-8 py-4 rounded-full text-lg font-bold transition-all w-full sm:w-auto justify-center flex"
              >
                Discover Our Story
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-rose-500 font-bold tracking-wider uppercase text-sm mb-3">Welcome</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-slate-800 mb-6">
                Welcome to Tiny Turtles Montessori
              </h3>
              <div className="prose prose-lg text-slate-600">
                <p>Thank you for your interest in our amazing school. We hope that we will tick all your boxes.</p>
                <p>It is so easy to navigate. Just scroll, scroll, scroll to see all our information. Should you need more information, please feel free to contact us.</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <img src="/images/padlet_img_v4_1.jpg" alt="Welcome" className="rounded-3xl shadow-2xl w-full object-cover aspect-video" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-sky-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-2 lg:order-1"
            >
              <img src="/images/padlet_img_v4_2.jpg" alt="About Us" className="rounded-3xl shadow-2xl w-full object-cover aspect-square" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="order-1 lg:order-2"
            >
              <h2 className="text-sky-500 font-bold tracking-wider uppercase text-sm mb-3">All about us</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-slate-800 mb-6">
                A little about us.
              </h3>
              <div className="prose prose-lg text-slate-600">
                <p>Welcome to Tiny Turtles Montessori!</p>
                <p>Tiny Turtles Montessori is a small and nurturing nursery school catering to children aged 1 year through to 6 years. We follow the full Montessori curriculum and seamlessly blend it with traditional elements, making the transition into a traditional primary school easy for your child.</p>
                <p>Located on the border of Kambanji and Chisipite at 61 A Drew Road, our school is a safe, stimulating, and supportive environment where every child can thrive. We are open Monday to Thursday from 7:15am to 4pm and on Fridays from 7:15am to 12pm during the school term. During school holidays, we operate by appointment.</p>
                <p><strong>Our classes include:</strong></p>
                <ul>
                  <li><strong>Turtle Class</strong> (Ages 1-2)</li>
                  <li><strong>Seahorse Class</strong> (Ages 2-3)</li>
                  <li><strong>Dolphin Class - Grade 00</strong> (Ages 3-4)</li>
                  <li><strong>Whale Class - Grade 0</strong> (Ages 4-5)</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Academics Section */}
      <section id="academics" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-emerald-500 font-bold tracking-wider uppercase text-sm mb-3">Academics</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-slate-800 mb-6">Our Curriculum & Classes</h3>
          </div>

          {/* Curriculum */}
          <div className="mb-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h4 className="text-3xl font-serif font-bold text-slate-800 mb-4">Our Curriculum</h4>
                <div className="prose prose-lg text-slate-600">
                  <p>Welcome to our unique educational journey, where we blend the Montessori philosophy with traditional learning methods to provide a comprehensive and enriching experience for every child. Our curriculum is meticulously designed by a team of dedicated teachers to cater to the diverse needs of different age groups, ensuring a seamless transition from one class to the next.</p>
                  <p><strong>Montessori Fusion Approach</strong><br/>We believe in the power of the Montessori method, which emphasizes independence, self-paced learning, and hands-on activities. By integrating these principles with traditional learning, we create a balanced and dynamic environment where children can thrive academically, socially, and emotionally.</p>
                  <p><strong>Holistic Development</strong><br/>Our curriculum covers all key areas of development: Motor Skills, Cognitive Skills, Language Skills, Music and Arts, and Social and Emotional Skills.</p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <img src="/images/padlet_img_v4_8.jpg" alt="Our Curriculum" className="rounded-3xl shadow-xl w-full object-cover" />
              </motion.div>
            </div>
          </div>

          {/* Classes */}
          <div className="space-y-24">
            {/* Turtle Class */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="order-2 lg:order-1">
                <img src="/images/padlet_img_v4_3.jpg" alt="Turtle Class" className="rounded-3xl shadow-xl w-full object-cover aspect-video" />
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="order-1 lg:order-2">
                <h4 className="text-3xl font-serif font-bold text-slate-800 mb-4">Turtle Class (1-2 year olds)</h4>
                <div className="prose prose-lg text-slate-600">
                  <p><strong>Laying the Foundation for Lifelong Learning</strong></p>
                  <p>The Turtle Class is the very foundation of your child's journey through our school. This class is 100% Montessori, focusing on practical life and fine motor development. Our little turtles are immersed in a nurturing environment where they learn to recognize numbers 1, 2, and 3, as well as colors and shapes.</p>
                  <p>We place a strong emphasis on sensory play, which is a daily part of the children's activities. Sensory play is crucial for developing multiple senses and expanding vocabulary, as it allows children to explore and understand the world around them in a hands-on way.</p>
                </div>
              </motion.div>
            </div>

            {/* Seahorse Class */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h4 className="text-3xl font-serif font-bold text-slate-800 mb-4">Seahorse Class (2-3 year olds)</h4>
                <div className="prose prose-lg text-slate-600">
                  <p><strong>A Blend of Montessori and Traditional Learning</strong></p>
                  <p>In the Seahorse Class, we are dedicated to providing a full Montessori education with a small fusion of traditional elements. At this age, Montessori education focuses on fostering independence, developing fine motor skills, and enhancing vocabulary.</p>
                  <p>Montessori teachings include: Practical Life Skills, Sensorial Activities, Language Development, and Mathematics. In addition to the Montessori curriculum, we also focus on hand-eye coordination, which is crucial for many daily tasks and future learning. Our days are filled with lots of singing and dancing!</p>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <img src="/images/padlet_img_v4_4.jpg" alt="Seahorse Class" className="rounded-3xl shadow-xl w-full object-cover aspect-video" />
              </motion.div>
            </div>

            {/* Dolphin Class */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="order-2 lg:order-1">
                <img src="/images/padlet_img_v4_5.jpg" alt="Dolphin Class" className="rounded-3xl shadow-xl w-full object-cover aspect-video" />
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="order-1 lg:order-2">
                <h4 className="text-3xl font-serif font-bold text-slate-800 mb-4">Dolphin Class (3-4 Year olds - Grade 00)</h4>
                <div className="prose prose-lg text-slate-600">
                  <p>Welcome to our Dolphin Class, this is where the magic of learning begins! This is the first step in your child's educational journey towards preparing them for Grade 0.</p>
                  <p>In our Grade 00 class, we blend Montessori principles with traditional learning methods. This combination allows children the freedom to explore and learn at their own pace while ensuring that they are well-prepared for the next step into the "big class," Grade 0.</p>
                  <p>We follow a structured curriculum that focuses on the development of fine motor skills. This includes activities to ensure that children develop a proper pincer grip, gain control in coloring, and recognize sounds and numbers.</p>
                </div>
              </motion.div>
            </div>

            {/* Whale Class */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h4 className="text-3xl font-serif font-bold text-slate-800 mb-4">Whale Class (Grade 0)</h4>
                <div className="prose prose-lg text-slate-600">
                  <p>Welcome to the Grade 0 Whale Class!</p>
                  <p>In our big Grade 0 class, we blend Montessori principles with traditional education to create a seamless transition for children into Grade 1. This unique fusion enables our students to experience the best of both worlds, fostering an environment that encourages independence while adhering to a structured curriculum.</p>
                  <p>Our focus areas include: Gross Motor Development, Cognitive Development, Language Development, Music, and Social and Emotional Development.</p>
                  <p>We introduce our students to the Montessori Pink Series, which marks the beginning of their reading journey, reinforced with our Jolly Phonics program.</p>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <img src="/images/padlet_img_v4_6.jpg" alt="Whale Class" className="rounded-3xl shadow-xl w-full object-cover aspect-video" />
              </motion.div>
            </div>

            {/* Grade 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="order-2 lg:order-1">
                <img src="/images/padlet_img_v4_7.jpg" alt="Grade 1" className="rounded-3xl shadow-xl w-full object-cover aspect-video" />
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="order-1 lg:order-2">
                <h4 className="text-3xl font-serif font-bold text-slate-800 mb-4">Grade 1</h4>
                <div className="prose prose-lg text-slate-600">
                  <p>🎉 Exciting News from Tiny Turtles Montessori! 🎉</p>
                  <p>We are thrilled to announce that starting January 2026, we will be opening our very first Grade 1 Class!</p>
                  <p>This unique class blends the best of Montessori and Traditional learning approaches, guided by a dual curriculum of Montessori and Cambridge. Our holistic program is designed to nurture confident, curious, and capable learners.</p>
                  <p><strong>What we offer in Grade 1:</strong></p>
                  <ul>
                    <li>🎶 Music (Recorder lessons)</li>
                    <li>🤸🏽‍♀️ Physical Education with Tumble Bugs</li>
                    <li>💃🏽 Dance with Miss Gabby</li>
                    <li>🎼 Music Appreciation Sessions</li>
                    <li>📚 Library Time</li>
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* School Life Section */}
      <section id="school-life" className="py-24 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-amber-500 font-bold tracking-wider uppercase text-sm mb-3">School Life</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-slate-800 mb-6">
                Extra Activities and Clubs
              </h3>
              <div className="prose prose-lg text-slate-600">
                <p>We are thrilled to offer an exciting variety of extra activities for everyone to enjoy! These include:</p>
                <ul>
                  <li><strong>Tumble Bugs</strong> - Gross motor development</li>
                  <li><strong>Music</strong></li>
                  <li><strong>Library sessions</strong></li>
                  <li><strong>Sensory play</strong></li>
                  <li><strong>Dance and movement</strong></li>
                  <li><strong>Arts and crafts</strong></li>
                </ul>
                <p>Additionally, we have a <strong>swimming club</strong> which is once a week.</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <img src="/images/padlet_img_v4_9.jpg" alt="Extra Activities" className="rounded-3xl shadow-2xl w-full object-cover aspect-square" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Admissions Section */}
      <section id="admissions" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-rose-500 font-bold tracking-wider uppercase text-sm mb-3">Admissions</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-slate-800 mb-6">Join Our Family</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-rose-50 p-10 rounded-3xl"
            >
              <h4 className="text-2xl font-serif font-bold text-slate-800 mb-4">Application for Enrollment</h4>
              <div className="prose text-slate-600">
                <p>Please kindly send us a WhatsApp on <strong>0774102733</strong> to request an application form then fill in this application form and send it right back to us.</p>
                <p>Tiny Turtles Montessori takes children from as young as 12m to 5 years of age.</p>
                <p>We may take a little while to get back to you, but please do bare with us! We are very active and hands on with the children in our care every day! We aim to respond to your application within two weeks.</p>
                <p>If your little one is placed onto the waiting list, please note that we will be continually checking back to your little one's application. There is no need to chase us up :) We will most certainly be in touch if a place does arise for your little one at any time! xx</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-sky-50 p-10 rounded-3xl"
            >
              <h4 className="text-2xl font-serif font-bold text-slate-800 mb-4">School Tours</h4>
              <div className="prose text-slate-600 mb-6">
                <p>School tours are scheduled by appointment. In order to book an appointment please WhatsApp or call the school number (<strong>0774102733</strong>).</p>
              </div>
              <img src="/images/padlet_img_v4_11.jpg" alt="School Tours" className="rounded-2xl shadow-md w-full object-cover" />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h4 className="text-2xl font-serif font-bold text-slate-800 mb-4 text-center">Current Fees</h4>
              <img src="/images/padlet_img_v4_12.jpg" alt="Current Fees" className="rounded-3xl shadow-xl w-full object-cover" />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <h4 className="text-2xl font-serif font-bold text-slate-800 mb-4 text-center">Special Needs Children</h4>
              <img src="/images/padlet_img_v4_14.jpg" alt="Special Needs Children" className="rounded-3xl shadow-xl w-full object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-sky-400 font-bold tracking-wider uppercase text-sm mb-3">Get in Touch</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold mb-8">Useful Contacts</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-full">
                    <Phone className="w-6 h-6 text-sky-400" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">Mobile & WhatsApp</h4>
                    <p className="text-slate-300">0774 102 733</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-full">
                    <Mail className="w-6 h-6 text-sky-400" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">Email Address</h4>
                    <p className="text-slate-300">tinyturtlesmontessori@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-full">
                    <MapPin className="w-6 h-6 text-sky-400" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">Location</h4>
                    <p className="text-slate-300">61 A Drew Road<br/>Border of Kambanji and Chisipite</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-full">
                    <Clock className="w-6 h-6 text-sky-400" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">School Hours</h4>
                    <p className="text-slate-300">Monday - Thursday: 7:15am - 4:00pm<br/>Friday: 7:15am - 12:00pm</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 p-8 rounded-3xl border border-white/10"
            >
              <h4 className="text-2xl font-serif font-bold mb-6">Send us a message</h4>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Your Name</label>
                  <input type="text" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Email Address</label>
                  <input type="email" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Message</label>
                  <textarea rows={4} className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="How can we help you?"></textarea>
                </div>
                <button className="w-full bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 px-4 rounded-xl transition-colors">
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
