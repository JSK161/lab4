// Utility function to enable network error simulation programmatically
import { setNetworkError } from '@/services/EventService'

// Enable network error simulation
export function enableNetworkError(): void {
  console.log('Programmatically enabling network error simulation')
  setNetworkError(true)
}

// Disable network error simulation
export function disableNetworkError(): void {
  console.log('Programmatically disabling network error simulation')
  setNetworkError(false)
}