import { prismaClient } from "../../prisma/prisma";
import { CreateTransactionInput, UpdateTransactionInput } from "../dtos/input/transaction.input";

export class TransactionService {
    async createTransaction(data: CreateTransactionInput, userId: string) {
        const category = await prismaClient.category.findFirst({
            where: {
                id: data.categoryId,
                userId
            }
        })
        if (!category) throw new Error('Categoria não existe')

        return prismaClient.transaction.create({
            data: {
                description: data.description,
                amount: data.amount,
                type: data.type,
                date: data.date,
                categoryId: data.categoryId,
                userId
            }
        })
    }

    async updateTransaction(id: string, data: UpdateTransactionInput, userId: string) {
        const transaction = await prismaClient.transaction.findFirst({
            where: {
                id,
                userId
            }
        })
        if (!transaction) throw new Error('Transação não existe')
        
        if (data.categoryId) {
            const category = await prismaClient.category.findFirst({
                where: {
                    id: data.categoryId,
                    userId
                }
            })
            if (!category) throw new Error('Categoria não existe')
        }

        return prismaClient.transaction.update({
            where: {
                id,
                userId
            },
            data: {
                description: data.description,
                amount: data.amount,
                type: data.type,
                date: data.date,
                categoryId: data.categoryId
            }
        })
    }

    async deleteTransaction(id: string, userId: string) {
        const transaction = await prismaClient.transaction.findFirst({
            where: {
                id,
                userId
            }
        })
        if (!transaction) throw new Error('Transação não existe')

        return prismaClient.transaction.delete({
            where: {
                id
            }
        })
    }

    async findTransactions(userId: string) {
        return prismaClient.transaction.findMany({
            where: {
                userId
            },
            orderBy: {
                date: 'desc'
            }
        })
    }

    async getTransaction(id: string, userId: string) {
        const transaction = await prismaClient.transaction.findFirst({
            where: {
                id,
                userId
            }
        })
        if (!transaction) throw new Error('Transação não existe')

        return transaction
    }
}