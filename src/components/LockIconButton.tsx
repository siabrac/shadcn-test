'use client'

import { LockKeyholeIcon, LockKeyholeOpenIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface LockIconButtonProps {
  isLocked?: boolean
  onClick?: () => void
}

const LockIconButton = ({ isLocked, onClick }: LockIconButtonProps) => {

  return (
    <Button
      variant='outline'
      onClick={onClick}
      aria-label='Toggle dark mode'
      className={cn("size-16 p-2",
        isLocked
          ? 'bg-orange-600/10 border-orange-600 text-orange-600! hover:bg-orange-600/20 focus-visible:border-orange-600 focus-visible:ring-orange-600/20 dark:border-orange-400 dark:text-orange-400! dark:hover:bg-orange-700/10 dark:focus-visible:border-orange-400 dark:focus-visible:ring-orange-400/40'
          : 'border-gray-600 text-gray-600! hover:bg-gray-600/10 focus-visible:border-gray-600 focus-visible:ring-gray-600/20 dark:border-gray-400 dark:text-gray-400! dark:hover:bg-gray-400/10 dark:focus-visible:border-gray-400 dark:focus-visible:ring-gray-400/40'
      )}
    >
      {isLocked ? <LockKeyholeIcon className="size-[80%] shrink-0" /> : <LockKeyholeOpenIcon className="size-[80%] shrink-0" />}
    </Button>
  )
}

export default LockIconButton
