import { Elysia } from "elysia";
import { productRoutes } from "./interfaces/routes/product.routes";
import { ProductController } from "./interfaces/controllers/product.controller";
import { customerRoutes } from "./interfaces/routes/customer.routes";
import { CustomerController } from "./interfaces/controllers/customer.controller";

// repo products
import { ProductRepositoryImpl } from "./infraestructure/repositories/product.repository.impl";
// repo customers
import { CustomerRepositoryImpl } from "./infraestructure/repositories/customer.repository.impl";



// use cases products
import { GetAllProductsUseCase } from "./application/use-cases/product/get-all-products.usecase";
import { GetProductByCodeUseCase } from "./application/use-cases/product/get-product-by-code.usecase";
import { CreateProductUseCase } from "./application/use-cases/product/create-product.usecase";
import { UpdateProductUseCase } from "./application/use-cases/product/update-product.usecase";
import { DeleteProductUseCase } from "./application/use-cases/product/delete-product.usecase";

//use cases customers 
import { GetCustomersUseCase } from "./application/use-cases/customer/get-all-customers.usecase";
import { GetCustomerByIdUseCase } from "./application/use-cases/customer/get-customer-by-code.usecase";
import { CreateCustomerUseCase } from "./application/use-cases/customer/create-customer.usecase";
import { UpdateCustomerUseCase } from "./application/use-cases/customer/update-customer.usecase";
import { DeleteCustomerUseCase } from "./application/use-cases/customer/delete-customer.usecase";

const server = new Elysia();

// 🔹 Repository
const productRepository = new ProductRepositoryImpl();
const customerRepository = new CustomerRepositoryImpl();

// 🔹 UseCases product
const getAllProducts = new GetAllProductsUseCase(productRepository);
const getByCodeProduct = new GetProductByCodeUseCase(productRepository);
const createProduct = new CreateProductUseCase(productRepository);
const updateProduct = new UpdateProductUseCase(productRepository);
const deleteProduct = new DeleteProductUseCase(productRepository);
// 🔹 UseCases customer
const getAllCustomers = new GetCustomersUseCase(customerRepository);
const getCustomerById = new GetCustomerByIdUseCase(customerRepository);
const createCustomer = new CreateCustomerUseCase(customerRepository);
const updateCustomer = new UpdateCustomerUseCase(customerRepository);
const deleteCustomer = new DeleteCustomerUseCase(customerRepository);

// 🔹 Controller product(YA CON DEPENDENCIAS)
const productController = new ProductController(
    createProduct,
    getAllProducts,
    getByCodeProduct,
    updateProduct,
    deleteProduct
);
//controller customer
const customerController = new CustomerController(
    createCustomer,
    getAllCustomers,
    getCustomerById,
    updateCustomer,
    deleteCustomer
);

// 🔹 Routes
server.use((app) => productRoutes(app, productController));
server.use((app) => customerRoutes(app, customerController));

server.listen(3000);

console.log("Server running on http://localhost:3000");


