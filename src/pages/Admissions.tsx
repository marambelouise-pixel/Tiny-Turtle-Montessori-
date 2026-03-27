import { motion } from 'motion/react';
import { FileText, Calendar, CheckCircle, Users } from 'lucide-react';

export default function Admissions() {
  return (
    <div className="pt-24 min-h-screen bg-stone-50">
      {/* Header */}
      <section className="py-20 bg-stone-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-serif font-bold mb-6"
          >
            Admissions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-stone-300 max-w-2xl mx-auto font-light"
          >
            Join the Tiny Turtle Montessori family and start your child's journey to lifelong success.
          </motion.p>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-6">The Enrollment Process</h2>
            <p className="text-stone-600 text-lg max-w-2xl mx-auto">
              We have designed a straightforward and transparent admissions process to help you discover if Tiny Turtle is the right fit for your family.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-1/8 right-1/8 h-0.5 bg-stone-200 z-0" />

            {[
              {
                icon: <FileText className="h-8 w-8 text-amber-600" />,
                title: '1. Inquire',
                description: 'Submit an online inquiry form or contact our admissions office directly.',
              },
              {
                icon: <Calendar className="h-8 w-8 text-amber-600" />,
                title: '2. Visit',
                description: 'Schedule a personalized tour of our campus in Borrowdale.',
              },
              {
                icon: <Users className="h-8 w-8 text-amber-600" />,
                title: '3. Meet',
                description: 'An informal meeting with the Principal and an observation session for your child.',
              },
              {
                icon: <CheckCircle className="h-8 w-8 text-amber-600" />,
                title: '4. Enroll',
                description: 'Complete the enrollment paperwork and secure your child\'s place.',
              },
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative z-10 text-center"
              >
                <div className="bg-white w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md border-4 border-stone-50">
                  {step.icon}
                </div>
                <h3 className="text-xl font-serif font-bold text-stone-900 mb-3">{step.title}</h3>
                <p className="text-stone-600 leading-relaxed text-sm">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form Placeholder */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-stone-50 p-10 md:p-16 rounded-3xl border border-stone-100 shadow-sm text-center">
            <h2 className="text-3xl font-serif font-bold text-stone-900 mb-6">Ready to Apply?</h2>
            <p className="text-lg text-stone-600 mb-10 leading-relaxed">
              We are currently accepting applications for the upcoming academic year. Please fill out our online application form to begin the process.
            </p>
            <button className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full text-lg font-medium transition-all shadow-lg hover:shadow-xl w-full sm:w-auto">
              Start Online Application
            </button>
            <p className="mt-6 text-sm text-stone-500">
              For any questions, please contact our admissions office at <a href="mailto:admissions@tinyturtles.co.zw" className="text-amber-600 hover:underline">admissions@tinyturtles.co.zw</a>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
