import type { Transaction } from "@/types"
import { gql, type TypedDocumentNode } from "@apollo/client"

export const LIST_TRANSACTIONS: TypedDocumentNode<{ listTransactions: Transaction[] }> = gql`
    query ListTransactions {
        listTransactions {
            id
            description
            amount
            type
            date
            categoryId
            category {
                id
                name
                description
                icon
                color
                createdAt
                updatedAt
            }
            userId
            user {
                id
                name
                email
            }
            createdAt
            updatedAt
        }
    }
`