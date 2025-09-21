"use client"
import React from "react"

const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-100 font-sans text-gray-800">
      {/* Header */}
      <header className="bg-white shadow-md fixed top-0 w-full z-10">
        <nav className="flex justify-between items-center max-w-6xl mx-auto p-4">
          <h1 className="text-2xl font-bold text-green-700">Abdul Rehman</h1>
          <div className="space-x-6">
            <a href="#" className="hover:text-green-600 font-medium">Home</a>
            <a href="#features" className="hover:text-green-600 font-medium">Features</a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 text-center px-6 bg-gradient-to-r from-green-50 via-teal-50 to-green-100">
        <h2 className="text-5xl font-extrabold mb-6 text-green-700">
          Welcome to Abdul Rehman's Website
        </h2>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-8">
          Ye ek modern aur professional website hai jo Next.js 15 aur Tailwind CSS
          ke sath design ki gayi hai. Simple, responsive aur fast.
        </p>
        <img
          src="/hero.jpg"
          alt="Professional Hero"
          className="mx-auto rounded-3xl shadow-xl w-72 h-72 max-w-2xl border-4 border-green-300"
        />
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-12 text-green-700">
          Key Features
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-white rounded-2xl shadow-lg border-t-4 border-green-500 hover:shadow-xl transition">
            <h4 className="text-xl font-semibold mb-3">Fast Performance</h4>
            <p className="text-gray-600">
              Next.js 15 aur Tailwind CSS ke sath super fast aur optimized performance.
            </p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-lg border-t-4 border-teal-500 hover:shadow-xl transition">
            <h4 className="text-xl font-semibold mb-3">Responsive Design</h4>
            <p className="text-gray-600">
              Har device par perfectly adjust hoti hai — mobile, tablet, aur desktop.
            </p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-lg border-t-4 border-orange-500 hover:shadow-xl transition">
            <h4 className="text-xl font-semibold mb-3">Clean Code</h4>
            <p className="text-gray-600">
              Simple aur maintainable code jo professional projects ke liye best hai.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white shadow-inner py-6 text-center text-gray-600 text-sm">
        © {new Date().getFullYear()} Abdul Rehman. All rights reserved.
      </footer>
    </div>
  )
}

export default HomePage
