import type {ProductRepository} from "../../../domain/repositories/productRepository.repository";

export class GetAllProductsUseCase {
    constructor(private readonly repository: ProductRepository) {}

    async execute() {
        const products = await this.repository.findAll();

        return {
            success: true,
            data: products,
        };
    }
}