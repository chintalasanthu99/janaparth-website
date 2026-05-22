'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, CheckCircle, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28 bg-white">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-primary/5 via-white to-white pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <div className="space-y-8">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-primary" />
              Built for Aspirants. Designed for Success.
            </div>

            {/* Heading */}
            <div className="space-y-5">
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-tight">
                Structured Preparation.
                <br />
                Smart Learning.
                <br />
                <span className="text-[#F7BA34]">
                  Better Results.
                </span>
              </h1>

              <p className="text-xl text-foreground/70 leading-8 max-w-2xl">
                Everything you need to crack government exams —
                video courses, PDFs, preparation tracking,
                and guided learning workflows in one platform.
              </p>
            </div>

            {/* Feature Highlights */}
            <div className="grid grid-cols-2 gap-4">

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-primary/5 border border-primary/10">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">
                    Video Courses
                  </p>
                  <p className="text-xs text-foreground/60 mt-1">
                    Structured concept learning
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-primary/5 border border-primary/10">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">
                    PDF Materials
                  </p>
                  <p className="text-xs text-foreground/60 mt-1">
                    Learn & revise anytime
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-primary/5 border border-primary/10">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">
                    Progress Tracking
                  </p>
                  <p className="text-xs text-foreground/60 mt-1">
                    Stay consistent daily
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-primary/5 border border-primary/10">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">
                    Mentor Guidance
                  </p>
                  <p className="text-xs text-foreground/60 mt-1">
                    Learn from experienced professionals
                  </p>
                </div>
              </div>

            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
<Link href="#courses">
              <Button
                size="lg"
                className="gap-2 bg-accent hover:bg-primary/90 text-white"
              >
                Explore Courses
                <ArrowRight className="w-4 h-4" />
              </Button>
              </Link>

              <Button
                size="lg"
                variant="outline"
                className="gap-2 border-primary/20 hover:bg-primary/5"
              >
                <Download className="w-4 h-4" />
                Download App
              </Button>

            </div>

            {/* Trust Row */}
            <div className="flex flex-wrap gap-6 pt-2 text-sm text-foreground/70">

              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-primary" />
                Trusted Learning Community
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-primary" />
                Mobile-First Learning
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-primary" />
                Exam-Focused Preparation
              </div>

            </div>
          </div>

          {/* Right Side Hero Image */}
          <div className="relative">

            <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full" />

            <div className="relative">
              <Image
                src="/app-preview.png"
                alt="Janaparth Academy App Preview"
                width={900}
                height={900}
                priority
                className="w-full h-auto object-contain"
              />
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}