import { useSyncExternalStore } from 'react'

const nichts = () => () => {}

// false beim Vorrendern und beim ersten (hydrierenden) Render, danach true.
// Für Inhalte, die vom heutigen Datum abhängen und sonst nicht zum vorgerenderten HTML passen.
export const useImBrowser = () => useSyncExternalStore(nichts, () => true, () => false)
