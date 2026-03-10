import z from "zod";
import { inngest } from "@/inngest/client";
import { generateSlug } from "random-word-slugs";
import prisma from "@/lib/db";
import { protectedProcedure, createTRPCRouter } from "@/trpc/init";
import { consumeCredits } from "@/lib/usage";
import { TRPCError } from "@trpc/server";

export const projectRouter = createTRPCRouter({
  getOne: protectedProcedure
    .input(
      z.object({
        id: z.string().min(1, "Id is required"),
      }),
    )
    .query(async ({ input, ctx }) => {
      return await prisma.project.findUniqueOrThrow({
        where: {
          userId: ctx.auth.userId,
          id: input.id,
        },
      });
    }),
  getMany: protectedProcedure.query(async ({ ctx }) => {
    return await prisma.project.findMany({
      where: {
        userId: ctx.auth.userId,
      },
      orderBy: {
        updatedAt: "desc",
      },
    });
  }),
  create: protectedProcedure
    .input(
      z.object({
        value: z
          .string()
          .min(1, "Value is Required")
          .max(10000, "Value is too long"),
      }),
    )
    .mutation(async ({ input, ctx }) => {
      try {
        await consumeCredits();
      } catch (error) {
        if (error instanceof Error) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: "Something went wrong",
          });
        } else {
          throw new TRPCError({
            code: "TOO_MANY_REQUESTS",
            message: "You have run out of Credits",
          });
        }
      }
      const createdProject = await prisma.project.create({
        data: {
          userId: ctx.auth.userId,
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
