import type { Category, CategoryInput } from "@/types"
import { gql, type TypedDocumentNode } from "@apollo/client"

export const CREATE_CATEGORY: TypedDocumentNode<{ createCategory: Category },{ data: CategoryInput  }> = gql`
  mutation CreateCategory($data: CreateCategoryInput!) {
    createCategory(data: $data) {
        id
        name
        description
        icon
        color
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

export const UPDATE_CATEGORY: TypedDocumentNode<{ updateCategory: Category },{ id: string; data: CategoryInput  }> = gql`
  mutation UpdateCategory($id: String!, $data: UpdateCategoryInput!) {
    updateCategory(id: $id, data: $data) {
        id
        name
        description
        icon
        color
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

export const DELETE_CATEGORY = gql`
    mutation DeleteCategory($id: String!){
        deleteCategory(id: $id)
    }
`