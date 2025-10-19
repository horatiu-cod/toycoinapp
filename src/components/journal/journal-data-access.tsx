'use client'

import { getJournalProgram, getJournalProgramId } from '@project/anchor'
import { useConnection } from '@solana/wallet-adapter-react'
import { Cluster } from '@solana/web3.js'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { useCluster } from '../cluster/cluster-data-access'
import { useAnchorProvider } from '../solana/solana-provider'
import { useTransactionToast } from '../use-transaction-toast'
import { toast } from 'sonner'

export function useJournalProgram() {
  const { connection } = useConnection()
  const { cluster } = useCluster()
  const transactionToast = useTransactionToast()
  const provider = useAnchorProvider()
  const programId = useMemo(() => getJournalProgramId(cluster.network as Cluster), [cluster])
  const program = useMemo(() => getJournalProgram(provider, programId), [provider, programId])

  const getProgramAccount = useQuery({
    queryKey: ['get-program-account', { cluster }],
    queryFn: () => connection.getParsedAccountInfo(programId),
  })

// const greet = useMutation({
//     mutationKey: ['basic', 'greet', { cluster }],
//     mutationFn: () => program.methods.greet().rpc(),
//     onSuccess: (signature) => {
//       transactionToast(signature)
//     },
//     onError: () => {
//       toast.error('Failed to run program')
//     },
//   })

  return {
    program,
    programId,
    getProgramAccount,
    //greet,
  }
}
