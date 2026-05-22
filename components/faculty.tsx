import Image from 'next/image'
import Link from 'next/link'

const faculty = [
  {
    id: 1,
    name: 'Parthasaradhi',
    role: 'SSC ASO',
    experience: '3+ Years Mentoring Experience',
    bio: 'Helping aspirants with structured preparation strategies, disciplined study planning, and exam-focused learning guidance.',
    specialization: ['SSC Preparation', 'Preparation Strategy', 'Study Planning'],
    photo: '/mentors/parthasaradhi.png',
  },
  {
    id: 2,
    name: 'Janapriya',
    role: 'APPSC FBO',
    experience: '4+ Years Mentoring Experience',
    bio: 'Focused on simplifying complex topics and helping students build consistency in their preparation journey.',
    specialization: ['Current Affairs', 'Concept Learning', 'Student Guidance'],
    photo: '/mentors/janapriya.png',
  }
]

export function Faculty() {
  return (
    <section id="faculty" className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Learn From Experienced Mentors
          </h2>

          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Janaparth Academy is built by professionals and mentors who understand
            the discipline, consistency, and preparation mindset required for
            competitive exams.
          </p>
        </div>

        {/* Mentor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {faculty.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-2xl p-6 border border-border hover:shadow-lg transition-all duration-300"
            >
              
              {/* Profile */}
              <div className="text-center mb-6">
                <div className="flex justify-center mb-4">
  <Image
    src={member.photo}
    alt={member.name}
    width={96}
    height={96}
    className="rounded-full object-cover border-4 border-primary/10"
  />
</div>

                <h3 className="text-xl font-bold text-foreground">
                  {member.name}
                </h3>

                <p className="text-primary font-semibold mt-1">
                  {member.role}
                </p>

                <p className="text-sm text-foreground/60 mt-1">
                  {member.experience}
                </p>
              </div>

              {/* Bio */}
              <p className="text-sm text-foreground/70 leading-6 mb-6">
                {member.bio}
              </p>

              {/* Specialization */}
              <div>
                <p className="text-sm font-semibold mb-3 text-foreground">
                  Specialization
                </p>

                <div className="flex flex-wrap gap-2">
                  {member.specialization.map((item, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-foreground/70 mb-4">
            Building a modern learning ecosystem for serious government exam aspirants.
          </p>
 <Link href="#courses">
          <button className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-accent text-white font-semibold hover:bg-primary/90 transition">
            Explore Courses
          </button>
          </Link>

        </div>
      </div>
    </section>
  )
}