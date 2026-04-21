// backend/swagger.js

const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Backend Developer Internship API",
            version: "1.0.0",
            description: "REST API Documentation for Authentication and Task CRUD"
        },
        servers: [
            {
                url: "http://localhost:5000"
            }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "apiKey",
                    in: "header",
                    name: "authorization"
                }
            }
        }
    },
    apis: []
};

const specs = swaggerJsdoc(options);

specs.paths = {
    "/api/v1/auth/register": {
        post: {
            tags: ["Authentication"],
            summary: "Register New User",
            requestBody: {
                required: true,
                content: {
                    "application/json": {
                        schema: {
                            type: "object",
                            properties: {
                                name: { type: "string" },
                                email: { type: "string" },
                                password: { type: "string" }
                            }
                        }
                    }
                }
            },
            responses: {
                200: {
                    description: "User Registered Successfully"
                }
            }
        }
    },

    "/api/v1/auth/login": {
        post: {
            tags: ["Authentication"],
            summary: "Login User",
            requestBody: {
                required: true,
                content: {
                    "application/json": {
                        schema: {
                            type: "object",
                            properties: {
                                email: { type: "string" },
                                password: { type: "string" }
                            }
                        }
                    }
                }
            },
            responses: {
                200: {
                    description: "Returns JWT Token"
                }
            }
        }
    },

    "/api/v1/tasks": {
        get: {
            tags: ["Tasks"],
            summary: "Get All Tasks",
            security: [{ bearerAuth: [] }],
            responses: {
                200: {
                    description: "Task List"
                }
            }
        },

        post: {
            tags: ["Tasks"],
            summary: "Add New Task",
            security: [{ bearerAuth: [] }],
            requestBody: {
                required: true,
                content: {
                    "application/json": {
                        schema: {
                            type: "object",
                            properties: {
                                title: { type: "string" }
                            }
                        }
                    }
                }
            },
            responses: {
                200: {
                    description: "Task Added"
                }
            }
        }
    },

    "/api/v1/tasks/{id}": {
        delete: {
            tags: ["Tasks"],
            summary: "Delete Task",
            security: [{ bearerAuth: [] }],
            parameters: [
                {
                    name: "id",
                    in: "path",
                    required: true,
                    schema: {
                        type: "integer"
                    }
                }
            ],
            responses: {
                200: {
                    description: "Task Deleted"
                }
            }
        }
    }
};

module.exports = {
    swaggerUi,
    specs
};