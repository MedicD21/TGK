import Link from 'next/link'
import { NAV_LINKS } from '@/lib/constants'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-charcoal text-white">
      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-sage rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">TGK</span>
              </div>
              <div>
                <div className="text-xl font-bold">The Good Kitchen</div>
                <div className="text-xs text-white/60">PROJECT</div>
              </div>
            </div>
            <p className="text-white/80 max-w-md mb-4">
              Partnering with local chefs to provide high-quality, chef-prepared meals to families in need. Creating dignity, nourishment, and community through food.
            </p>
            <p className="text-sm text-white/60">
              501(c)(3) Nonprofit Organization
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/80 hover:text-sage transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get Involved */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Get Involved</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/donate"
                  className="text-white/80 hover:text-warm-orange transition-colors"
                >
                  Donate
                </Link>
              </li>
              <li>
                <Link
                  href="/chef-partners"
                  className="text-white/80 hover:text-warm-orange transition-colors"
                >
                  Become a Chef Partner
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-white/80 hover:text-warm-orange transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-white/60">
              © {currentYear} The Good Kitchen Project. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-white/60">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
