
//--- customer.routes.ts
import type {Elysia} from "elysia";
import type {CustomerController} from "../controllers/customer.controller.ts";


export const customerRoutes = (
    app: Elysia,
    controller: CustomerController
) => {
    return app.group("/customers", (app) =>
        app
            .get("/", () => controller.getAll())
            .get("/:code", ({ params }) => controller.getByCode(params.code))
            .post("/", ({ body }) => controller.create(body))
            .put("/:code", ({ params, body }) =>
                controller.update(params.code, body)
            )
            .delete("/:code", ({ params }) =>
                controller.delete(params.code)
            )
    );
};