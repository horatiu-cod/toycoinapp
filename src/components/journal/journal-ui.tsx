'use client'

import { useJournalProgram } from './journal-data-access'
import { Button } from '@/components/ui/button'

 export function JournalCreate() {
//   const { greet } = useJournalProgram()

   return (
     <Button 
     //onClick={() => greet.mutateAsync()} disabled={greet.isPending}
     >
     </Button>
   )
 }

export function JournalProgram() {
  const { getProgramAccount } = useJournalProgram()

  if (getProgramAccount.isLoading) {
    return <span className="loading loading-spinner loading-lg"></span>
  }
  if (!getProgramAccount.data?.value) {
    return (
      <div className="alert alert-info flex justify-center">
        <span>Program account not found. Make sure you have deployed the program and are on the correct cluster.</span>
      </div>
    )
  }
  return (
    <div className={'space-y-6'}>
      <pre>{JSON.stringify(getProgramAccount.data.value, null, 2)}</pre>
    </div>
  )
}
