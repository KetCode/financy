import { LIST_CATEGORIES } from "@/lib/graphql/queries/category";
import { useQuery } from "@apollo/client/react";

export function useCategories() {
    const {data, loading, error, refetch} = useQuery(LIST_CATEGORIES)
    const categories = data?.listCategories || []

    return {
        categories, loading, error, refetch
    }
}