import {
  BookOpen,
  BarChart3,
  BellRing,
  Video,
  FileText,
  LayoutDashboard,
} from 'lucide-react'

const features = [
  {
    icon: Video,
    title: 'Structured Video Learning',
    description:
      'Learn through organized video modules designed for step-by-step government exam preparation.',
  },

  {
    icon: FileText,
    title: 'PDF Study Materials',
    description:
      'Access downloadable notes, revision materials, and exam-focused preparation content anytime.',
  },

  {
    icon: LayoutDashboard,
    title: 'Preparation Tracking',
    description:
      'Track your learning progress and stay consistent with structured preparation workflows.',
  },

  {
    icon: BellRing,
    title: 'Learning Reminders',
    description:
      'Stay updated with important preparation tasks, pending topics, and study continuity reminders.',
  },

  {
    icon: BookOpen,
    title: 'Exam-Focused Programs',
    description:
      'Focused preparation programs built specifically for competitive government examinations.',
  },

  {
    icon: BarChart3,
    title: 'Smart Learning Experience',
    description:
      'Designed for mobile-first learning with an easy-to-use and distraction-free study experience.',
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">

          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Built for Serious Aspirants
          </h2>

          <p className="text-xl text-foreground/70 max-w-3xl mx-auto leading-8">
            Janaparth Academy combines structured learning, preparation workflows,
            and mobile-first accessibility to help aspirants prepare more effectively.
          </p>

        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((feature) => {
            const Icon = feature.icon

            return (
              <div
                key={feature.title}
                className="bg-white rounded-3xl p-8 border border-border hover:shadow-xl transition-all duration-300"
              >

                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 mb-6">
                  <Icon className="w-7 h-7 text-primary" />
                </div>

                <h3 className="text-xl font-bold mb-3 text-foreground">
                  {feature.title}
                </h3>

                <p className="text-foreground/70 leading-7">
                  {feature.description}
                </p>

              </div>
            )
          })}

        </div>
      </div>
    </section>
  )
}