import { prisma } from "../database/prisma-client.js";
import type {
  User,
  UserCreate,
  UserRepository,
} from "../interfaces/user.interface.js";

//toda promise é uma função e necessita de um async
class UserRepositoryPrisma implements UserRepository {
  // @ts-ignore
  async create(data: UserCreate): Promise<User> {
    const result = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
      },
    });
    return result;
  }
  async findByEmail(email: string): Promise<User | null> {
    const result = await prisma.user.findFirst({
      where: {
        email,
      },
    });
    return result || null;
  }
}

export { UserRepositoryPrisma };
