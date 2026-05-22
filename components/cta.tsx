import Link from 'next/link'
import { ArrowRight, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function CTA() {
  return (
    <section className="py-20 md:py-32 bg-primary">

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
          Start Preparing Smarter with Janaparth Academy
        </h2>

        {/* Description */}
        <p className="text-xl text-white/80 leading-8 max-w-3xl mx-auto mb-10">
          Structured video learning, PDF materials, preparation tracking,
          and guided workflows designed for serious government exam aspirants.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">

          {/* Explore Courses */}
          <Link href="#courses">
            <Button
              size="lg"
              className="bg-[#F7BA34] text-black hover:bg-[#f5b21f] gap-2 font-semibold"
            >
              Explore Courses
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>

          {/* Download App */}
          <Button
            size="lg"
            variant="outline"
            className="border-white/20 text-black hover:bg-white/10 gap-2"
          >
            <Download className="w-4 h-4  text-black"  />
            App Coming Soon
          </Button>

        </div>

        {/* Bottom Text */}
        <div className="mt-8 text-sm text-white/70 flex flex-wrap justify-center gap-5">

          <span>✓ Mobile-First Learning</span>

          <span>✓ Structured Preparation</span>

          <span>✓ Video + PDF Learning</span>

        </div>
      </div>
    </section>
  )
}