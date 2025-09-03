import type {
  Contact,
  ContactCreate,
  ContactRepository,
} from "../interfaces/contacts.interface.js";
import type { UserRepository } from "../interfaces/user.interface.js";
import { ContactRepositoryPrisma } from "../repositories/contacts.repository.js";
import { UserRepositoryPrisma } from "../repositories/user.repository.js";

class ContactUseCase {
  private ContactRepository: ContactRepository;
  private userRepository: UserRepository;
  constructor() {
    this.ContactRepository = new ContactRepositoryPrisma();
    this.userRepository = new UserRepositoryPrisma();
  }

  async create({ email, name, phone, userEmail }: ContactCreate) {
    //emial do usuário logado
    //buscar o usuário pelo email
    //se nao existir, retornar erro
    //se existir criar o contato
    // antes de criar o contato, validar se ele ja existe pelo telefone ou email

    const user = await this.userRepository.findByEmail(userEmail);
    if (!user) {
      throw new Error("User not found");
    }

    const verifyIfExistsContact =
      await this.ContactRepository.findByEmailOrPhone(email, phone);
    if (verifyIfExistsContact) {
      throw new Error("Contact already exists");
    }
    const contact = await this.ContactRepository.create({
      email,
      name,
      phone,
      userId: user.id,
    });
    return contact;
  }
  async listAllContacts(userEmail: string) {
    const user = await this.userRepository.findByEmail(userEmail);

    if (!user) throw new Error("User not found");

    const contacts = await this.ContactRepository.findAllContacts(user.id);

    return contacts;
  }
  async updateContact({ id, name, email, phone }: Contact) {
    const data = await this.ContactRepository.updateContact({
      id,
      name,
      email,
      phone,
    });
    return data;
  }
  async deleteContact(id: string) {
    const data = await this.ContactRepository.deleteContact(id);
    return data;
  }
}

export { ContactUseCase };

// 07a1c22b-7a54-44ce-ad00-f27b87414ba9
