import prisma from "./prismadb/prisma.js";

async function main() {
  // Create a new user
  const user = await prisma.user.create({
    data: {
      name: "John Doe",
      email: "johndoe@example.com",
    },
  });

  console.log("Created user:", user);

  // Fetch all users
  const users = await prisma.user.findMany();
  console.log("All users:", users);
}

main()
  .catch((e) => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });
