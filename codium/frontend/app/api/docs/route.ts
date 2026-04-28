import { NextResponse } from "next/server"

export async function GET() {
  // In a real application, this would be generated from your API schema
  // or fetched from a documentation system
  const apiDocs = {
    openapi: "3.0.0",
    info: {
      title: "DevBits API",
      version: "1.0.0",
      description: "API documentation for the DevBits platform",
    },
    servers: [
      {
        url: "https://api.devbits.app/v1",
        description: "Production server",
      },
      {
        url: "https://staging-api.devbits.app/v1",
        description: "Staging server",
      },
    ],
    paths: {
      "/bits": {
        get: {
          summary: "Get a list of bits",
          description: "Returns a paginated list of bits",
          parameters: [
            {
              name: "page",
              in: "query",
              description: "Page number",
              schema: { type: "integer", default: 1 },
            },
            {
              name: "limit",
              in: "query",
              description: "Number of items per page",
              schema: { type: "integer", default: 10, maximum: 100 },
            },
            {
              name: "category",
              in: "query",
              description: "Filter by category",
              schema: { type: "string" },
            },
          ],
          responses: {
            "200": {
              description: "Successful response",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      data: {
                        type: "array",
                        items: { $ref: "#/components/schemas/Bit" },
                      },
                      pagination: { $ref: "#/components/schemas/Pagination" },
                    },
                  },
                },
              },
            },
          },
        },
        post: {
          summary: "Create a new bit",
          description: "Creates a new bit",
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/BitInput" },
              },
            },
          },
          responses: {
            "201": {
              description: "Bit created successfully",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Bit" },
                },
              },
            },
            "401": { description: "Unauthorized" },
            "422": { description: "Validation error" },
          },
        },
      },
    },
    components: {
      schemas: {
        Bit: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            title: { type: "string" },
            content: { type: "string" },
            category: { type: "string" },
            tags: { type: "array", items: { type: "string" } },
            author: { $ref: "#/components/schemas/User" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        BitInput: {
          type: "object",
          required: ["title", "content", "category"],
          properties: {
            title: { type: "string", maxLength: 100 },
            content: { type: "string", maxLength: 5000 },
            category: { type: "string" },
            tags: { type: "array", items: { type: "string" } },
          },
        },
        User: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            name: { type: "string" },
            username: { type: "string" },
            avatar: { type: "string", format: "uri" },
          },
        },
        Pagination: {
          type: "object",
          properties: {
            total: { type: "integer" },
            pages: { type: "integer" },
            page: { type: "integer" },
            limit: { type: "integer" },
          },
        },
      },
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  }

  return NextResponse.json(apiDocs)
}
