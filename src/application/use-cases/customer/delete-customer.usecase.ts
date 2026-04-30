import type {CustomerRepository} from "../../../domain/repositories/customerRepository.repository";

export class DeleteCustomerUseCase {
    constructor(private readonly repository: CustomerRepository) {}

    async execute(code: string) {
        const existing = await this.repository.findById(code);

        if (!existing) {
            throw new Error("Customer not found");
        }

        await this.repository.delete(code);

        return {
            success: true,
            message: "Customer deleted",
        };
    }
}