import {defineContentConfig,defineCollection} from "@nuxt/content";
import { z } from "zod"

export default defineContentConfig({
    collections: {
        projects: defineCollection({
            type: "page",
            source: "projects/*.md",
            schema: z.object({
                tech: z.array(z.string()),
                status: z.enum(["In progress", "Completed"]),
                image: z.string().optional(),
                order: z.number(),
            })
        })
    }
})