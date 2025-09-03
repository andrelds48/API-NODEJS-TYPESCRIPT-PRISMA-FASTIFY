import type {
  UserRepository,
  User,
  UserCreate,
} from "../interfaces/user.interface.js";
import { UserRepositoryPrisma } from "../repositories/user.repository.js";

class UserUseCase {
  private UserRepository: UserRepository;
  constructor() {
    this.UserRepository = new UserRepositoryPrisma();
  }

  async create({ name, email }: UserCreate): Promise<User> {
    const verifyIfUserExists = await this.UserRepository.findByEmail(email);

    if (verifyIfUserExists) {
      throw new Error("User already exists");
    }
    const result = await this.UserRepository.create({ name, email });

    return result;
  }
}

export { UserUseCase };
