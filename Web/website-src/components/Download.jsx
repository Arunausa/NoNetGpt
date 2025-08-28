import React, { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Download as DownloadIcon, 
  Smartphone, 
  Shield, 
  CheckCircle, 
  AlertCircle,
  Github,
  FileText,
  ExternalLink,
  Copy,
  Check
} from 'lucide-react'
import { motion } from 'framer-motion'

const Download = () => {
  const [copiedCommand, setCopiedCommand] = useState(false)

  const downloadOptions = [
    {
      title: "Direct APK Download",
      description: "Download the ready-to-install APK file for immediate use",
      icon: Smartphone,
      primary: true,
      action: "Download APK",
      size: "~50MB",
      color: "from-blue-600 to-cyan-600"
    },
    {
      title: "Source Code",
      description: "Get the complete source code to build and customize yourself",
      icon: Github,
      action: "View on GitHub",
      size: "Full Project",
      color: "from-purple-600 to-pink-600"
    },
    {
      title: "Documentation",
      description: "Complete setup guide, API docs, and troubleshooting",
      icon: FileText,
      action: "Read Docs",
      size: "Comprehensive",
      color: "from-green-600 to-emerald-600"
    }
  ]

  const systemRequirements = [
    { label: "Android Version", value: "7.0+ (API 24)" },
    { label: "RAM", value: "4GB minimum, 6GB+ recommended" },
    { label: "Storage", value: "16GB+ available space" },
    { label: "Processor", value: "ARM64 recommended" },
    { label: "Internet", value: "Only for model downloads" }
  ]

  const installSteps = [
    {
      step: 1,
      title: "Enable Unknown Sources",
      description: "Go to Settings > Security and enable 'Install from Unknown Sources'"
    },
    {
      step: 2,
      title: "Download APK",
      description: "Download the NoNetGPT APK file to your device"
    },
    {
      step: 3,
      title: "Install App",
      description: "Tap the downloaded APK file and follow installation prompts"
    },
    {
      step: 4,
      title: "Download Models",
      description: "Open the app and download your preferred AI model"
    }
  ]

  const copyCommand = () => {
    const command = "adb install NoNetGPT.apk"
    navigator.clipboard.writeText(command)
    setCopiedCommand(true)
    setTimeout(() => setCopiedCommand(false), 2000)
  }

  return (
    <section id="download" className="py-20 relative">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-900/10 to-transparent"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Badge className="bg-gradient-to-r from-green-600/20 to-blue-600/20 text-green-300 border-green-500/30 mb-4">
            <DownloadIcon className="w-4 h-4 mr-2" />
            Get Started
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Download NoNetGPT
            </span>
            <br />
            <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              Start Chatting Offline
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Get NoNetGPT up and running on your Android device in minutes. 
            Choose from multiple download options and follow our simple installation guide.
          </p>
        </motion.div>

        {/* Download Options */}
        <motion.div 
          className="grid md:grid-cols-3 gap-8 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {downloadOptions.map((option, index) => (
            <Card 
              key={index}
              className={`bg-slate-800/50 border-slate-700/50 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300 group ${
                option.primary ? 'ring-2 ring-blue-500/50' : ''
              }`}
            >
              <CardContent className="p-6 text-center">
                {option.primary && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-4 py-1">
                      Recommended
                    </Badge>
                  </div>
                )}
                
                <div className={`p-4 rounded-xl bg-gradient-to-r ${option.color} w-fit mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <option.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-2">
                  {option.title}
                </h3>
                
                <p className="text-slate-300 mb-4 text-sm">
                  {option.description}
                </p>
                
                <div className="text-slate-400 text-sm mb-6">
                  Size: {option.size}
                </div>
                
                <Button 
                  className={`w-full bg-gradient-to-r ${option.color} hover:opacity-90 text-white group`}
                >
                  {option.action}
                  <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Installation Steps */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-white mb-6">
              Installation Steps
            </h3>
            <div className="space-y-4">
              {installSteps.map((step, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                    {step.step}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-1">
                      {step.title}
                    </h4>
                    <p className="text-slate-300 text-sm">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* ADB Command */}
            <div className="mt-8 p-4 bg-slate-900/50 rounded-lg border border-slate-700/50">
              <h4 className="text-sm font-semibold text-slate-300 mb-2">
                Developer Option (ADB Install):
              </h4>
              <div className="flex items-center space-x-2">
                <code className="flex-1 text-sm text-green-400 bg-slate-800/50 px-3 py-2 rounded">
                  adb install NoNetGPT.apk
                </code>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-slate-600 hover:bg-slate-700"
                  onClick={copyCommand}
                >
                  {copiedCommand ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>
            </div>
          </motion.div>

          {/* System Requirements */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-white mb-6">
              System Requirements
            </h3>
            <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {systemRequirements.map((req, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-slate-700/30 last:border-b-0">
                      <span className="text-slate-300 font-medium">{req.label}</span>
                      <span className="text-white text-sm">{req.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Compatibility Check */}
            <div className="mt-6 space-y-4">
              <h4 className="text-lg font-semibold text-white">
                Compatibility Check
              </h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 bg-green-900/20 border border-green-500/30 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-green-300 text-sm">
                    Works on most Android devices from 2017 onwards
                  </span>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-yellow-900/20 border border-yellow-500/30 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                  <span className="text-yellow-300 text-sm">
                    Performance varies based on device specifications
                  </span>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-blue-900/20 border border-blue-500/30 rounded-lg">
                  <Shield className="w-5 h-5 text-blue-400 flex-shrink-0" />
                  <span className="text-blue-300 text-sm">
                    No special permissions required beyond storage access
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Security Notice */}
        <motion.div 
          className="mt-16 bg-gradient-to-r from-slate-800/50 to-slate-700/50 rounded-2xl p-8 border border-slate-600/30 backdrop-blur-sm text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <Shield className="w-12 h-12 text-green-400 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-white mb-4">
            Safe & Secure Download
          </h3>
          <p className="text-slate-300 max-w-2xl mx-auto">
            Our APK is digitally signed and verified. The app requests only necessary permissions 
            and never transmits your personal data. All AI processing happens locally on your device.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Download

