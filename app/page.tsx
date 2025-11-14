"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Home() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! I'm Claude, an AI assistant. How can I help you today?",
    },
  ]);
  const [inputValue, setInputValue] = useState("");

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    setMessages([
      ...messages,
      { role: "user", content: inputValue },
      {
        role: "assistant",
        content: "I'm a demo interface. The real Claude can help you with writing, analysis, math, coding, and much more!",
      },
    ]);
    setInputValue("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100">
      {/* Navigation */}
      <nav className="border-b border-amber-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-amber-900">Claude</span>
            </div>
            <div className="hidden md:flex md:items-center md:space-x-8">
              <a href="#" className="text-sm font-medium text-gray-700 hover:text-amber-900 transition-colors">
                Product
              </a>
              <a href="#" className="text-sm font-medium text-gray-700 hover:text-amber-900 transition-colors">
                Research
              </a>
              <a href="#" className="text-sm font-medium text-gray-700 hover:text-amber-900 transition-colors">
                Company
              </a>
              <a href="#" className="text-sm font-medium text-gray-700 hover:text-amber-900 transition-colors">
                Pricing
              </a>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-sm font-medium text-gray-700 hover:text-amber-900 transition-colors">
                Sign In
              </button>
              <button className="rounded-lg bg-amber-900 px-4 py-2 text-sm font-medium text-white hover:bg-amber-800 transition-colors">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl font-bold tracking-tight text-amber-950 sm:text-6xl lg:text-7xl">
              Meet Claude
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-xl text-amber-900/80">
              A next-generation AI assistant built to help you work more effectively, think more clearly, and create more freely.
            </p>
            <div className="mt-10 flex items-center justify-center gap-4">
              <button className="rounded-lg bg-amber-900 px-8 py-3 text-base font-medium text-white hover:bg-amber-800 transition-colors shadow-lg hover:shadow-xl">
                Try Claude
              </button>
              <button className="rounded-lg border-2 border-amber-900 px-8 py-3 text-base font-medium text-amber-900 hover:bg-amber-900 hover:text-white transition-colors">
                Learn More
              </button>
            </div>
          </motion.div>

          {/* Chat Interface Demo */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mt-16 max-w-4xl"
          >
            <div className="overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-2xl">
              {/* Chat Header */}
              <div className="border-b border-gray-200 bg-gradient-to-r from-amber-50 to-orange-50 px-6 py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-amber-950">New Conversation</h3>
                    <p className="text-sm text-amber-900/60">Chat with Claude</p>
                  </div>
                  <div className="flex space-x-2">
                    <div className="h-3 w-3 rounded-full bg-amber-400"></div>
                    <div className="h-3 w-3 rounded-full bg-orange-400"></div>
                    <div className="h-3 w-3 rounded-full bg-red-400"></div>
                  </div>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="h-96 overflow-y-auto bg-gradient-to-b from-white to-amber-50/30 p-6">
                <div className="space-y-4">
                  {messages.map((message, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                          message.role === "user"
                            ? "bg-amber-900 text-white"
                            : "bg-white border border-amber-200 text-gray-800"
                        }`}
                      >
                        <p className="text-sm leading-relaxed">{message.content}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Chat Input */}
              <div className="border-t border-gray-200 bg-white p-4">
                <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Message Claude..."
                    className="flex-1 rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-amber-900 px-6 py-3 text-sm font-medium text-white hover:bg-amber-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={!inputValue.trim()}
                  >
                    Send
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl font-bold text-amber-950">Why Claude?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-amber-900/80">
              Claude is designed to be helpful, harmless, and honest in every interaction.
            </p>
          </motion.div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Thoughtful & Nuanced",
                description: "Claude provides carefully considered responses with attention to context and nuance.",
              },
              {
                title: "Safe & Reliable",
                description: "Built with safety at its core, Claude is designed to be helpful while avoiding harmful outputs.",
              },
              {
                title: "Versatile & Capable",
                description: "From writing and analysis to math and coding, Claude can assist with a wide range of tasks.",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-amber-200 bg-white p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <h3 className="text-xl font-semibold text-amber-950">{feature.title}</h3>
                <p className="mt-4 text-gray-700 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mx-auto max-w-4xl"
        >
          <div className="rounded-3xl bg-gradient-to-br from-amber-900 to-orange-800 px-8 py-16 text-center shadow-2xl">
            <h2 className="text-4xl font-bold text-white">Ready to get started?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-amber-100">
              Join thousands of people using Claude to enhance their work and creativity.
            </p>
            <button className="mt-8 rounded-lg bg-white px-8 py-3 text-base font-medium text-amber-900 hover:bg-amber-50 transition-colors shadow-lg hover:shadow-xl">
              Start Using Claude
            </button>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-amber-200 bg-white/80 backdrop-blur-sm px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <h3 className="text-lg font-bold text-amber-900">Claude</h3>
              <p className="mt-2 text-sm text-gray-600">
                AI assistant by Anthropic
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-900">Product</h4>
              <ul className="mt-4 space-y-2">
                <li><a href="#" className="text-sm text-gray-600 hover:text-amber-900 transition-colors">Features</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-amber-900 transition-colors">Pricing</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-amber-900 transition-colors">API</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-900">Company</h4>
              <ul className="mt-4 space-y-2">
                <li><a href="#" className="text-sm text-gray-600 hover:text-amber-900 transition-colors">About</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-amber-900 transition-colors">Research</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-amber-900 transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-900">Legal</h4>
              <ul className="mt-4 space-y-2">
                <li><a href="#" className="text-sm text-gray-600 hover:text-amber-900 transition-colors">Privacy</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-amber-900 transition-colors">Terms</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-amber-900 transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-gray-200 pt-8 text-center">
            <p className="text-sm text-gray-600">
              © 2024 Anthropic. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
