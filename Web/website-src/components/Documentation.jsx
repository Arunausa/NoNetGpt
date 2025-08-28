import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  FileText, 
  Code, 
  Settings, 
  HelpCircle, 
  BookOpen,
  ArrowRight,
  ExternalLink,
  Download,
  Github,
  Wrench
} from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const Documentation = () => {
  const docSections = [
    {
      title: "User Guide",
      description: "Complete guide for end users including installation, setup, and usage instructions.",
      icon: BookOpen,
      color: "from-blue-500 to-cyan-500",
      items: [
        "Installation walkthrough",
        "Model selection guide",
        "Chat interface tutorial",
        "Troubleshooting tips"
      ]
    },
    {
      title: "Developer Docs",
      description: "Technical documentation for developers who want to build, modify, or contribute.",
      icon: Code,
      color: "from-purple-500 to-pink-500",
      items: [
        "Build instructions",
        "Architecture overview",
        "API documentation",
        "Contributing guidelines"
      ]
    },
    {
      title: "System Admin",
      description: "Deployment guides and configuration options for system administrators.",
      icon: Settings,
      color: "from-green-500 to-emerald-500",
      items: [
        "Deployment guide",
        "CDN configuration",
        "Model management",
        "Monitoring setup"
      ]
    }
  ]

  const quickLinks = [
    {
      title: "Quick Start Guide",
      description: "Get up and running in 5 minutes",
      icon: Download,
      href: "/docs#quick-start"
    },
    {
      title: "API Reference",
      description: "Complete API documentation",
      icon: Code,
      href: "/docs#api"
    },
    {
      title: "Troubleshooting",
      description: "Common issues and solutions",
      icon: Wrench,
      href: "/docs#troubleshooting"
    },
    {
      title: "Source Code",
      description: "View on GitHub",
      icon: Github,
      href: "#",
      external: true
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <section id="documentation" className="py-20 relative">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-900/10 to-transparent"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Badge className="bg-gradient-to-r from-indigo-600/20 to-purple-600/20 text-indigo-300 border-indigo-500/30 mb-4">
            <FileText className="w-4 h-4 mr-2" />
            Documentation
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Everything You Need
            </span>
            <br />
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              to Get Started
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Comprehensive documentation covering installation, development, deployment, and troubleshooting. 
            Whether you're a user, developer, or system administrator, we've got you covered.
          </p>
        </motion.div>

        {/* Documentation Sections */}
        <motion.div 
          className="grid lg:grid-cols-3 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {docSections.map((section, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300 group h-full">
                <CardContent className="p-6">
                  {/* Icon and Title */}
                  <div className="flex items-center space-x-4 mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${section.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <section.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-white group-hover:text-purple-300 transition-colors duration-300">
                      {section.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 mb-6 leading-relaxed">
                    {section.description}
                  </p>

                  {/* Items List */}
                  <div className="space-y-2 mb-6">
                    {section.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-center space-x-2">
                        <div className="w-1.5 h-1.5 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full"></div>
                        <span className="text-slate-300 text-sm">{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <Button 
                    className={`w-full bg-gradient-to-r ${section.color} hover:opacity-90 text-white group`}
                    asChild
                  >
                    <Link to="/docs">
                      Read More
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Links */}
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-white mb-8 text-center">
            Quick Links
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickLinks.map((link, index) => (
              <Card 
                key={index}
                className="bg-slate-800/30 border-slate-700/30 backdrop-blur-sm hover:bg-slate-800/50 transition-all duration-300 group cursor-pointer"
              >
                <CardContent className="p-4">
                  {link.external ? (
                    <a href={link.href} className="block">
                      <div className="flex items-center space-x-3 mb-2">
                        <link.icon className="w-5 h-5 text-indigo-400 group-hover:text-purple-400 transition-colors" />
                        <span className="font-semibold text-white group-hover:text-purple-300 transition-colors">
                          {link.title}
                        </span>
                        <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-purple-400 transition-colors ml-auto" />
                      </div>
                      <p className="text-slate-400 text-sm">
                        {link.description}
                      </p>
                    </a>
                  ) : (
                    <Link to={link.href} className="block">
                      <div className="flex items-center space-x-3 mb-2">
                        <link.icon className="w-5 h-5 text-indigo-400 group-hover:text-purple-400 transition-colors" />
                        <span className="font-semibold text-white group-hover:text-purple-300 transition-colors">
                          {link.title}
                        </span>
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-purple-400 transition-colors ml-auto" />
                      </div>
                      <p className="text-slate-400 text-sm">
                        {link.description}
                      </p>
                    </Link>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Help Section */}
        <motion.div 
          className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 rounded-2xl p-8 border border-slate-600/30 backdrop-blur-sm text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <HelpCircle className="w-12 h-12 text-indigo-400 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-white mb-4">
            Need Help?
          </h3>
          <p className="text-slate-300 max-w-2xl mx-auto mb-6">
            Can't find what you're looking for? Our comprehensive documentation covers everything from basic usage 
            to advanced development topics. Still stuck? Reach out to our community for support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="outline" 
              className="border-indigo-500/50 text-indigo-300 hover:bg-indigo-500/10"
              asChild
            >
              <Link to="/docs">
                <FileText className="w-4 h-4 mr-2" />
                Browse All Docs
              </Link>
            </Button>
            <Button 
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
            >
              <HelpCircle className="w-4 h-4 mr-2" />
              Get Support
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Documentation

