import { Button } from '@/components/ui/button'
import {
  BookOpen,
  Video,
  FileText,
  ArrowRight,
} from 'lucide-react'

const courses = [
  {
    id: 1,
    title: 'APPSC ASO - Paper 1',
    category: 'APPSC',
    description:
      'Structured preparation program covering concepts, video learning, and PDF materials for Paper 1.',
    features: [
      'Video Classes',
      'Downloadable PDFs',
      'Topic-wise Learning',
      'Preparation Workflow',
    ],
    modules: '24+ Modules',
    content: 'Videos + PDFs',
  },

  {
    id: 2,
    title: 'APPSC ASO - Paper 2',
    category: 'APPSC',
    description:
      'Comprehensive learning program designed to help aspirants prepare effectively for Paper 2 topics.',
    features: [
      'Concept Explanations',
      'Revision Materials',
      'Structured Learning',
      'Mobile-Friendly Access',
    ],
    modules: '18+ Modules',
    content: 'Videos + PDFs',
  },

  {
    id: 3,
    title: 'APPSC Forest Services',
    category: 'FSO • FBO • FRO',
    description:
      'Focused preparation materials and guided learning support for forest service examinations.',
    features: [
      'Exam-Oriented Content',
      'PDF Study Materials',
      'Video Sessions',
      'Preparation Guidance',
    ],
    modules: '30+ Modules',
    content: 'Videos + PDFs',
  },
]

export function Courses() {
  return (
    <section id="courses" className="py-20 md:py-32 bg-muted/30">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Explore Learning Programs
          </h2>

          <p className="text-xl text-foreground/70 max-w-3xl mx-auto leading-8">
            Structured learning programs designed for government exam aspirants
            with video courses, PDFs, and guided preparation workflows.
          </p>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white border border-border rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300"
            >

              {/* Top */}
              <div className="p-6 border-b border-border bg-primary/5">

                <div className="inline-flex px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">
                  {course.category}
                </div>

                <h3 className="text-2xl font-bold mb-3 leading-snug">
                  {course.title}
                </h3>

                <p className="text-foreground/70 leading-7 text-sm">
                  {course.description}
                </p>
              </div>

              {/* Body */}
              <div className="p-6 space-y-6">

                {/* Content Info */}
                <div className="flex items-center gap-4">

                  <div className="flex items-center gap-2 text-sm text-foreground/70">
                    <Video className="w-4 h-4 text-primary" />
                    {course.content}
                  </div>

                  <div className="flex items-center gap-2 text-sm text-foreground/70">
                    <BookOpen className="w-4 h-4 text-primary" />
                    {course.modules}
                  </div>

                </div>

                {/* Features */}
                <div className="space-y-3">

                  {course.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3 text-sm text-foreground/80"
                    >
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <FileText className="w-4 h-4 text-primary" />
                      </div>

                      <span>{feature}</span>
                    </div>
                  ))}

                </div>

                {/* CTA */}
                {/* <div className="pt-4">
                  <Button className="w-full gap-2 bg-primary hover:bg-primary/90">
                    Explore Course
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div> */}

              </div>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-16 text-center">

          <p className="text-foreground/70 mb-5">
            More structured preparation programs and test series coming soon.
          </p>

          <Button
            size="lg"
            variant="outline"
            className="border-primary/20 hover:bg-primary/5"
          >
            Coming soon
          </Button>

        </div>
      </div>
    </section>
  )
}