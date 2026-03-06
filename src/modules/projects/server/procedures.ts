import z from "zod";
import { inngest } from "@/inngest/client";
import { generateSlug } from "random-word-slugs";
import prisma from "@/lib/db";
import { baseProcedure, createTRPCRouter } from "@/trpc/init";

export const projectRouter = createTRPCRouter({
  getOne: baseProcedure
    .input(z.object({
      id:z.string().min(1,"Id is required")
    }))
    .query(async ({input}) => {
    return await prisma.project.findUniqueOrThrow({
      where: {
        id:input.id,
      }
    });
  }),
  getMany: baseProcedure.query(async () => {
    return await prisma.project.findMany({
      orderBy: {
        updatedAt: "desc",
      },
    });
  }),
  create: baseProcedure
    .input(
      z.object({
        value: z.string().min(1, "Value is Required").max(10000,"Value is too long"),
      }),
    )
    .mutation(async ({ input }) => {
      const createdProject = await prisma.project.create({
        data: {
          name: generateSlug(2, { format: "kebab" }),
          messages: {
            create: {
              content: input.value,
              role: "USER",
              type: "RESULT",
            },
          },
        },
      });
      await inngest.send({
        name: "code-agent/run",
        data: {
          value: input.value,
          projectId: createdProject.id,
        },
      });
      return createdProject;
    }),
});
