import React, { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight, MessageSquare, Settings, Download } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import chatImage from '../assets/nonetgpt_main_chat.png'
import modelsImage from '../assets/nonetgpt_model_selection.png'
import settingsImage from '../assets/nonetgpt_settings.png'

const Screenshots = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const screenshots = [
    {
      image: chatImage,
      title: "Main Chat Interface",
      description: "Clean, intuitive chat interface with Material Design 3. Features message bubbles, typing indicators, and smooth animations.",
      icon: MessageSquare,
      features: ["Real-time responses", "Message history", "Dark theme", "Smooth animations"]
    },
    {
      image: modelsImage,
      title: "Model Selection",
      description: "Easy model management with download progress, size information, and one-tap activation. Choose the perfect model for your device.",
      icon: Download,
      features: ["Multiple models", "Download progress", "Size optimization", "Easy switching"]
    },
    {
      image: settingsImage,
      title: "Settings & Configuration",
      description: "Comprehensive settings panel for customizing your experience. Manage themes, chat history, storage, and privacy options.",
      icon: Settings,
      features: ["Theme options", "Privacy controls", "Storage management", "Chat history"]
    }
  ]

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % screenshots.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length)
  }

  return (
    <section id="screenshots" className="py-20 relative">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/10 to-transparent"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Badge className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 text-blue-300 border-blue-500/30 mb-4">
            <MessageSquare className="w-4 h-4 mr-2" />
            App Screenshots
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              See NoNetGPT in
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Action
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Explore the beautiful, intuitive interface designed for seamless offline AI conversations. 
            Every screen is crafted with attention to detail and user experience.
          </p>
        </motion.div>

        {/* Screenshot Carousel */}
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Screenshot Display */}
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="relative max-w-sm mx-auto">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-2xl scale-110"></div>
                
                {/* Phone Mockup */}
                <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-3 shadow-2xl">
                  <div className="bg-black rounded-2xl overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.img 
                        key={currentIndex}
                        src={screenshots[currentIndex].image}
                        alt={screenshots[currentIndex].title}
                        className="w-full h-auto"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.3 }}
                      />
                    </AnimatePresence>
                  </div>
                </div>

                {/* Navigation Buttons */}
                <div className="absolute top-1/2 -translate-y-1/2 -left-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full w-10 h-10 p-0 bg-slate-800/80 border-slate-600 hover:bg-slate-700"
                    onClick={prevSlide}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                </div>
                <div className="absolute top-1/2 -translate-y-1/2 -right-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full w-10 h-10 p-0 bg-slate-800/80 border-slate-600 hover:bg-slate-700"
                    onClick={nextSlide}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Dots Indicator */}
              <div className="flex justify-center space-x-2 mt-6">
                {screenshots.map((_, index) => (
                  <button
                    key={index}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex 
                        ? 'bg-blue-500 w-8' 
                        : 'bg-slate-600 hover:bg-slate-500'
                    }`}
                    onClick={() => setCurrentIndex(index)}
                  />
                ))}
              </div>
            </motion.div>

            {/* Screenshot Info */}
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Icon and Title */}
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl">
                      {React.createElement(screenshots[currentIndex].icon, { className: "w-6 h-6 text-white" })}
                    </div>
                    <h3 className="text-2xl font-bold text-white">
                      {screenshots[currentIndex].title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-lg text-slate-300 mb-6">
                    {screenshots[currentIndex].description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wide">
                      Key Features
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      {screenshots[currentIndex].features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                          <span className="text-slate-300 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>

        {/* Feature Cards */}
        <motion.div 
          className="grid md:grid-cols-3 gap-6 mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {screenshots.map((screenshot, index) => (
            <Card 
              key={index}
              className={`bg-slate-800/50 border-slate-700/50 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300 cursor-pointer ${
                index === currentIndex ? 'ring-2 ring-blue-500/50' : ''
              }`}
              onClick={() => setCurrentIndex(index)}
            >
              <CardContent className="p-6 text-center">
                  <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl w-fit mx-auto mb-4">
                    {React.createElement(screenshot.icon, { className: "w-6 h-6 text-white" })}
                  </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {screenshot.title}
                </h3>
                <p className="text-slate-400 text-sm">
                  {screenshot.description.split('.')[0]}.
                </p>
              </CardContent>
            </Card>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Screenshots

