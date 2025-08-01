import React, { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import OnboardingPage from './pages/OnboardingPage'
import DashboardPage from './pages/DashboardPage'
import QuestPage from './pages/QuestPage'
import EventPage from './pages/EventPage'

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-gradient-to-br from-middle-earth-900 via-middle-earth-800 to-middle-earth-700">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/onboarding" element={<OnboardingPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/quest/:questId" element={<QuestPage />} />
            <Route path="/event/:eventId" element={<EventPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </AppProvider>
  )
}

export default App