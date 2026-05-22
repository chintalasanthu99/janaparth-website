'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Menu, X, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-sm">
            <Image
  src="/logo.png"
  alt="Janaparth Academy"
  width={42}
  height={42}
  className="rounded-lg"
/>
            </div>

            <div className="flex flex-col leading-tight">
              <span className="font-bold text-base text-foreground">
                Janaparth Academy
              </span>

              <span className="text-[11px] text-foreground/60 hidden sm:block">
                Government Exam Learning Platform
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-sm font-medium text-foreground hover:text-primary transition"
            >
              Home
            </Link>

            <Link
              href="/#courses"
              className="text-sm font-medium text-foreground hover:text-primary transition"
            >
              Courses
            </Link>

            <Link
              href="/#faculty"
              className="text-sm font-medium text-foreground hover:text-primary transition"
            >
              Mentors
            </Link>

            <Link
              href="/#faq"
              className="text-sm font-medium text-foreground hover:text-primary transition"
            >
              FAQ
            </Link>

            <Link
              href="/contact"
              className="text-sm font-medium text-foreground hover:text-primary transition"
            >
              Contact
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a href="#" target="_blank" rel="noopener noreferrer">
              <Button
                variant="outline"
                size="sm"
                className="gap-2 border-primary/20 hover:bg-primary/5"
              >
                <Download className="w-4 h-4" />
                App Coming Soon
              </Button>
            </a>
<Link href="/#courses">
            <Button
              size="sm"
              className="bg-accent hover:bg-primary/90"
            >
              Explore Courses
            </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden border-t border-border py-4 space-y-4">
            
            <Link
              href="/"
              className="block text-sm font-medium text-foreground hover:text-primary transition"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>

            <Link
              href="#courses"
              className="block text-sm font-medium text-foreground hover:text-primary transition"
              onClick={() => setIsOpen(false)}
            >
              Courses
            </Link>

            <Link
              href="#faculty"
              className="block text-sm font-medium text-foreground hover:text-primary transition"
              onClick={() => setIsOpen(false)}
            >
              Mentors
            </Link>

            <Link
              href="#faq"
              className="block text-sm font-medium text-foreground hover:text-primary transition"
              onClick={() => setIsOpen(false)}
            >
              FAQ
            </Link>

            <Link
              href="/contact"
              className="block text-sm font-medium text-foreground hover:text-primary transition"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>

            <div className="pt-3 flex flex-col gap-2">
              <a href="#" target="_blank" rel="noopener noreferrer">
                <Button
                  variant="outline"
                  className="w-full gap-2 border-primary/20"
                >
                  <Download className="w-4 h-4" />
                  Download App
                </Button>
              </a>
<Link href="/#courses">
              <Button className="w-full bg-accent hover:bg-primary/90">
                Explore Courses
              </Button>
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}