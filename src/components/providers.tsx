'use client'

import { BaseStyles, ThemeProvider } from '@primer/react'
import { StyledComponentsRegistry } from './styled-components-registry'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <StyledComponentsRegistry>
      <ThemeProvider
        colorMode="day"
        dayScheme="light"
        nightScheme="dark"
        preventSSRMismatch
      >
        <BaseStyles>{children}</BaseStyles>
      </ThemeProvider>
    </StyledComponentsRegistry>
  )
}
