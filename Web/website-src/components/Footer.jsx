import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { 
  Github, 
  FileText, 
  Download, 
  Mail, 
  Heart,
  Shield,
  Zap,
  Smartphone
} from 'lucide-react'
import logoImage from '../assets/nonetgpt_logo.png'

const Footer = () => {
  const footerLinks = {
    product: [
      { name: 'Features', href: '#features' },
      { name: 'Screenshots', href: '#screenshots' },
      { name: 'Models', href: '#models' },
      { name: 'Download', href: '#download' }
    ],
    resources: [
      { name: 'Documentation', href: '/docs' },
      { name: 'API Reference', href: '/docs#api' },
      { name: 'Troubleshooting', href: '/docs#troubleshooting' },
      { name: 'Source Code', href: '#' }
    ],
    support: [
      { name: 'Installation Guide', href: '/docs#installation' },
      { name: 'System Requirements', href: '/docs#requirements' },
      { name: 'FAQ', href: '/docs#faq' },
      { name: 'Contact', href: '#' }
    ]
  }

  const features = [
    { icon: Shield, text: "100% Private" },
    { icon: Zap, text: "Offline First" },
    { icon: Smartphone, text: "Mobile Optimized" }
  ]

  return (
    <footer className="bg-slate-900/95 border-t border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <Link to="/" className="flex items-center space-x-3 mb-4">
                <img 
                  src={logoImage} 
                  alt="NoNetGPT Logo" 
                  className="w-8 h-8 rounded-lg"
                />
                <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  NoNetGPT
                </span>
              </Link>
              <p className="text-slate-300 mb-6 leading-relaxed">
                The first truly offline AI chatbot for Android. Experience ChatGPT-quality conversations 
                with complete privacy and no internet dependency.
              </p>
              
              {/* Key Features */}
              <div className="space-y-2 mb-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <feature.icon className="w-4 h-4 text-purple-400" />
                    <span className="text-slate-300 text-sm">{feature.text}</span>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col space-y-3">
                <Button 
                  size="sm" 
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 w-full"
                  asChild
                >
                  <a href="#download">
                    <Download className="w-4 h-4 mr-2" />
                    Download Now
                  </a>
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="border-slate-600 text-slate-300 hover:bg-slate-800 w-full"
                  asChild
                >
                  <Link to="/docs">
                    <FileText className="w-4 h-4 mr-2" />
                    Documentation
                  </Link>
                </Button>
              </div>
            </div>

            {/* Links Sections */}
            <div className="lg:col-span-3">
              <div className="grid md:grid-cols-3 gap-8">
                {/* Product Links */}
                <div>
                  <h3 className="text-white font-semibold mb-4">Product</h3>
                  <ul className="space-y-3">
                    {footerLinks.product.map((link, index) => (
                      <li key={index}>
                        <a 
                          href={link.href}
                          className="text-slate-300 hover:text-purple-400 transition-colors duration-200 text-sm"
                        >
                          {link.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Resources Links */}
                <div>
                  <h3 className="text-white font-semibold mb-4">Resources</h3>
                  <ul className="space-y-3">
                    {footerLinks.resources.map((link, index) => (
                      <li key={index}>
                        {link.href.startsWith('/') ? (
                          <Link 
                            to={link.href}
                            className="text-slate-300 hover:text-purple-400 transition-colors duration-200 text-sm"
                          >
                            {link.name}
                          </Link>
                        ) : (
                          <a 
                            href={link.href}
                            className="text-slate-300 hover:text-purple-400 transition-colors duration-200 text-sm"
                          >
                            {link.name}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Support Links */}
                <div>
                  <h3 className="text-white font-semibold mb-4">Support</h3>
                  <ul className="space-y-3">
                    {footerLinks.support.map((link, index) => (
                      <li key={index}>
                        {link.href.startsWith('/') ? (
                          <Link 
                            to={link.href}
                            className="text-slate-300 hover:text-purple-400 transition-colors duration-200 text-sm"
                          >
                            {link.name}
                          </Link>
                        ) : (
                          <a 
                            href={link.href}
                            className="text-slate-300 hover:text-purple-400 transition-colors duration-200 text-sm"
                          >
                            {link.name}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="flex items-center space-x-2 text-slate-400 text-sm">
              <span>© 2024 NoNetGPT. Made with</span>
              <Heart className="w-4 h-4 text-red-500" />
              <span>for privacy and offline AI.</span>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                className="text-slate-400 hover:text-purple-400 hover:bg-slate-800"
                asChild
              >
                <a href="#" aria-label="GitHub">
                  <Github className="w-4 h-4" />
                </a>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-slate-400 hover:text-purple-400 hover:bg-slate-800"
                asChild
              >
                <a href="#" aria-label="Documentation">
                  <FileText className="w-4 h-4" />
                </a>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-slate-400 hover:text-purple-400 hover:bg-slate-800"
                asChild
              >
                <a href="#" aria-label="Contact">
                  <Mail className="w-4 h-4" />
                </a>
              </Button>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-4 pt-4 border-t border-slate-800/50">
            <p className="text-slate-500 text-xs text-center">
              NoNetGPT is an open-source project. All AI processing happens locally on your device. 
              No data is collected, transmitted, or stored on external servers.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

