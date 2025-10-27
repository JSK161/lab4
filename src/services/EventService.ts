import axios from 'axios'

const apiClient = axios.create({
  baseURL: 'https://my-json-server.typicode.com/gaoyifeng123/DB',
  withCredentials: false,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json'
  }
})

// For testing network error handling
class NetworkSimulator {
  private _simulateError: boolean = false
  
  get simulateError(): boolean {
    return this._simulateError
  }
  
  set simulateError(value: boolean) {
    this._simulateError = value
    console.log('Network error simulation set to:', value)
  }
}

// Create singleton instance
export const networkSimulator = new NetworkSimulator()

// Export a simple function to toggle the error simulation
export function toggleNetworkError(): boolean {
  networkSimulator.simulateError = !networkSimulator.simulateError
  return networkSimulator.simulateError
}

// Export a function to set the error simulation state
export function setNetworkError(state: boolean): boolean {
  networkSimulator.simulateError = state
  return networkSimulator.simulateError
}

export default {
  getEvents(perPage: Number, page: Number) {
    if (networkSimulator.simulateError) {
      return Promise.reject(new Error('Network Error: Connection failed'))
    }
    return apiClient.get('/events?_limit=' + perPage + '&_page=' + page)
  },
  getEvent(id: number) {
    if (networkSimulator.simulateError) {
      return Promise.reject(new Error('Network Error: Connection failed'))
    }
    return apiClient.get('/events/' + id)
  }
}