import { File, Paths } from 'expo-file-system'

// The opt-in is saved, so metrics continue after a restart until it is switched off
const file = new File(Paths.document, 'metrics-opt-in')

export function loadMetricsOptIn(): boolean {
  try {
    return file.exists && file.textSync() === 'true'
  } catch (err) {
    console.error(err)
    return false
  }
}

export function saveMetricsOptIn(enabled: boolean) {
  try {
    file.write(String(enabled))
  } catch (err) {
    console.error(err)
  }
}
