import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Cpu, 
  HardDrive, 
  Zap, 
  Brain, 
  CheckCircle, 
  ArrowRight,
  Smartphone,
  Tablet,
  Monitor
} from 'lucide-react'
import { motion } from 'framer-motion'

const Models = () => {
  const models = [
    {
      name: "Phi-2",
      size: "2.2GB",
      description: "Compact and efficient model perfect for basic conversations and quick responses.",
      features: [
        "Fast inference speed",
        "Low memory usage",
        "Good for basic Q&A",
        "Ideal for older devices"
      ],
      specs: {
        ram: "4GB+",
        storage: "3GB",
        speed: "Very Fast",
        quality: "Good"
      },
      recommended: "Entry Level",
      color: "from-green-500 to-emerald-500",
      icon: Smartphone
    },
    {
      name: "Phi-3",
      size: "3.3GB",
      description: "Balanced model offering excellent performance with moderate resource requirements.",
      features: [
        "Balanced performance",
        "Good response quality",
        "Moderate resource usage",
        "Versatile use cases"
      ],
      specs: {
        ram: "6GB+",
        storage: "4GB",
        speed: "Fast",
        quality: "Very Good"
      },
      recommended: "Most Popular",
      color: "from-blue-500 to-cyan-500",
      icon: Tablet,
      popular: true
    },
    {
      name: "Mistral 7B",
      size: "7.3GB",
      description: "Most capable model with superior knowledge and reasoning abilities.",
      features: [
        "Highest quality responses",
        "Advanced reasoning",
        "Extensive knowledge base",
        "Best for complex tasks"
      ],
      specs: {
        ram: "8GB+",
        storage: "8GB",
        speed: "Moderate",
        quality: "Excellent"
      },
      recommended: "Premium",
      color: "from-purple-500 to-pink-500",
      icon: Monitor
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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
    <section id="models" className="py-20 relative">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Badge className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 text-purple-300 border-purple-500/30 mb-4">
            <Brain className="w-4 h-4 mr-2" />
            AI Models
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Choose Your Perfect
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              AI Model
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Select from our carefully curated collection of GGUF models, each optimized for different 
            device capabilities and use cases. All models run completely offline on your device.
          </p>
        </motion.div>

        {/* Models Grid */}
        <motion.div 
          className="grid lg:grid-cols-3 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {models.map((model, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className={`relative bg-slate-800/50 border-slate-700/50 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300 group h-full ${
                model.popular ? 'ring-2 ring-blue-500/50' : ''
              }`}>
                {/* Popular Badge */}
                {model.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-4 py-1">
                      Most Popular
                    </Badge>
                  </div>
                )}

                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${model.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <model.icon className="w-6 h-6 text-white" />
                    </div>
                    <Badge variant="outline" className="border-slate-600 text-slate-400">
                      {model.recommended}
                    </Badge>
                  </div>
                  <CardTitle className="text-2xl text-white group-hover:text-purple-300 transition-colors duration-300">
                    {model.name}
                  </CardTitle>
                  <div className="flex items-center space-x-2">
                    <HardDrive className="w-4 h-4 text-slate-400" />
                    <span className="text-lg font-semibold text-slate-300">{model.size}</span>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <p className="text-slate-300 leading-relaxed">
                    {model.description}
                  </p>

                  {/* Specifications */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-700/30 rounded-lg p-3">
                      <div className="text-xs text-slate-400 mb-1">RAM Required</div>
                      <div className="text-sm font-semibold text-white">{model.specs.ram}</div>
                    </div>
                    <div className="bg-slate-700/30 rounded-lg p-3">
                      <div className="text-xs text-slate-400 mb-1">Storage</div>
                      <div className="text-sm font-semibold text-white">{model.specs.storage}</div>
                    </div>
                    <div className="bg-slate-700/30 rounded-lg p-3">
                      <div className="text-xs text-slate-400 mb-1">Speed</div>
                      <div className="text-sm font-semibold text-white">{model.specs.speed}</div>
                    </div>
                    <div className="bg-slate-700/30 rounded-lg p-3">
                      <div className="text-xs text-slate-400 mb-1">Quality</div>
                      <div className="text-sm font-semibold text-white">{model.specs.quality}</div>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-2">
                    {model.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span className="text-slate-300 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <Button 
                    className={`w-full bg-gradient-to-r ${model.color} hover:opacity-90 text-white group`}
                    asChild
                  >
                    <a href="#download">
                      Choose {model.name}
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Comparison Table */}
        <motion.div 
          className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700/50 backdrop-blur-sm"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            Model Comparison
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-3 px-4 text-slate-300 font-semibold">Model</th>
                  <th className="text-center py-3 px-4 text-slate-300 font-semibold">Size</th>
                  <th className="text-center py-3 px-4 text-slate-300 font-semibold">RAM</th>
                  <th className="text-center py-3 px-4 text-slate-300 font-semibold">Speed</th>
                  <th className="text-center py-3 px-4 text-slate-300 font-semibold">Quality</th>
                  <th className="text-center py-3 px-4 text-slate-300 font-semibold">Best For</th>
                </tr>
              </thead>
              <tbody>
                {models.map((model, index) => (
                  <tr key={index} className="border-b border-slate-700/50 hover:bg-slate-700/20 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg bg-gradient-to-r ${model.color}`}>
                          <model.icon className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-white font-semibold">{model.name}</span>
                      </div>
                    </td>
                    <td className="text-center py-3 px-4 text-slate-300">{model.size}</td>
                    <td className="text-center py-3 px-4 text-slate-300">{model.specs.ram}</td>
                    <td className="text-center py-3 px-4">
                      <Badge variant="outline" className="border-slate-600 text-slate-300">
                        {model.specs.speed}
                      </Badge>
                    </td>
                    <td className="text-center py-3 px-4">
                      <Badge variant="outline" className="border-slate-600 text-slate-300">
                        {model.specs.quality}
                      </Badge>
                    </td>
                    <td className="text-center py-3 px-4 text-slate-300 text-sm">
                      {model.recommended}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Additional Info */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 rounded-xl p-6 border border-purple-500/20">
            <Cpu className="w-8 h-8 text-purple-400 mx-auto mb-4" />
            <h4 className="text-lg font-semibold text-white mb-2">
              All Models Support GGUF Format
            </h4>
            <p className="text-slate-300 max-w-2xl mx-auto">
              Our models use the efficient GGUF format, optimized for mobile devices with quantization 
              and compression techniques that maintain quality while reducing resource usage.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Models

