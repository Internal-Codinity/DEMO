"use client"

import Link from "next/link"
import { useState } from "react"
import { useAppContext } from "@/context/app-context"
import { Moon, Sun, Bell, Search, Menu, X, ChevronDown, User } from "lucide-react"

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const {
    isDarkMode,
    toggleDarkMode,
    hasUnreadNotifications,
    notificationCount,
    markNotificationsAsRead,
    isSearchModalOpen,
    setSearchModalOpen,
    isLoggedIn,
    setIsLoggedIn,
    isLoginModalOpen,
    setLoginModalOpen,
    isSignupModalOpen,
    setSignupModalOpen,
    isGoingLive,
    setGoingLive,
  } = useAppContext()

  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false)
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
      <div className="mx-auto flex max-w-7xl items-center justify-between p-4">
        <div className="flex items-center space-x-4">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-xl font-bold text-gray-900 dark:text-white">Teach in Public</span>
          </Link>

          <div className="hidden space-x-4 md:flex">
            <Link
              href="/explore"
              className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
            >
              Explore
            </Link>
            <Link
              href="/courses"
              className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
            >
              Courses
            </Link>
            <Link href="/live" className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
              Live
            </Link>
            <Link href="/events" className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
              Events
            </Link>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={() => setSearchModalOpen(true)}
            className="rounded-full p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
          </button>

          <button
            onClick={toggleDarkMode}
            className="rounded-full p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          <div className="relative">
            <button
              onClick={() => {
                setIsNotificationsOpen(!isNotificationsOpen)
                if (isNotificationsOpen) {
                  markNotificationsAsRead()
                }
              }}
              className="relative rounded-full p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" />
              {hasUnreadNotifications && (
                <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                  {notificationCount}
                </span>
              )}
            </button>

            {isNotificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-md bg-white p-4 shadow-lg dark:bg-gray-800">
                <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">Notifications</h3>
                <div className="space-y-2">
                  <div className="rounded-md p-2 hover:bg-gray-100 dark:hover:bg-gray-700">
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      New course available: Advanced React Patterns
                    </p>
                  </div>
                  <div className="rounded-md p-2 hover:bg-gray-100 dark:hover:bg-gray-700">
                    <p className="text-sm text-gray-600 dark:text-gray-300">Your teaching request has been accepted</p>
                  </div>
                  <div className="rounded-md p-2 hover:bg-gray-100 dark:hover:bg-gray-700">
                    <p className="text-sm text-gray-600 dark:text-gray-300">New event: Web Development Workshop</p>
                  </div>
                </div>
                <button
                  onClick={markNotificationsAsRead}
                  className="mt-2 w-full rounded-md bg-gray-100 p-2 text-sm text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                >
                  Mark all as read
                </button>
              </div>
            )}
          </div>

          {isLoggedIn ? (
            <>
              <button
                onClick={() => setGoingLive(!isGoingLive)}
                className={`hidden rounded-md px-4 py-2 text-sm font-medium text-white md:block ${
                  isGoingLive ? "bg-red-500 hover:bg-red-600" : "bg-blue-500 hover:bg-blue-600"
                }`}
              >
                {isGoingLive ? "End Stream" : "Go Live"}
              </button>

              <div className="relative">
                <button
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="flex items-center space-x-1 rounded-full p-1 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                  <div className="h-8 w-8 overflow-hidden rounded-full bg-gray-200">
                    <User className="h-full w-full p-1" />
                  </div>
                  <ChevronDown className="h-4 w-4" />
                </button>

                {isProfileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-md bg-white p-2 shadow-lg dark:bg-gray-800">
                    <Link
                      href="/profile"
                      className="block rounded-md p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
                    >
                      Profile
                    </Link>
                    <Link
                      href="/dashboard"
                      className="block rounded-md p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
                    >
                      Dashboard
                    </Link>
                    <Link
                      href="/settings"
                      className="block rounded-md p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
                    >
                      Settings
                    </Link>
                    <button
                      onClick={() => setIsLoggedIn(false)}
                      className="w-full rounded-md p-2 text-left text-red-500 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="hidden space-x-2 md:flex">
              <button
                onClick={() => setLoginModalOpen(true)}
                className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                Login
              </button>
              <button
                onClick={() => setSignupModalOpen(true)}
                className="rounded-md bg-blue-500 px-4 py-2 text-sm font-medium text-white hover:bg-blue-600"
              >
                Sign Up
              </button>
            </div>
          )}

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="rounded-md p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 md:hidden"
            aria-label="Menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="border-t border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900 md:hidden">
          <div className="space-y-2">
            <Link
              href="/explore"
              className="block rounded-md p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              Explore
            </Link>
            <Link
              href="/courses"
              className="block rounded-md p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              Courses
            </Link>
            <Link
              href="/live"
              className="block rounded-md p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              Live
            </Link>
            <Link
              href="/events"
              className="block rounded-md p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              Events
            </Link>

            {isLoggedIn ? (
              <>
                <Link
                  href="/profile"
                  className="block rounded-md p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                  Profile
                </Link>
                <Link
                  href="/dashboard"
                  className="block rounded-md p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => setGoingLive(!isGoingLive)}
                  className={`mt-2 w-full rounded-md p-2 text-center text-white ${
                    isGoingLive ? "bg-red-500" : "bg-blue-500"
                  }`}
                >
                  {isGoingLive ? "End Stream" : "Go Live"}
                </button>
                <button
                  onClick={() => setIsLoggedIn(false)}
                  className="mt-2 w-full rounded-md bg-red-500 p-2 text-center text-white"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="mt-4 space-y-2">
                <button
                  onClick={() => setLoginModalOpen(true)}
                  className="w-full rounded-md border border-gray-300 p-2 text-center text-gray-700 dark:border-gray-600 dark:text-gray-300"
                >
                  Login
                </button>
                <button
                  onClick={() => setSignupModalOpen(true)}
                  className="w-full rounded-md bg-blue-500 p-2 text-center text-white"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Login Modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="w-full max-w-md rounded-lg bg-white p-6 dark:bg-gray-800">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Login</h2>
              <button
                onClick={() => setLoginModalOpen(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setIsLoggedIn(true)
                setLoginModalOpen(false)
              }}
              className="space-y-4"
            >
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                    Remember me
                  </label>
                </div>
                <div className="text-sm">
                  <a href="#" className="text-blue-600 hover:text-blue-500 dark:text-blue-400">
                    Forgot password?
                  </a>
                </div>
              </div>
              <button
                type="submit"
                className="w-full rounded-md bg-blue-500 p-2 text-center text-white hover:bg-blue-600"
              >
                Login
              </button>
            </form>
            <div className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
              Don&apos;t have an account?{" "}
              <button
                onClick={() => {
                  setLoginModalOpen(false)
                  setSignupModalOpen(true)
                }}
                className="text-blue-600 hover:text-blue-500 dark:text-blue-400"
              >
                Sign up
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Signup Modal */}
      {isSignupModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="w-full max-w-md rounded-lg bg-white p-6 dark:bg-gray-800">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Sign Up</h2>
              <button
                onClick={() => setSignupModalOpen(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setIsLoggedIn(true)
                setSignupModalOpen(false)
              }}
              className="space-y-4"
            >
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>
              <div>
                <label htmlFor="signup-email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Email
                </label>
                <input
                  type="email"
                  id="signup-email"
                  className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>
              <div>
                <label htmlFor="signup-password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Password
                </label>
                <input
                  type="password"
                  id="signup-password"
                  className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="confirm-password"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Confirm Password
                </label>
                <input
                  type="password"
                  id="confirm-password"
                  className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>
              <div className="flex items-center">
                <input
                  id="terms"
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700"
                  required
                />
                <label htmlFor="terms" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                  I agree to the{" "}
                  <a href="#" className="text-blue-600 hover:text-blue-500 dark:text-blue-400">
                    Terms and Conditions
                  </a>
                </label>
              </div>
              <button
                type="submit"
                className="w-full rounded-md bg-blue-500 p-2 text-center text-white hover:bg-blue-600"
              >
                Sign Up
              </button>
            </form>
            <div className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
              Already have an account?{" "}
              <button
                onClick={() => {
                  setSignupModalOpen(false)
                  setLoginModalOpen(true)
                }}
                className="text-blue-600 hover:text-blue-500 dark:text-blue-400"
              >
                Login
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Search Modal */}
      {isSearchModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="w-full max-w-2xl rounded-lg bg-white p-6 dark:bg-gray-800">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Search</h2>
              <button
                onClick={() => setSearchModalOpen(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <form className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for courses, events, or topics..."
                  className="w-full rounded-md border border-gray-300 p-2 pl-10 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                />
              </div>
            </form>
            <div className="mb-4">
              <h3 className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Popular Searches</h3>
              <div className="flex flex-wrap gap-2">
                <button className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600">
                  React
                </button>
                <button className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600">
                  Next.js
                </button>
                <button className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600">
                  TypeScript
                </button>
                <button className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600">
                  Tailwind CSS
                </button>
              </div>
            </div>
            <div>
              <h3 className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Recent Searches</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between rounded-md p-2 hover:bg-gray-100 dark:hover:bg-gray-700">
                  <span className="text-gray-600 dark:text-gray-300">Advanced React Patterns</span>
                  <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex items-center justify-between rounded-md p-2 hover:bg-gray-100 dark:hover:bg-gray-700">
                  <span className="text-gray-600 dark:text-gray-300">GraphQL Tutorial</span>
                  <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex items-center justify-between rounded-md p-2 hover:bg-gray-100 dark:hover:bg-gray-700">
                  <span className="text-gray-600 dark:text-gray-300">Web Development Bootcamp</span>
                  <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
