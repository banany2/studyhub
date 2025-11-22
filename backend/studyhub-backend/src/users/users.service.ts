import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import {CreateUserDto} from "./dto/create-user.dto";

@Injectable()
export class UsersService {
    constructor(@InjectRepository(User) private repo: Repository<User>) {}

    async create(dto: CreateUserDto) {
        const exists = await this.repo.findOne({ where: { email: dto.email } });

        if (exists) {
            throw new Error('Email already used');
        }

        if (dto.role?.toUpperCase() === "ADMIN") {
            throw new Error("Cannot register ADMIN");
        }

        if (dto.role) {
            dto.role = dto.role.toUpperCase();
        } else {
            dto.role = "STUDENT";
        }

        const user = this.repo.create(dto);
        return this.repo.save(user);
    }

    async remove(id: number) {
        return this.repo.delete(id);
    }

    findAll() {
        return this.repo.find();
    }
    async findByEmail(email: string) {
        return this.repo.find({
            where: { email }
        });
    }


}
