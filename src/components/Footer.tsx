'use client'

import Link from 'next/link'

/**
 * Footer component
 * Contains links and copyright information, including resources section
 */
export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full bg-[#0F3D39] text-[#E6E4D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-xl font-playfair font-bold text-[#FDFCF8]">Source</span>
              <span className="text-xl font-inter font-semibold text-[#FDFCF8]">Central</span>
            </div>
            <p className="text-sm text-[#B8C5C2]">
              Intelligence-led B2B sourcing platform connecting global buyers with verified Indian suppliers.
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-semibold text-[#FDFCF8] mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#features" className="hover:text-[#FDFCF8] transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#how-it-works" className="hover:text-[#FDFCF8] transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-[#FDFCF8] transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-[#FDFCF8] transition-colors">
                  Comparisons
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="font-semibold text-[#FDFCF8] mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/blog" className="hover:text-[#FDFCF8] transition-colors">
                  Blog & Articles
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-[#FDFCF8] transition-colors">
                  Sourcing Guides
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#FDFCF8] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/templates" className="hover:text-[#FDFCF8] transition-colors">
                  Templates & Tools
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-[#FDFCF8] mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-[#FDFCF8] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-[#FDFCF8] transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#FDFCF8] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/help" className="hover:text-[#FDFCF8] transition-colors">
                  Help Center
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-semibold text-[#FDFCF8] mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="hover:text-[#FDFCF8] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#FDFCF8] transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/security" className="hover:text-[#FDFCF8] transition-colors">
                  Security
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#4A6C6F] pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[#B8C5C2]">
              © {currentYear} SourceCentral. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="/privacy" className="text-sm text-[#B8C5C2] hover:text-[#FDFCF8] transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="text-sm text-[#B8C5C2] hover:text-[#FDFCF8] transition-colors">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
