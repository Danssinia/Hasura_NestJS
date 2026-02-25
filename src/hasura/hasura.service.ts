import { Global, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { gql, GraphQLClient } from 'graphql-request';

@Injectable()
export class HasuraService {
    private client: GraphQLClient;

    constructor(private config: ConfigService) {
        this.client = new GraphQLClient(
            this.config.get('HASURA_GAPHQL_ENDPOINT')!,
            {
                headers: {
                    'x-hasura-admin-secret' : this.config.get('HASURA_ADMIN_SECRET')!
                }
            }
        )
    }

    //Admin Client - used for auth operations(register,login)
    async adminRequest(query: string, variables?: any){
        return await this.client.request(query, variables);
    }

    //User Client - passes JWT so hasura applies row-level permissions
    getUserClient(token: string) {
        return new GraphQLClient(
            this.config.get('HASURA_GRAPHQL_ENDPOINT')!, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'x-hasura-role': 'user'
                }
            }
        )
    }
}
