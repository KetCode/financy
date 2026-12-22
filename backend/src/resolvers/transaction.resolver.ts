import { Arg, FieldResolver, Mutation, Query, Resolver, Root, UseMiddleware } from "type-graphql";
import { TransactionModel } from "../models/transaction.model";
import { IsAuth } from "../middlewares/auth.middleware";
import { TransactionService } from "../services/transaction.service";
import { CreateTransactionInput, UpdateTransactionInput } from "../dtos/input/transaction.input";
import { User } from "@prisma/client";
import { GqlUser } from "../graphql/decorators/user.decorator";
import { UserService } from "../services/user.service";
import { CategoryService } from "../services/category.service";
import { CategoryModel } from "../models/category.model";
import { UserModel } from "../models/user.model";

@Resolver(() => TransactionModel)
@UseMiddleware(IsAuth)
export class TransactionResolver {
    private transactionService = new TransactionService()
    private userService = new UserService()
    private categoryService = new CategoryService()

    @Mutation(() => TransactionModel)
    async createTransaction(
        @Arg('data', () => CreateTransactionInput) data: CreateTransactionInput, 
        @GqlUser() user: User
    ): Promise<TransactionModel> {
        return this.transactionService.createTransaction(data, user.id)
    }

    @Mutation(() => TransactionModel)
    async updateTransaction(
        @Arg('id', () => String) id: string,
        @Arg('data', () => UpdateTransactionInput) data: UpdateTransactionInput, 
        @GqlUser() user: User
    ): Promise<TransactionModel> {
        return this.transactionService.updateTransaction(id, data, user.id)
    }

    @Mutation(() => Boolean)
    async deleteTransaction(
        @Arg('id', () => String) id: string,
        @GqlUser() user: User
    ): Promise<boolean> {
        await this.transactionService.deleteTransaction(id, user.id)
        return true
    }

    @Query(() => TransactionModel)
    async getTransaction(
        @Arg('id', () => String) id: string,
        @GqlUser() user: User
    ): Promise<TransactionModel> {
        return this.transactionService.getTransaction(id, user.id)
    }

    @Query(() => [TransactionModel])
    async listTransactions(@GqlUser() user: User): Promise<TransactionModel[]> {
        return this.transactionService.findTransactions(user.id)
    }

    @FieldResolver(() => CategoryModel)
    async category(@Root() transaction: TransactionModel, @GqlUser() user: User): Promise<CategoryModel> {
        return await this.categoryService.getCategory(transaction.categoryId, user.id)
    }

    @FieldResolver(() => UserModel)
    async user(@Root() transaction: TransactionModel): Promise<UserModel> {
        return await this.userService.findUser(transaction.userId)
    }
}
