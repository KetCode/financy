import type { Category } from "@/types";
import { gql, type TypedDocumentNode } from "@apollo/client";

export const LIST_CATEGORIES: TypedDocumentNode<{ listCategories: Category[] }> = gql`
    query ListCategories {
        listCategories {
            id
            name
            description
            icon
            color
            createdAt
            updatedAt
            userId
            user {
                id
                name
                email
            }
        }
    }
`