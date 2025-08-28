import React, { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  FileText, 
  Download, 
  Settings, 
  Code, 
  HelpCircle,
  ChevronRight,
  ChevronDown,
  ExternalLink,
  Copy,
  Check,
  AlertCircle,
  CheckCircle,
  Info
} from 'lucide-react'
import { motion } from 'framer-motion'

const DocsPage = () => {
  const [activeSection, setActiveSection] = useState('installation')
  const [copiedCode, setCopiedCode] = useState('')

  const sections = [
    {
      id: 'installation',
      title: 'Installation Guide',
      icon: Download,
      content: {
        overview: 'Get NoNetGPT up and running on your Android device in minutes.',
        steps: [
          {
            title: 'System Requirements',
            content: `Before installing NoNetGPT, ensure your device meets these requirements:
            
• Android 7.0+ (API level 24)
• 4GB RAM minimum (6GB+ recommended)
• 16GB+ available storage space
• ARM64 processor (recommended)
• Internet connection (only for model downloads)`
          },
          {
            title: 'Download APK',
            content: `Download the latest NoNetGPT APK from our official release page. The APK file is approximately 50MB and is digitally signed for security.`
          },
          {
            title: 'Enable Unknown Sources',
            content: `Since NoNetGPT is not available on Google Play Store, you need to enable installation from unknown sources:

1. Go to Settings > Security
2. Enable "Install from Unknown Sources" or "Allow from this source"
3. Some newer Android versions require per-app permission`
          },
          {
            title: 'Install Application',
            content: `Once you've enabled unknown sources:

1. Locate the downloaded NoNetGPT APK file
2. Tap on the file to begin installation
3. Follow the installation prompts
4. Grant necessary permissions when requested`
          }
        ]
      }
    },
    {
      id: 'models',
      title: 'Model Management',
      icon: Settings,
      content: {
        overview: 'Learn how to download, manage, and switch between different AI models.',
        steps: [
          {
            title: 'Available Models',
            content: `NoNetGPT supports three main models:

• **Phi-2 (2.2GB)**: Compact model for basic conversations
• **Phi-3 (3.3GB)**: Balanced performance and quality
• **Mistral 7B (7.3GB)**: Highest quality responses`
          },
          {
            title: 'Downloading Models',
            content: `To download a model:

1. Open NoNetGPT app
2. Tap the model selector button
3. Choose "Model Selection"
4. Tap "Download" next to your preferred model
5. Wait for download to complete (may take several minutes)`
          },
          {
            title: 'Switching Models',
            content: `You can switch between downloaded models at any time:

1. Go to Model Selection screen
2. Toggle the switch next to the model you want to activate
3. Only one model can be active at a time
4. The change takes effect immediately`
          }
        ]
      }
    },
    {
      id: 'api',
      title: 'API Reference',
      icon: Code,
      content: {
        overview: 'Technical documentation for developers working with NoNetGPT.',
        steps: [
          {
            title: 'Architecture Overview',
            content: `NoNetGPT follows a clean architecture pattern:

• **Presentation Layer**: Activities, Fragments, ViewModels
• **Business Logic**: Repositories, Use Cases
• **Data Layer**: Room Database, Model Files
• **Infrastructure**: Inference Engine, File Management`
          },
          {
            title: 'Key Components',
            content: `Main components of the application:

• **ChatRepository**: Manages conversations and messages
• **ModelRepository**: Handles model downloads and activation
• **LLMInferenceEngine**: Processes AI model inference
• **PreferenceManager**: Manages app settings and preferences`
          },
          {
            title: 'Database Schema',
            content: `Room database entities:

• **ChatMessage**: Individual chat messages
• **Conversation**: Chat conversation metadata
• **AIModel**: Model information and status`
          }
        ]
      }
    },
    {
      id: 'troubleshooting',
      title: 'Troubleshooting',
      icon: HelpCircle,
      content: {
        overview: 'Common issues and their solutions.',
        steps: [
          {
            title: 'Installation Issues',
            content: `**App won't install:**
• Check if "Unknown Sources" is enabled
• Ensure you have enough storage space
• Try restarting your device

**Parse error during installation:**
• Re-download the APK file (may be corrupted)
• Check Android version compatibility`
          },
          {
            title: 'Model Download Problems',
            content: `**Download fails or is slow:**
• Check internet connection stability
• Try downloading during off-peak hours
• Ensure sufficient storage space

**Model won't activate:**
• Verify download completed successfully
• Restart the application
• Clear app cache if necessary`
          },
          {
            title: 'Performance Issues',
            content: `**App is slow or crashes:**
• Close other apps to free up RAM
• Try using a smaller model (Phi-2)
• Restart your device
• Check available storage space

**Responses are very slow:**
• This is normal for on-device AI
• Consider switching to a smaller model
• Ensure your device isn't overheating`
          }
        ]
      }
    }
  ]

  const copyCode = (code) => {
    navigator.clipboard.writeText(code)
    setCopiedCode(code)
    setTimeout(() => setCopiedCode(''), 2000)
  }

  const currentSection = sections.find(s => s.id === activeSection)

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Badge className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 text-blue-300 border-blue-500/30 mb-4">
            <FileText className="w-4 h-4 mr-2" />
            Documentation
          </Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              NoNetGPT
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Documentation
            </span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Complete guide to installing, using, and developing with NoNetGPT. 
            Find everything you need to get started with offline AI conversations.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <motion.div 
            className="lg:col-span-1"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm sticky top-24">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-white mb-4">
                  Table of Contents
                </h3>
                <nav className="space-y-2">
                  {sections.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full flex items-center space-x-3 p-3 rounded-lg text-left transition-all duration-200 ${
                        activeSection === section.id
                          ? 'bg-purple-600/20 text-purple-300 border border-purple-500/30'
                          : 'text-slate-300 hover:bg-slate-700/50 hover:text-purple-300'
                      }`}
                    >
                      <section.icon className="w-4 h-4 flex-shrink-0" />
                      <span className="text-sm font-medium">{section.title}</span>
                      {activeSection === section.id ? (
                        <ChevronDown className="w-4 h-4 ml-auto" />
                      ) : (
                        <ChevronRight className="w-4 h-4 ml-auto" />
                      )}
                    </button>
                  ))}
                </nav>
              </CardContent>
            </Card>
          </motion.div>

          {/* Main Content */}
          <motion.div 
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
              <CardContent className="p-8">
                {/* Section Header */}
                <div className="flex items-center space-x-4 mb-6">
                  <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl">
                    <currentSection.icon className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">
                    {currentSection.title}
                  </h2>
                </div>

                {/* Overview */}
                <div className="mb-8 p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                    <p className="text-blue-300">
                      {currentSection.content.overview}
                    </p>
                  </div>
                </div>

                {/* Content Steps */}
                <div className="space-y-8">
                  {currentSection.content.steps.map((step, index) => (
                    <div key={index} className="border-l-2 border-purple-500/30 pl-6">
                      <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                        <span className="w-6 h-6 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3">
                          {index + 1}
                        </span>
                        {step.title}
                      </h3>
                      <div className="prose prose-invert max-w-none">
                        <div className="text-slate-300 leading-relaxed whitespace-pre-line">
                          {step.content}
                        </div>
                      </div>
                      
                      {/* Code Examples for API section */}
                      {activeSection === 'api' && index === 1 && (
                        <div className="mt-4 bg-slate-900/50 rounded-lg p-4 border border-slate-700/50">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-slate-400">Example: ChatRepository Usage</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => copyCode('val chatRepository = ChatRepository(database.chatDao())\nchatRepository.sendMessage(conversationId, message, isFromUser = true)')}
                              className="text-slate-400 hover:text-white"
                            >
                              {copiedCode === 'val chatRepository = ChatRepository(database.chatDao())\nchatRepository.sendMessage(conversationId, message, isFromUser = true)' ? (
                                <Check className="w-4 h-4" />
                              ) : (
                                <Copy className="w-4 h-4" />
                              )}
                            </Button>
                          </div>
                          <pre className="text-green-400 text-sm overflow-x-auto">
                            <code>{`val chatRepository = ChatRepository(database.chatDao())
chatRepository.sendMessage(conversationId, message, isFromUser = true)`}</code>
                          </pre>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 mt-12 pt-8 border-t border-slate-700/50">
                  {activeSection === 'installation' && (
                    <Button 
                      className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download APK
                    </Button>
                  )}
                  <Button 
                    variant="outline" 
                    className="border-slate-600 text-slate-300 hover:bg-slate-700"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Source Code
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Additional Resources */}
            <div className="mt-8 grid md:grid-cols-2 gap-6">
              <Card className="bg-green-900/20 border-green-500/30 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <CheckCircle className="w-6 h-6 text-green-400" />
                    <h3 className="text-lg font-semibold text-white">Quick Start</h3>
                  </div>
                  <p className="text-green-300 text-sm mb-4">
                    Get NoNetGPT running in under 5 minutes with our streamlined installation process.
                  </p>
                  <Button 
                    size="sm" 
                    className="bg-green-600 hover:bg-green-700 text-white"
                    onClick={() => setActiveSection('installation')}
                  >
                    Start Here
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-yellow-900/20 border-yellow-500/30 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <AlertCircle className="w-6 h-6 text-yellow-400" />
                    <h3 className="text-lg font-semibold text-white">Need Help?</h3>
                  </div>
                  <p className="text-yellow-300 text-sm mb-4">
                    Check our troubleshooting guide for solutions to common issues and problems.
                  </p>
                  <Button 
                    size="sm" 
                    className="bg-yellow-600 hover:bg-yellow-700 text-white"
                    onClick={() => setActiveSection('troubleshooting')}
                  >
                    Get Support
                  </Button>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default DocsPage

