import type { CreateTransactionInput, Transaction } from "@/types"
import { gql, type TypedDocumentNode } from "@apollo/client"

export const CREATE_TRANSACTION: TypedDocumentNode<{ createTransaction: Transaction },{ data: CreateTransactionInput  }> = gql`
  mutation CreateTransaction($data: CreateTransactionInput!) {
    createTransaction(data: $data) {
        id
        description
        amount
        type
        date
        userId
        categoryId
        category {
            id
            name
            description
            icon
            color
        }
        createdAt
        updatedAt
    }
  }
`