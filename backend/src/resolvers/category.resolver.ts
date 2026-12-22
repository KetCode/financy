import { Arg, FieldResolver, ID, Mutation, Query, Resolver, Root, UseMiddleware } from "type-graphql";
import { CategoryModel } from "../models/category.model";
import { CreateCategoryInput, UpdateCategoryInput } from "../dtos/input/category.input";
import { CategoryService } from "../services/category.service";
import { GqlUser } from "../graphql/decorators/user.decorator";
import { User } from "@prisma/client";
import { IsAuth } from "../middlewares/auth.middleware";
import { UserModel } from "../models/user.model";
import { UserService } from "../services/user.service";

@Resolver(() => CategoryModel)
@UseMiddleware(IsAuth)
export class CategoryResolver {
    private categoryService = new CategoryService()
    private userService = new UserService()

    @Mutation(() => CategoryModel)
    async createCategory(
        @Arg('data', () => CreateCategoryInput) data: CreateCategoryInput, 
        @GqlUser() user: User
    ): Promise<CategoryModel> {
        return this.categoryService.createCategory(data, user.id)
    }

    @Mutation(() => CategoryModel)
    async updateCategory(
        @Arg('id', () => String) id: string,
        @Arg('data', () => UpdateCategoryInput) data: UpdateCategoryInput,
        @GqlUser() user: User
    ): Promise<CategoryModel> {
        return this.categoryService.updateCategory(id, data, user.id)
    }

    @Mutation(() => Boolean)
    async deleteCategory(
        @Arg('id', () => String) id: string,
        @GqlUser() user: User
    ): Promise<boolean> {
        await this.categoryService.deleteCategory(id, user.id)
        return true
    }

    @Query(() => CategoryModel)
    async getCategory(
        @Arg('id', () => String) id: string,
        @GqlUser() user: User
    ): Promise<CategoryModel> {
        return this.categoryService.getCategory(id, user.id)
    }

    @Query(() => [CategoryModel])
    async listCategories(@GqlUser() user: User): Promise<CategoryModel[]> {
        return this.categoryService.findCategories(user.id)
    }

    @FieldResolver(() => UserModel)
    async user(@Root() category: CategoryModel): Promise<UserModel> {
        return await this.userService.findUser(category.userId)
    }
}