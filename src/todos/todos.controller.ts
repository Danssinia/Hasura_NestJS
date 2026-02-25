import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { TodosService } from './todos.service';
import type { Request } from 'express';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

// Helper to extract raw token from request header
function extractToken(req: Request): string | undefined {
    return req.headers.authorization?.split(' ')[1];
}
@UseGuards(JwtAuthGuard) // Apply JWT auth guard to all routes in this controller
@Controller('todos')
export class TodosController {
    constructor(
        private todosService: TodosService
    ) {}
    @Get()
    getTodos(@Req() req: Request) {
        const token = extractToken(req)
        return this.todosService.getTodos(token!);
    }

    @Post()
    createTodo(@Req() req: Request, @Body() body: {title: string}) {
        const token = extractToken(req)
        return this.todosService.createTodo(token!, body.title);
    }

    @Patch(':id')
    updateTodo(
        @Param('id') id: string,
        @Req() req: Request,
        @Body() body:{title?: string, is_completed?: boolean}
    ) {
        const token = extractToken(req)
        return this.todosService.updateTodo(token!, id, body)
    }

    @Delete(':id')
    deleteTodo(
        @Param('id') id: string,
        @Req() req: Request
    ) {
        const token =  extractToken(req)
        return this.todosService.deleteTodo(token!, id)
    }
}
