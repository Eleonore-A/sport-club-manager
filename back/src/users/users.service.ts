import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { RoleEnum, User } from 'prisma/src/generated/prisma/client';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateUserDto): Promise<User> {
    const newUser = await this.prisma.user.create({ data });
    return newUser;
  }

  async findAll(): Promise<User[]> {
    const allUsers = await this.prisma.user.findMany();
    return allUsers;
  }

  async findByIdOrThrow(id: number): Promise<User> {
    const user = await this.prisma.user.findUniqueOrThrow({ where: { id } });
    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return await this.prisma.user.findUnique({
      where: { email },
      omit: { password: false },
    });
  }

  async countByEmail(email: string): Promise<number> {
    return await this.prisma.user.count({ where: { email } });
  }

  async update(id: number, data: UpdateUserDto): Promise<User> {
    const updatedUser = await this.prisma.user.update({
      where: { id },
      data,
    });
    return updatedUser;
  }

  async remove(id: number): Promise<string> {
    await this.prisma.user.delete({ where: { id } });
    return `Utilisateur #${id} supprimé`;
  }

  async isCoach(id: number) {
    return (await this.findByIdOrThrow(id)).role === RoleEnum.COACH;
  }

  async isSelfOrCoach(
    currentUserId: number,
    targetId: number,
  ): Promise<boolean> {
    return currentUserId === targetId || (await this.isCoach(currentUserId));
  }
}
