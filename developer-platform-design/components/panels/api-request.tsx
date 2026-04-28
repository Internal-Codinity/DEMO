"use client"

// Sample API collections
const collections = [
  {
    id: "auth",
    name: "Authentication",
    requests: [
      { id: "login", name: "Login", method: "POST", url: "/api/auth/login" },
      { id: "register", name: "Register", method: "POST", url: "/api/auth/register" },
      { id: "refresh", name: "Refresh Token", method: "POST", url: "/api/auth/refresh" },
    ],
  },
  {
    id: "users",
    name: "Users",
    requests
