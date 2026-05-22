import Link from 'next/link'
import Image from 'next/image'
import {
  Mail,
  Phone,
  MapPin,
  Youtube,
  Send,
  Instagram,
} from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-[#1f3524] text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">

          {/* Brand */}
          <div className="lg:col-span-2">

            <div className="flex items-center gap-3 mb-5">

              <div className="w-11 h-11 bg-[#F7BA34] rounded-xl flex items-center justify-center text-black font-bold">
               <Image
  src="/logo-white.png"
  alt="Janaparth Academy"
  width={42}
  height={42}
  className="rounded-lg"
/>
              </div>

              <div>
                <h2 className="text-xl font-bold">
                  Janaparth Academy
                </h2>

                <p className="text-sm text-white/60">
                  Government Exam Learning Platform
                </p>
              </div>
            </div>

            <p className="text-white/70 leading-7 max-w-md mb-6">
              A structured learning ecosystem focused on helping aspirants prepare
              smarter through video learning, PDFs, preparation tracking,
              and guided workflows.
            </p>

            {/* Social */}
            <div className="flex items-center gap-4">

              <a
                href="https://www.youtube.com/@Janaparthofficial"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#F7BA34] hover:text-black transition flex items-center justify-center"
              >
                <Youtube className="w-5 h-5" />
              </a>

              <a
                href="https://t.me/janapriya1624"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#F7BA34] hover:text-black transition flex items-center justify-center"
              >
                <Send className="w-5 h-5" />
              </a>

              {/* <a
                href="https://instagram.com/janaparthofficial"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#F7BA34] hover:text-black transition flex items-center justify-center"
              >
                <Instagram className="w-5 h-5" />
              </a> */}

            </div>
          </div>

          {/* Courses */}
          <div>

            <h3 className="font-semibold text-lg mb-5">
              Programs
            </h3>

            <ul className="space-y-3 text-sm text-white/70">

              <li>
                <Link href="#courses" className="hover:text-[#F7BA34] transition">
                  Video Courses
                </Link>
              </li>

              <li>
                <Link href="#courses" className="hover:text-[#F7BA34] transition">
                  PDF Materials
                </Link>
              </li>

            </ul>
          </div>

          {/* Platform */}
          <div>

            <h3 className="font-semibold text-lg mb-5">
              Platform
            </h3>

            <ul className="space-y-3 text-sm text-white/70">

              <li>
                <Link href="/" className="hover:text-[#F7BA34] transition">
                  Home
                </Link>
              </li>

              <li>
                <Link href="#faculty" className="hover:text-[#F7BA34] transition">
                  Mentors
                </Link>
              </li>

              <li>
                <Link href="#faq" className="hover:text-[#F7BA34] transition">
                  FAQ
                </Link>
              </li>

              <li>
                <Link href="#courses" className="hover:text-[#F7BA34] transition">
                  Explore Courses
                </Link>
              </li>

            </ul>
          </div>

          {/* Legal */}
          <div>

            <h3 className="font-semibold text-lg mb-5">
              Legal
            </h3>

            <ul className="space-y-3 text-sm text-white/70">

              <li>
                <Link href="/privacy" className="hover:text-[#F7BA34] transition">
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link href="/terms" className="hover:text-[#F7BA34] transition">
                  Terms & Conditions
                </Link>
              </li>

              <li>
                <Link href="/refund" className="hover:text-[#F7BA34] transition">
                  Refund Policy
                </Link>
              </li>

            </ul>
          </div>

        </div>

        {/* Contact */}
        <div className="border-t border-white/10 pt-10">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Email */}
            <div className="flex items-start gap-4">

              <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center">
                <Mail className="w-5 h-5 text-[#F7BA34]" />
              </div>

              <div>
                <p className="text-sm text-white/60 mb-1">
                  Email
                </p>

                <a
                  href="mailto:janaparthofficial@gmail.com"
                  className="hover:text-[#F7BA34] transition"
                >
                  janaparthofficial@gmail.com
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">

              <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center">
                <Phone className="w-5 h-5 text-[#F7BA34]" />
              </div>

              <div>
                <p className="text-sm text-white/60 mb-1">
                  Support
                </p>

                <p>
                  +91 XXXXX XXXXX
                </p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-4">

              <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-[#F7BA34]" />
              </div>

              <div>
                <p className="text-sm text-white/60 mb-1">
                  Location
                </p>

                <p>
                  Vijayawada, India
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10 py-6 px-4 sm:px-6 lg:px-8">

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/60">

          <p>
            © 2026 Janaparth Academy. All rights reserved.
          </p>

          <p>
            Built for serious government exam aspirants.
          </p>

        </div>
      </div>
    </footer>
  )
}