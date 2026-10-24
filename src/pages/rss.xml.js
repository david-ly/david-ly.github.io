import rss from '@astrojs/rss'
import {getCollection} from 'astro:content'
import {TITLE, DESCRIPTION} from '../config'

export const GET = async () => {
	const posts = await getCollection('blog')
	return rss({
		description: DESCRIPTION
	, items: posts.map((post) => ({
		title: post.data.title
		, description: post.data.description
		, pubDate: post.data.pub_date
		, link: `/blog/${post.slug ?? post.id.replace(/\.mdx?$/, '')}`
	}))
	, site: import.meta.env.SITE
	, title: TITLE
	})
}
