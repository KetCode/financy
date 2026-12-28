import { LIST_TRANSACTIONS } from "@/lib/graphql/queries/transaction";
import { useQuery } from "@apollo/client/react";

export function useTransactions() {
    const {data, loading, error, refetch} = useQuery(LIST_TRANSACTIONS)
    const transactions = data?.listTransactions || []

    return {
        transactions, loading, error, refetch
    }
}