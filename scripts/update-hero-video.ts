import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.heroSlide.update({
    where: { id: 3 },
    data: { mediaType: "video", mediaUrl: "/hero/hero-3.mp4" },
  });
  console.log("Hero slide 3 updated to video");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
