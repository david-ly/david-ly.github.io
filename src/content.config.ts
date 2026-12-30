import {z, defineCollection} from 'astro:content'
import {glob} from 'astro/loaders'

const blog = defineCollection({
  loader: glob({base: './src/content/blog', pattern: '**/*.{md,mdx}'})
  , schema: z.object({
    title: z.string()
    , description: z.string()
    , pub_date: z.coerce.date()
    , updated_date: z.string().optional()
    , hero_img: z.string().optional()
  })
})

export type BlogSchema = z.infer<typeof blog.schema>

export const collections = {blog}
