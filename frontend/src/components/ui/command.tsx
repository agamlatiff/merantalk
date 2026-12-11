import type { ComponentProps, HTMLAttributes, ReactNode } from 'react'
import { Command as CommandPrimitive } from 'cmdk'
import { MagnifyingGlass } from '@phosphor-icons/react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'

const Command = ({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive>) => (
  <CommandPrimitive
    data-slot="command"
    className={cn(
      'flex h-full w-full flex-col overflow-hidden rounded-2xl bg-white text-slate-900',
      className
    )}
    {...props}
  />
)

type CommandDialogProps = ComponentProps<typeof Dialog> & {
  title?: string
  description?: string
  className?: string
  commandProps?: ComponentProps<typeof CommandPrimitive>
  children?: ReactNode
}

const CommandDialog = ({
  title = 'Pencarian Cepat Kurikulum',
  description = 'Cari unit, pelajaran, atau fitur belajar',
  children,
  className,
  commandProps,
  ...props
}: CommandDialogProps) => (
  <Dialog {...props}>
    <DialogContent
      showCloseButton={false}
      className={cn(
        'top-[10%] sm:top-[12%] translate-y-0 max-w-2xl overflow-hidden rounded-3xl border-2 border-slate-200/95 bg-white p-0 sm:p-0 shadow-[0_24px_56px_-14px_rgba(15,23,42,0.28)]',
        className
      )}
    >
      <DialogTitle className="sr-only">{title}</DialogTitle>
      <DialogDescription className="sr-only">{description}</DialogDescription>
      <Command
        {...commandProps}
        className={cn(
          '[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-brand [&_[cmdk-group-heading]]:font-black [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-slate-400',
          commandProps?.className
        )}
      >
        {children}
      </Command>
    </DialogContent>
  </Dialog>
)

type CommandInputProps = ComponentProps<typeof CommandPrimitive.Input> & {
  wrapperClassName?: string
  rightSlot?: ReactNode
}

const CommandInput = ({
  className,
  wrapperClassName,
  rightSlot,
  ...props
}: CommandInputProps) => (
  <div
    data-slot="command-input-wrapper"
    className={cn('flex items-center gap-3 border-b border-slate-100 px-4 py-3', wrapperClassName)}
  >
    <MagnifyingGlass weight="bold" className="h-5 w-5 shrink-0 text-blue-600" />
    <CommandPrimitive.Input
      data-slot="command-input"
      className={cn(
        'flex-1 min-w-0 bg-transparent font-brand text-sm sm:text-base font-bold text-slate-900 placeholder:text-slate-400 outline-none disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
    {rightSlot}
  </div>
)

const CommandList = ({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive.List>) => (
  <CommandPrimitive.List
    data-slot="command-list"
    className={cn('max-h-[58vh] overflow-y-auto overflow-x-hidden p-2 space-y-2', className)}
    {...props}
  />
)

const CommandEmpty = ({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive.Empty>) => (
  <CommandPrimitive.Empty
    data-slot="command-empty"
    className={cn('py-10 px-4 text-center text-sm text-slate-500', className)}
    {...props}
  />
)

const CommandGroup = ({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive.Group>) => (
  <CommandPrimitive.Group
    data-slot="command-group"
    className={cn('overflow-hidden space-y-1', className)}
    {...props}
  />
)

const CommandSeparator = ({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive.Separator>) => (
  <CommandPrimitive.Separator
    data-slot="command-separator"
    className={cn('-mx-1 h-px bg-slate-100', className)}
    {...props}
  />
)

const CommandItem = ({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive.Item>) => (
  <CommandPrimitive.Item
    data-slot="command-item"
    className={cn(
      'relative flex cursor-pointer select-none items-center gap-3 rounded-2xl border border-transparent px-3 py-2.5 text-sm outline-none transition-colors data-[selected=true]:border-blue-200/90 data-[selected=true]:bg-blue-50/90 data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50',
      className
    )}
    {...props}
  />
)

const CommandShortcut = ({ className, ...props }: HTMLAttributes<HTMLSpanElement>) => (
  <span
    data-slot="command-shortcut"
    className={cn('ml-auto text-[11px] font-mono tracking-wider text-slate-400', className)}
    {...props}
  />
)

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
}
