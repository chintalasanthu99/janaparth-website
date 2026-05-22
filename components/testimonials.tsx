import Link from 'next/link'
import { Quote, MessageCircle, Youtube, Send } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    platform: 'YouTube Community',
    icon: Youtube,
    message:
      'The explanation style is very easy to understand. The structured preparation approach really helps in staying consistent.',
  },

  {
    id: 2,
    platform: 'Telegram Community',
    icon: Send,
    message:
      'Daily updates, PDFs, and preparation guidance are very useful for serious aspirants preparing alongside work or college.',
  },

  {
    id: 3,
    platform: 'Student Feedback',
    icon: MessageCircle,
    message:
      'The platform feels organized and distraction-free. Video learning combined with PDFs makes revision much easier.',
  },

  {
    id: 4,
    platform: 'Learning Community',
    icon: MessageCircle,
    message:
      'Preparation tracking and structured workflows help maintain consistency during long-term exam preparation.',
  },
]

export function Testimonials() {
  return (
    <section className="py-20 md:py-32">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">

          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Trusted by Aspirants
          </h2>

          <p className="text-xl text-foreground/70 max-w-3xl mx-auto leading-8">
            Janaparth Academy is growing through a learning community focused on
            disciplined preparation, consistent learning, and exam-focused guidance.
          </p>

        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {testimonials.map((testimonial) => {
            const Icon = testimonial.icon

            return (
              <div
                key={testimonial.id}
                className="bg-white border border-border rounded-3xl p-8 hover:shadow-xl transition-all duration-300"
              >

                {/* Top */}
                <div className="flex items-center justify-between mb-6">

                  <div className="flex items-center gap-3">

                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>

                    <div>
                      <p className="font-semibold text-foreground">
                        {testimonial.platform}
                      </p>

                      <p className="text-sm text-foreground/60">
                        Community Feedback
                      </p>
                    </div>

                  </div>

                  <Quote className="w-8 h-8 text-primary/20" />

                </div>

                {/* Message */}
                <p className="text-foreground/75 leading-8 text-[15px]">
                  &quot;{testimonial.message}&quot;
                </p>

              </div>
            )
          })}

        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">

          <p className="text-foreground/70 mb-5">
            Join a growing community of aspirants preparing smarter every day.
          </p>
<Link href="#courses">
          <button className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-accent text-white font-semibold hover:bg-primary/90 transition">
            Explore Learning Programs
          </button>
          </Link>

        </div>

      </div>
    </section>
  )
}