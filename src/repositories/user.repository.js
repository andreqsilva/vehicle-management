import prisma from '../database/prisma.js';

const UserRepository = {
    findEmail(email) {
        return prisma.usuario.findUnique({ where: { email } });
    },

    create(data) {
        return prisma.usuario.create({ data });
    }
}

export default UserRepository;