import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Crown, Sword, Home, User, Calendar } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Header() {
  const { state } = useApp()
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <header className="bg-middle-earth-900 border-b-2 border-ring-gold shadow-lg" role="banner">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-middle-earth-900 rounded-lg"
            aria-label="Quest Companion - Go to homepage"
          >
            <div className="relative" aria-hidden="true">
              <Crown className="w-8 h-8 text-ring-gold group-hover:glow-ring transition-all duration-300" />
              <Sword className="w-6 h-6 text-ring-silver absolute -right-2 -bottom-1" />
            </div>
            <div>
              <h1 className="text-2xl font-medieval font-bold text-ring-gold text-shadow">
                Quest Companion
              </h1>
              <p className="text-xs text-middle-earth-300">
                Middle-earth Bachelor Adventures
              </p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center space-x-6" role="navigation" aria-label="Main navigation">
            <Link
              to="/"
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring-gold ${
                isActive('/') 
                  ? 'bg-ring-gold text-middle-earth-900 font-semibold' 
                  : 'text-middle-earth-300 hover:text-ring-gold hover:bg-middle-earth-800'
              }`}
              aria-current={isActive('/') ? 'page' : undefined}
            >
              <Home className="w-4 h-4" aria-hidden="true" />
              <span>Home</span>
            </Link>

            {state.user && (
              <>
                <Link
                  to="/dashboard"
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring-gold ${
                    isActive('/dashboard') 
                      ? 'bg-ring-gold text-middle-earth-900 font-semibold' 
                      : 'text-middle-earth-300 hover:text-ring-gold hover:bg-middle-earth-800'
                  }`}
                  aria-current={isActive('/dashboard') ? 'page' : undefined}
                >
                  <User className="w-4 h-4" aria-hidden="true" />
                  <span>Dashboard</span>
                </Link>

                {state.currentEvent && (
                  <Link
                    to={`/event/${state.currentEvent.id}`}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring-gold ${
                      location.pathname.includes('/event') 
                        ? 'bg-ring-gold text-middle-earth-900 font-semibold' 
                        : 'text-middle-earth-300 hover:text-ring-gold hover:bg-middle-earth-800'
                    }`}
                    aria-current={location.pathname.includes('/event') ? 'page' : undefined}
                  >
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                    <span>Current Event</span>
                  </Link>
                )}
              </>
            )}
          </nav>

          {/* User Info */}
          {state.user && (
            <div className="flex items-center space-x-3" role="complementary" aria-label="User information">
              <div className="text-right">
                <p className="text-ring-gold font-semibold">{state.user.name}</p>
                <p className="text-xs text-middle-earth-400">Fellowship Leader</p>
              </div>
              <div className="w-10 h-10 bg-ring-gold rounded-full flex items-center justify-center" aria-hidden="true">
                <User className="w-6 h-6 text-middle-earth-900" />
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
