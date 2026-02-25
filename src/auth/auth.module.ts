import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { HasuraService } from 'src/hasura/hasura.service';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (config: ConfigService) => ({
        secret: config.get('JWT_SECRET') || "happynewyear",
        signOptions: { expiresIn: '60s' }
    }),
  })
  ],
  controllers: [AuthController],
  providers: [AuthService,HasuraService]
})
export class AuthModule {}
