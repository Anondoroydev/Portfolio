import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Star, Quote } from 'lucide-react'
import { testimonials } from '../../constants'
import { fadeUp } from '../../utils/animations'

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const visibleTestimonials = [0, 1, 2].map((offset) =>
    testimonials[(currentIndex + offset) % testimonials.length]
  )

  return (
    <section id="testimonials" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-indigo-500/5 blur-[160px] rounded-full -z-10" />
      
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <div className="text-center mb-16">
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-cyan-400 mb-3">Feedback</p>
            <h2 className="section-title">Client <span className="text-gradient">Testimonials</span></h2>
            <div className="neon-line w-24 mx-auto mt-4" />
          </div>

          <div className="relative max-w-[1400px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout" initial={false}>
                {visibleTestimonials.map((testimonial, offset) => (
                  <motion.article
                    key={`${testimonial.name}-${currentIndex}-${offset}`}
                    layout
                    initial={{ opacity: 0, x: 40, scale: 0.96 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -40, scale: 0.96 }}
                    transition={{ duration: 0.55, ease: 'easeInOut' }}
                    className="glass-card p-6 md:p-8 rounded-[2rem] border-gradient relative overflow-hidden group min-h-[330px]"
                  >
                    <Quote className="absolute top-6 right-6 text-white/5" size={80} strokeWidth={1} />

                    <div className="relative z-10 h-full flex flex-col">
                      <div className="relative w-20 h-20 mb-6">
                        <div className="absolute -inset-1.5 bg-gradient-to-tr from-cyan-500 to-indigo-500 rounded-3xl blur-md opacity-40 group-hover:opacity-70 transition-opacity" />
                        <img
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          className="w-20 h-20 rounded-3xl object-cover relative z-10 border-2 border-white/10"
                        />
                      </div>

                      <div className="flex gap-1 mb-4">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={14} className="text-yellow-500 fill-yellow-500" />
                        ))}
                      </div>

                      <p className="text-sm text-slate-200 font-medium italic leading-relaxed mb-6 line-clamp-5">
                        "{testimonial.content}"
                      </p>

                      <div className="mt-auto">
                        <h4 className="text-base font-black text-slate-100 tracking-tight">{testimonial.name}</h4>
                        <p className="text-cyan-400 font-bold uppercase tracking-widest text-[10px] mt-1">{testimonial.role}</p>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  )
}
