import { Injectable } from '@nestjs/common';
import { HasuraService } from 'src/hasura/hasura.service';
import { AuthDto } from './auth.dto';
import { gql } from 'graphql-request';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        private hasuraService: HasuraService,
        private jwtService: JwtService
    ) {}
    
    async register(authDto: AuthDto) {
        const { email, password} = authDto;
        //check if user exixts
        const checkQuery = gql `
        query($email: String!) {
            users(where: {email: {_eq: $email}}) { id }
            }    
        `;

         

        const existingUser: any= await this.hasuraService.adminRequest(checkQuery, {email});
        if(existingUser.users.length > 0) {
            throw new Error("Email already registered")
        }

        //hash password
        const password_hash = await bcrypt.hash(password, 10);

        //insert user
        const mutation = gql `
        mutation($email: String!, $password_hash: String!){
        insert_users_one(object: {email: $email, password_hash: $password_hash}){
            id
            email
            }
        }
        `;
        const result: any = await this.hasuraService.adminRequest(mutation, {email, password_hash});
        const newUser = result.insert_users_one;
        const token =  await this.signToken(newUser.id, newUser.email);
        return {
            newUser:{id: newUser.id, email: newUser.email},
            token
        };
    }

    //token generation using JWT
    private signToken(userId: string, email: string) {
        const payload = {
            sub: userId, email,
            //there are hasura specific claims it reads from the JWT
            'https://hasura.io/jwt/claims': {
                'x-hasura-allowed-roles' : ['user'],
                'x-hasura-default-role' : 'user',
                'x-hasura-user-id' : userId
            }
        }
        //sign the token with the payload and return
        return this.jwtService.sign(payload);
    }
}
