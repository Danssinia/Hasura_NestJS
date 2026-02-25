import { Injectable } from '@nestjs/common';
import { gql } from 'graphql-request';
import { HasuraService } from 'src/hasura/hasura.service';

@Injectable()
export class TodosService {
    constructor(
        private hasuraService: HasuraService
    ) {}

    //code to create teh todos
    async getTodos(token: string) {
        const client = this.hasuraService.getUserClient(token);
        const query = gql `
            query {
                todos {
                    id
                    title
                    is_completed
                    created_at
                    }
                }
                `;
            const result: any = await client.request(query)
            //i will check this later whta will happen if  i return just result
            return result.todos;
    }

    //code to create the todo
    async createTodo(token: string, title: string) {
        const client = this.hasuraService.getUserClient(token);

        const mutation = gql `
            mutation ($title: String!) {
                insert_todos_one(object: {title: $title}) {
                    id
                    title
                    is_completed
                    created_at}} 
            `
            const result: any = await client.request(mutation, {title})
            return result.insert_todos_one;
    }

    //code to update the todo
    async updateTodo(token: string, id: string, body:{title?: string, is_completed?:boolean}) {
        const client = this.hasuraService.getUserClient(token);

        const mutation = gql `
            mutation ($id: uuid!, $changes: todos_set_input!) {
                update_todos_by_pk(pk_columns: {id: $id}, _set: $changes) {
                    id
                    title
                    is_completed
                    created_at}}`

            const result: any = await client.request(mutation, {id, changes: body})
            return result.update_todos_by_pk;
    }

    //code to delete the todo
    async deleteTodo(token: string, id: string) {
        const client = this.hasuraService.getUserClient(token);

        const mutation = gql `
            mutation ($id: uuid!) {
                delete_todos_by_pk(id: $id) {
                    id}}`
            const result: any = await client.request(mutation, {id})
            return result.delete_todos_by_pk;
    }
}
