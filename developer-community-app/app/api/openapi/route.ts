export async function GET() {
  // OpenAPI specification for the BuildInPublic API
  const openApiSpec = {
    openapi: "3.0.0",
    info: {
      title: "BuildInPublic API",
      version: "1.0.0",
      description: "Public API for the BuildInPublic platform",
      contact: {
        name: "API Support",
        email: "api@buildinpublic.dev",
        url: "https://buildinpublic.dev/docs",
      },
      license: {
        name: "MIT",
        url: "https://opensource.org/licenses/MIT",
      },
    },
    servers: [
      {
        url: "https://api.buildinpublic.dev/v1",
        description: "Production API",
      },
      {
        url: "https://staging-api.buildinpublic.dev/v1",
        description: "Staging API",
      },
    ],
    paths: {
      "/projects": {
        get: {
          summary: "Get all projects",
          description: "Returns a list of all public projects",
          parameters: [
            {
              name: "limit",
              in: "query",
              description: "Maximum number of projects to return",
              schema: {
                type: "integer",
                default: 20,
              },
            },
            {
              name: "offset",
              in: "query",
              description: "Number of projects to skip",
              schema: {
                type: "integer",
                default: 0,
              },
            },
            {
              name: "sort",
              in: "query",
              description: "Sort order",
              schema: {
                type: "string",
                enum: ["newest", "popular", "active"],
                default: "newest",
              },
            },
          ],
          responses: {
            "200": {
              description: "A list of projects",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      data: {
                        type: "array",
                        items: {
                          $ref: "#/components/schemas/Project",

\
