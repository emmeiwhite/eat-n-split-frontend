// Single place to configure cookies and base URL

import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000'

export const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true, // crucial: include cookies (connect.sid) on every request
  headers: {
    'Content-Type': 'application/json'
  }
})

// Optional: central error handling / interceptors here
api.interceptors.response.use(
  res => res,
  err => {
    // small convenience: normalize 401 handling elsewhere if desired
    return Promise.reject(err)
  }
)
