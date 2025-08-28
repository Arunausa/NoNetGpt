import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Shield, 
  Zap, 
  Smartphone, 
  Database, 
  MessageSquare, 
  Download,
  Cpu,
  Lock,
  Wifi
} from 'lucide-react'
import { motion } from 'framer-motion'

const Features = () => {
  const features = [
    {
      icon: Shield,
      title: "Complete Privacy",
      description: "All conversations stay on your device. No data is ever transmitted to external servers, ensuring complete privacy and security.",
      badge: "Privacy First",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Zap,
      title: "100% Offline",
      description: "Works completely without internet connection. Once models are downloaded, you can chat anywhere, anytime.",
      badge: "No Internet",
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: MessageSquare,
      title: "ChatGPT-like Interface",
      description: "Familiar and intuitive chat interface with Material Design 3, providing the same experience as popular online chatbots.",
      badge: "Familiar UI",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Cpu,
      title: "Multiple AI Models",
      description: "Choose from Phi-2, Phi-3, and Mistral 7B models. Each optimized for different device capabilities and use cases.",
      badge: "3+ Models",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Database,
      title: "Local Storage",
      description: "Chat history and settings are stored locally using Room database with full offline synchronization.",
      badge: "Local Data",
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: Smartphone,
      title: "Mobile Optimized",
      description: "Built specifically for Android with efficient resource management, battery optimization, and responsive design.",
      badge: "Android 7.0+",
      color: "from-teal-500 to-green-500"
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
    <section id="features" className="py-20 relative">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Badge className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 text-purple-300 border-purple-500/30 mb-4">
            <Zap className="w-4 h-4 mr-2" />
            Powerful Features
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Everything You Need for
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Offline AI Conversations
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            NoNetGPT combines the power of large language models with the convenience of mobile apps, 
            all while keeping your data completely private and secure.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300 group h-full">
                <CardContent className="p-6">
                  {/* Icon and Badge */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${feature.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <Badge variant="outline" className="border-slate-600 text-slate-400 text-xs">
                      {feature.badge}
                    </Badge>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-purple-300 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-slate-300 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info Section */}
        <motion.div 
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 rounded-2xl p-8 border border-slate-600/30 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-white mb-4">
              Why Choose NoNetGPT?
            </h3>
            <div className="grid md:grid-cols-3 gap-8 mt-8">
              <div className="flex flex-col items-center">
                <div className="p-4 bg-gradient-to-r from-red-500/20 to-pink-500/20 rounded-full mb-4">
                  <Lock className="w-8 h-8 text-red-400" />
                </div>
                <h4 className="font-semibold text-white mb-2">No Data Collection</h4>
                <p className="text-slate-300 text-sm">
                  Unlike online services, we never collect, store, or analyze your conversations.
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="p-4 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-full mb-4">
                  <Wifi className="w-8 h-8 text-green-400" />
                </div>
                <h4 className="font-semibold text-white mb-2">Always Available</h4>
                <p className="text-slate-300 text-sm">
                  Works in airplane mode, remote areas, or anywhere without internet connectivity.
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="p-4 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full mb-4">
                  <Download className="w-8 h-8 text-blue-400" />
                </div>
                <h4 className="font-semibold text-white mb-2">One-Time Setup</h4>
                <p className="text-slate-300 text-sm">
                  Download models once and use forever. No subscriptions or recurring costs.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Features

