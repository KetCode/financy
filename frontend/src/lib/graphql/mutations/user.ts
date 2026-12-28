import type { User } from "@/types";
import { gql, type TypedDocumentNode } from "@apollo/client";

export const UPDATE_USER: TypedDocumentNode<{ updateUser: User}, { id: string; data: { name: string }}> = gql`
    mutation UpdateUser( $id: String!, $data: UpdateUserInput!) {
        updateUser(id: $id, data: $data) {
            id
            name
            email
        }
    }
`