import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

import {
  Mail,
  MapPin,
  Youtube,
  Send,
  ArrowRight,
} from 'lucide-react'

export default function Contact() {
  return (
    <>
      <Header />

      <main className="bg-background">

        {/* HERO */}
        <section className="relative overflow-hidden bg-primary">

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(247,186,52,0.15),_transparent_40%)]" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">

            <div className="max-w-4xl">

              <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 text-white text-sm font-medium mb-6">
                Janaparth Academy Support
              </div>

              <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-8">
                Building a Better Learning Ecosystem for Aspirants
              </h1>

              <p className="text-xl text-white/75 leading-9 max-w-3xl">
                Connect with Janaparth Academy for course updates,
                learning guidance, community announcements,
                and future platform updates.
              </p>

            </div>

          </div>
        </section>

        {/* CONTACT OPTIONS */}
        <section className="py-20 md:py-28">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

              {/* LEFT LARGE CARD */}
              <div className="bg-white border border-border rounded-[2rem] p-10 hover:shadow-2xl transition-all duration-300">

                <div className="w-16 h-16 rounded-3xl bg-primary/10 flex items-center justify-center mb-8">
                  <Mail className="w-8 h-8 text-primary" />
                </div>

                <h2 className="text-3xl font-bold mb-5">
                  Email Support
                </h2>

                <p className="text-foreground/70 leading-8 text-lg mb-8">
                  For learning support, platform-related queries,
                  and future course updates, reach out to us directly.
                </p>

                <a
                  href="mailto:janaparthofficial@gmail.com"
                  className="inline-flex items-center gap-3 text-primary font-semibold text-lg hover:gap-4 transition-all"
                >
                  janaparthofficial@gmail.com
                  <ArrowRight className="w-5 h-5" />
                </a>

              </div>

              {/* RIGHT GRID */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">

                {/* YouTube */}
                <a
                  href="https://www.youtube.com/@Janaparthofficial"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white border border-border rounded-[2rem] p-8 hover:shadow-2xl transition-all duration-300"
                >

                  <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center mb-6">
                    <Youtube className="w-7 h-7 text-red-500" />
                  </div>

                  <h3 className="text-2xl font-bold mb-4">
                    YouTube
                  </h3>

                  <p className="text-foreground/70 leading-7 mb-6">
                    Educational content, preparation guidance,
                    and learning updates.
                  </p>

                  <span className="text-primary font-semibold inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                    Visit Channel
                    <ArrowRight className="w-4 h-4" />
                  </span>

                </a>

                {/* Telegram */}
                <a
                  href="https://t.me/janapriya1624"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white border border-border rounded-[2rem] p-8 hover:shadow-2xl transition-all duration-300"
                >

                  <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mb-6">
                    <Send className="w-7 h-7 text-blue-500" />
                  </div>

                  <h3 className="text-2xl font-bold mb-4">
                    Telegram
                  </h3>

                  <p className="text-foreground/70 leading-7 mb-6">
                    Stay updated with notifications,
                    announcements, and updates.
                  </p>

                  <span className="text-primary font-semibold inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                    Join Community
                    <ArrowRight className="w-4 h-4" />
                  </span>

                </a>

                {/* Location */}
                <div className="sm:col-span-2 bg-primary rounded-[2rem] p-10 text-white">

                  <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                    <MapPin className="w-7 h-7 text-[#F7BA34]" />
                  </div>

                  <h3 className="text-3xl font-bold mb-4">
                    Vijayawada, India
                  </h3>

                  <p className="text-white/75 leading-8 max-w-2xl">
                    Janaparth Academy is focused on building
                    scalable digital learning experiences for
                    serious government exam aspirants across India.
                  </p>

                </div>

              </div>
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </>
  )
}