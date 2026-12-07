import {
  Controller,
  Get,
  Body,
  Patch,
  Param,
  Delete,
  Req,
  UseGuards,
  ParseIntPipe,
  ForbiddenException,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from 'prisma/src/generated/prisma/client';
import type { RequestWithId } from 'src/utils/interfaces/requestWithId';
import { AuthGuard } from 'src/auth/guards/auth.guard';

@UseGuards(AuthGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // @Post()
  // async create(@Body() createUser: CreateUserDto): Promise<User> {
  //   const newUser = await this.usersService.create(createUser);
  //   return newUser;
  // }

  @Get()
  async findAll(): Promise<User[]> {
    const allUsers = await this.usersService.findAll();
    return allUsers;
  }

  @Get('myprofile')
  async getMyProfile(@Req() request: RequestWithId): Promise<User> {
    return await this.usersService.findByIdOrThrow(request.id);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<User> {
    const user = await this.usersService.findByIdOrThrow(id);
    return user;
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
    @Req() request: RequestWithId,
  ): Promise<User> {
    //on vérifie que c'est bien une modification sur son propre profil ou par COACH
    if (!(await this.usersService.isSelfOrCoach(request.id, id))) {
      throw new ForbiddenException();
    }

    //Si la requête demande à modifier le role ET c'est pas COACH qui en fait la demande, on bloque
    if (
      updateUserDto.role !== undefined &&
      !(await this.usersService.isCoach(request.id))
    ) {
      throw new ForbiddenException();
    }

    const updatedUser = await this.usersService.update(id, updateUserDto);
    return updatedUser;
  }

  @Delete(':id')
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @Req() request: RequestWithId,
  ): Promise<string> {
    //on vérifie que c'est bien une modification sur son propre profil ou par COACH
    if (!(await this.usersService.isSelfOrCoach(request.id, id))) {
      throw new ForbiddenException();
    }
    return await this.usersService.remove(id);
  }
}
