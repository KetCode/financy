import type { TransactionInput, Transaction } from "@/types"
import { gql, type TypedDocumentNode } from "@apollo/client"

export const CREATE_TRANSACTION: TypedDocumentNode<{ createTransaction: Transaction },{ data: TransactionInput  }> = gql`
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

export const UPDATE_TRANSACTION: TypedDocumentNode<{ updateTransaction: Transaction },{ id: string; data: TransactionInput  }> = gql`
  mutation UpdateTransaction($id: String!, $data: UpdateTransactionInput!) {
    updateTransaction(id: $id, data: $data) {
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

export const DELETE_TRANSACTION = gql`
    mutation DeleteTransaction($id: String!){
        deleteTransaction(id: $id)
    }
`