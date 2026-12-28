import { prismaClient } from "../../prisma/prisma";
import { CreateCategoryInput, UpdateCategoryInput } from "../dtos/input/category.input";

export class CategoryService {
    async createCategory(data: CreateCategoryInput, userId: string) {
        const findCategory = await prismaClient.category.findUnique({
            where: {
                name_userId: {
                    name: data.name,
                    userId
                }
            }
        })
        if (findCategory) throw new Error('Categoria já cadastrada')

        return prismaClient.category.create({
            data: {
                name: data.name,
                description: data.description,
                icon: data.icon,
                color: data.color,
                userId
            }
        })
    }

    async updateCategory(id: string, data: UpdateCategoryInput, userId: string) {
        const category = await prismaClient.category.findFirst({
            where: {
                id,
                userId
            }
        })
        if (!category) throw new Error('Categoria não existe')
    
        if (data.name) {
            const findCategory = await prismaClient.category.findFirst({
                where: {
                    name: data.name,
                    userId,
                    NOT: {
                        id
                    }
                }
            })
            if (findCategory) throw new Error('Categoria já cadastrada')
        }

        return prismaClient.category.update({
            where: {
                id
            },
            data: {
                name: data.name,
                description: data.description,
                icon: data.icon,
                color: data.color,
            }
        })
    }

    async deleteCategory(id: string, userId: string) {
        const category = await prismaClient.category.findFirst({
            where: {
                id,
                userId
            }
        })
        if (!category) throw new Error('Categoria não existe')

        return prismaClient.category.delete({
            where: {
                id
            }
        })
    }

    async getCategory(id: string, userId: string) {
        const category = await prismaClient.category.findFirst({
            where: {
                id,
                userId
            }
        })
        if (!category) throw new Error('Categoria não existe')

        return category
    }

    async findCategories(userId: string) {
        return prismaClient.category.findMany({
            where: {
                userId
            },
            orderBy: {
                name: 'asc'
            }
        })
    }
}