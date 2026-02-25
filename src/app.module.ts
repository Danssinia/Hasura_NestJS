import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HasuraService } from './hasura/hasura.service';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { HasuraModule } from './hasura/hasura.module';
import { TodosModule } from './todos/todos.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    AuthModule,
    HasuraModule,
    TodosModule
  ],
  controllers: [AppController],
  providers: [AppService, HasuraService],
  exports: [HasuraService]
})
export class AppModule {}
