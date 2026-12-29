"use server"

import listDriverTransactions, {
  type DriverWalletTransactionDTO,
} from "@/actions/wallet/listDriverTransactions"

/** Total matching transactions across every page, not just the loaded one. */
export default async function countDriverTransactions(filter: {
  driverIdentifier: string
  typeOfTransaction: DriverWalletTransactionDTO["typeOfTransaction"]
  status: DriverWalletTransactionDTO["status"]
}): Promise<number> {
  const { paginationMeta } = await listDriverTransactions({
    ...filter,
    limit: 1,
  })
  return paginationMeta.total
}
