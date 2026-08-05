'use client'

import * as React from 'react'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { Moon, Sun, Monitor } from 'lucide-react'
import { useTheme } from '@/lib/hooks/useTheme'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgb(var(--border))] bg-transparent text-[rgb(var(--foreground))] transition-colors hover:bg-[rgb(var(--muted))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2"
          aria-label="Toggle theme"
        >
          <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </button>
      </DropdownMenu.Trigger>
      
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className="z-50 min-w-[8rem] overflow-hidden rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-1 text-[rgb(var(--foreground))] shadow-lg animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95"
        >
          <DropdownMenu.Item
            onClick={() => setTheme('light')}
            className={`cursor-pointer relative flex w-full select-none items-center rounded-md px-2 py-1.5 text-sm outline-none transition-colors data-[highlighted]:bg-[rgb(var(--muted))] data-[disabled]:pointer-events-none data-[disabled]:opacity-50 ${
              theme === 'light' ? 'bg-[rgb(var(--muted))] font-medium text-violet-600 dark:text-violet-400' : ''
            }`}
          >
            <Sun className="mr-2 h-4 w-4" />
            Light
          </DropdownMenu.Item>
          
          <DropdownMenu.Item
            onClick={() => setTheme('dark')}
            className={`cursor-pointer relative flex w-full select-none items-center rounded-md px-2 py-1.5 text-sm outline-none transition-colors data-[highlighted]:bg-[rgb(var(--muted))] data-[disabled]:pointer-events-none data-[disabled]:opacity-50 ${
              theme === 'dark' ? 'bg-[rgb(var(--muted))] font-medium text-violet-600 dark:text-violet-400' : ''
            }`}
          >
            <Moon className="mr-2 h-4 w-4" />
            Dark
          </DropdownMenu.Item>
          
          <DropdownMenu.Item
            onClick={() => setTheme('system')}
            className={`cursor-pointer relative flex w-full select-none items-center rounded-md px-2 py-1.5 text-sm outline-none transition-colors data-[highlighted]:bg-[rgb(var(--muted))] data-[disabled]:pointer-events-none data-[disabled]:opacity-50 ${
              theme === 'system' ? 'bg-[rgb(var(--muted))] font-medium text-violet-600 dark:text-violet-400' : ''
            }`}
          >
            <Monitor className="mr-2 h-4 w-4" />
            System
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}
