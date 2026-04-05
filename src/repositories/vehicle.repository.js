import prisma from '../database/prisma.js';

const VehicleRepository = {
    findAll(filters, page) {
    return prisma.veiculo.findMany({ 
        where: {
            ativo: true,
            marca: filters.marca || undefined,
            ano: filters.ano || undefined,
            cor: filters.cor || undefined,
            preco: {
                gte: filters.preco?.gte ?? 0,
                lte: filters.preco?.lte ?? Number.MAX_SAFE_INTEGER
            }
        },
        take: 2,
        skip: Math.abs(page - 1) * 2,
        orderBy: { id: 'asc' }
    });
},
    
    findById(id) {
        return prisma.veiculo.findUnique({ where: { id } });
    },
    
    create(data) {
        return prisma.veiculo.create({ data });
    },
    
    update(id, data) {
        return prisma.veiculo.update({ where: { id }, data });
    },

    delete(id) {
        return prisma.veiculo.update({ where: { id }, data: { ativo: false } });
    },

    relatorio() {
        return prisma.veiculo.groupBy({
            where: { ativo: true },
            by: ["marca"],
            _count: { marca: true },
        });
    }
}

export default VehicleRepository;