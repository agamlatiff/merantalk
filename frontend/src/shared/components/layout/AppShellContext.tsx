import { createContext, useContext } from 'react'

export const AppShellContext = createContext(false)

/**
 * Returns true when rendered inside PersistentAppShell so nested <AppLeftSidebar />
 * instances avoid unmounting/duplicating during lazy route navigation.
 */
export const useIsInsideAppShell = () => useContext(AppShellContext)
