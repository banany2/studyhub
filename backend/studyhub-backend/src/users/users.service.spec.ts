import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from "./users.service";
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Repository } from 'typeorm';

describe('UsersService', () => {
    let service: UsersService;
    let repo: jest.Mocked<Repository<User>>;

    beforeEach(async () => {

        const repoMock: Partial<jest.Mocked<Repository<User>>> = {
            findOne: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
            delete: jest.fn(),
            find: jest.fn(),
        };

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                UsersService,
                {
                    provide: getRepositoryToken(User),
                    useValue: repoMock,
                },
            ],
        }).compile();

        service = module.get<UsersService>(UsersService);
        repo = module.get(getRepositoryToken(User));
    });

    const baseDto = {
        name: 'Test User',
        email: 'test@mail.com',
        password: 'pass123',
    };

    it('should create user successfully', async () => {
        const dto = { ...baseDto, role: 'student' };

        repo.findOne.mockResolvedValue(null);
        repo.create.mockReturnValue(dto as any);

        repo.save.mockResolvedValue({
            id: 1,
            ...dto,
            role: 'STUDENT',
            grades: [],
            courses: [],
            submissions: [],
        } as any);

        const result = await service.create(dto);

        expect(repo.findOne).toHaveBeenCalledWith({ where: { email: dto.email } });
        expect(dto.role).toBe('STUDENT');
        expect(result).toEqual({
            id: 1,
            name: 'Test User',
            email: 'test@mail.com',
            password: 'pass123',
            role: 'STUDENT',
            grades: [],
            courses: [],
            submissions: [],
        });
    });

    it('should throw error when email already used', async () => {
        const dto = { ...baseDto, role: 'STUDENT' };

        repo.findOne.mockResolvedValue({ id: 5 } as any);

        await expect(service.create(dto)).rejects.toThrow('Email already used');
    });

    it('should throw error when trying to register ADMIN', async () => {
        const dto = { ...baseDto, role: 'ADMIN' };

        repo.findOne.mockResolvedValue(null);

        await expect(service.create(dto)).rejects.toThrow('Cannot register ADMIN');
    });

    it('should set default role STUDENT if role not provided', async () => {
        const dto: any = { ...baseDto };
        delete dto.role;

        repo.findOne.mockResolvedValue(null);
        repo.create.mockReturnValue(dto);

        repo.save.mockResolvedValue({
            id: 1,
            ...dto,
            role: 'STUDENT',
            grades: [],
            courses: [],
            submissions: [],
        } as any);

        const result = await service.create(dto);

        expect(dto.role).toBe('STUDENT');
        expect(result.id).toBe(1);
    });

    it('should uppercase role if provided', async () => {
        const dto: any = { ...baseDto, role: 'teacher' };

        repo.findOne.mockResolvedValue(null);
        repo.create.mockReturnValue(dto);

        repo.save.mockResolvedValue({
            ...dto,
            role: 'TEACHER',
            grades: [],
            courses: [],
            submissions: [],
        } as any);

        await service.create(dto);

        expect(dto.role).toBe('TEACHER');
    });

    it('should call repo.delete with correct id', async () => {
        repo.delete.mockResolvedValue({ affected: 1 } as any);

        const result = await service.remove(10);

        expect(repo.delete).toHaveBeenCalledWith(10);
        expect(result).toEqual({ affected: 1 });
    });

    it('should return all users', async () => {
        const list = [{ id: 1 }, { id: 2 }];
        repo.find.mockResolvedValue(list as any);

        const result = await service.findAll();

        expect(repo.find).toHaveBeenCalled();
        expect(result).toEqual(list);
    });

    it('should return user by email', async () => {
        const items = [{ id: 1, email: 'x@mail.com' }];
        repo.find.mockResolvedValue(items as any);

        const result = await service.findByEmail('x@mail.com');

        expect(repo.find).toHaveBeenCalledWith({ where: { email: 'x@mail.com' } });
        expect(result).toEqual(items);
    });
});
