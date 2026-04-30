//customer.controller.ts
import { CreateCustomerUseCase } from "../../application/use-cases/customer/create-customer.usecase";
import { GetCustomersUseCase } from "../../application/use-cases/customer/get-all-customers.usecase";
import { GetCustomerByIdUseCase } from "../../application/use-cases/customer/get-customer-by-code.usecase";
import { UpdateCustomerUseCase } from "../../application/use-cases/customer/update-customer.usecase";
import { DeleteCustomerUseCase } from "../../application/use-cases/customer/delete-customer.usecase";


export class CustomerController {
    constructor(
        private readonly createCustomer: CreateCustomerUseCase,
        private readonly getAllCustomers: GetCustomersUseCase,
        private readonly getByCodeCustomer: GetCustomerByIdUseCase,
        private readonly updateCustomer: UpdateCustomerUseCase,
        private readonly deleteCustomer: DeleteCustomerUseCase
    ) {}

    async getAll() {
        try {
            return await this.getAllCustomers.execute();
        } catch (error) {
            return this.handleError(error);
        }
    }

    async getByCode(code: string) {
        try {
            return await this.getByCodeCustomer.execute(code);
        } catch (error) {
            return this.handleError(error);
        }
    }

    async create(data: any) {
        try {
            this.validateCreate(data);
            return await this.createCustomer.execute(data);
        } catch (error) {
            return this.handleError(error);
        }
    }

    async update(code: string, data: any) {
        try {
            return await this.updateCustomer.execute(code, data);
        } catch (error) {
            return this.handleError(error);
        }
    }

    async delete(code: string) {
        try {
            return await this.deleteCustomer.execute(code);
        } catch (error) {
            return this.handleError(error);
        }
    }

    private validateCreate(data: any) {
        if (data.name == null ) throw new Error("Invalid name");
        if (data.email == null ) throw new Error("Invalid email");
    }

    private handleError(error: any) {
        console.error(error);
        return {
            success: false,
            message: error.message || "Internal Server Error",
        };
    }
}
