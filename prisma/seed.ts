import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Create users
  const users = await Promise.all([
    prisma.user.create({
      data: {
        name: "Sarah Johnson",
        email: "sarah@example.com",
        password: "$2a$10$dummyhash",
        role: "admin",
      },
    }),
    prisma.user.create({
      data: {
        name: "Mike Chen",
        email: "mike@example.com",
        password: "$2a$10$dummyhash",
        role: "manager",
      },
    }),
    prisma.user.create({
      data: {
        name: "Emily Davis",
        email: "emily@example.com",
        password: "$2a$10$dummyhash",
        role: "user",
      },
    }),
    prisma.user.create({
      data: {
        name: "James Wilson",
        email: "james@example.com",
        password: "$2a$10$dummyhash",
        role: "user",
      },
    }),
    prisma.user.create({
      data: {
        name: "Lisa Park",
        email: "lisa@example.com",
        password: "$2a$10$dummyhash",
        role: "manager",
      },
    }),
  ]);

  // Create projects
  await Promise.all([
    prisma.project.create({
      data: {
        name: "Website Redesign",
        description:
          "Complete overhaul of the company website with modern design and improved UX.",
        status: "active",
        priority: "high",
        userId: users[0].id,
      },
    }),
    prisma.project.create({
      data: {
        name: "Mobile App v2",
        description:
          "Second version of our mobile application with new features and performance improvements.",
        status: "active",
        priority: "high",
        userId: users[1].id,
      },
    }),
    prisma.project.create({
      data: {
        name: "API Integration",
        description:
          "Integrate third-party APIs for payment processing and analytics.",
        status: "active",
        priority: "medium",
        userId: users[2].id,
      },
    }),
    prisma.project.create({
      data: {
        name: "Marketing Campaign",
        description:
          "Q2 digital marketing campaign across social media and email channels.",
        status: "paused",
        priority: "medium",
        userId: users[0].id,
      },
    }),
    prisma.project.create({
      data: {
        name: "Database Migration",
        description:
          "Migrate from legacy database to new PostgreSQL cluster with zero downtime.",
        status: "completed",
        priority: "high",
        userId: users[3].id,
      },
    }),
    prisma.project.create({
      data: {
        name: "Security Audit",
        description:
          "Comprehensive security audit of all systems and infrastructure.",
        status: "active",
        priority: "high",
        userId: users[4].id,
      },
    }),
  ]);

  // Create customers
  await Promise.all([
    prisma.customer.create({
      data: {
        name: "Acme Corp",
        email: "billing@acme.com",
        plan: "enterprise",
        status: "active",
        spent: 24500,
      },
    }),
    prisma.customer.create({
      data: {
        name: "TechStart Inc",
        email: "hello@techstart.io",
        plan: "pro",
        status: "active",
        spent: 8900,
      },
    }),
    prisma.customer.create({
      data: {
        name: "Design Studio",
        email: "info@designstudio.co",
        plan: "pro",
        status: "active",
        spent: 6200,
      },
    }),
    prisma.customer.create({
      data: {
        name: "Growth Labs",
        email: "team@growthlabs.com",
        plan: "starter",
        status: "active",
        spent: 3400,
      },
    }),
    prisma.customer.create({
      data: {
        name: "CloudNine",
        email: "support@cloudnine.dev",
        plan: "starter",
        status: "active",
        spent: 2800,
      },
    }),
    prisma.customer.create({
      data: {
        name: "FastShip",
        email: "ops@fastship.com",
        plan: "enterprise",
        status: "active",
        spent: 32000,
      },
    }),
    prisma.customer.create({
      data: {
        name: "PixelPerfect",
        email: "hi@pixelperfect.design",
        plan: "free",
        status: "inactive",
        spent: 0,
      },
    }),
    prisma.customer.create({
      data: {
        name: "DataFlow AI",
        email: "contact@dataflow.ai",
        plan: "pro",
        status: "active",
        spent: 11200,
      },
    }),
  ]);

  // Create revenue data
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const revenues = [
    4000, 5200, 4800, 6100, 7200, 6800, 8100, 9200, 8600, 10200, 11400, 12800,
  ];

  await Promise.all(
    months.map((month, i) =>
      prisma.revenue.create({
        data: {
          amount: revenues[i],
          month,
          year: 2026,
        },
      })
    )
  );

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
