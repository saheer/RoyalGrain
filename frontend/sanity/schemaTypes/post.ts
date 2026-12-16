import {defineArrayMember, defineField, defineType} from 'sanity'

export default defineType({
  name: 'post',
  title: 'Design Guide',
  type: 'document',
  fieldsets: [
    {
      name: 'after',
      title: 'After the article: photos, tips, closing and banner',
      description:
        'Two showcase photos, a tips strip (or free paragraphs), a closing paragraph and the dark call-to-action banner. Each part shows only when filled in; the banner has defaults.',
      options: {collapsible: true, collapsed: false},
    },
    {
      name: 'article',
      title: 'Structured article content (heading, paragraphs, quote)',
      description:
        'Shown first under the banner: heading, paragraphs, quote card, closing paragraphs. The free-form Body below continues after it. Older posts that only have a Body still work.',
      options: {collapsible: true, collapsed: false},
    },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'The URL of the post: /design-guide/<slug>. Click "Generate" to create it from the title.',
      options: {source: 'title', maxLength: 96},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{type: 'postCategory'}],
      description:
        'Pick an existing category, or type a new name and click "Create new" to add one. The category is the tag on every card and the breadcrumb on the website. Publish a newly created category so it shows on the site.',
      // weak: a post can be published right after creating its category inline,
      // without the category having to be published first.
      weak: true,
      options: {disableNew: false},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'mainImage',
      title: 'Main Image',
      type: 'image',
      description: 'Card thumbnail and the background of the post header.',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative text',
          type: 'string',
          description: 'Short description for screen readers. Leave empty if the image is purely decorative.',
        }),
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      rows: 3,
      description: 'Short summary shown on the cards and under the title on the post page.',
      validation: (Rule) => Rule.required().max(240),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published At',
      type: 'date',
      options: {dateFormat: 'DD MMMM YYYY'},
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'featured',
      title: 'Pin as featured',
      type: 'boolean',
      description:
        'Shows this post in the large "Featured" slot on the Design Guide page. If no post is pinned (or several are), the newest pinned post wins; with none pinned, the newest post is used.',
      initialValue: false,
    }),
    defineField({
      name: 'contentHeading',
      title: 'Content heading',
      type: 'string',
      fieldset: 'article',
      description: 'Heading of the article content under the banner, e.g. "Why Teakwood Stands Apart".',
    }),
    defineField({
      name: 'contentIntro',
      title: 'Opening paragraphs',
      type: 'array',
      fieldset: 'article',
      description: 'The paragraphs under the content heading. Press Enter for a new paragraph.',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [{title: 'Normal', value: 'normal'}],
          lists: [],
          marks: {
            decorators: [
              {title: 'Bold', value: 'strong'},
              {title: 'Italic', value: 'em'},
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [
                  defineField({
                    name: 'href',
                    type: 'url',
                    title: 'URL',
                    validation: (Rule) =>
                      Rule.uri({scheme: ['http', 'https', 'mailto', 'tel'], allowRelative: true}),
                  }),
                ],
              },
            ],
          },
        }),
      ],
    }),
    defineField({
      name: 'quoteText',
      title: 'Quote',
      type: 'text',
      rows: 3,
      fieldset: 'article',
      description: 'Highlighted quote shown in a dark card with gold quotation marks. Leave empty for no quote.',
    }),
    defineField({
      name: 'quoteAuthor',
      title: 'Quote author',
      type: 'string',
      fieldset: 'article',
      initialValue: 'Royal Grain Woodcraft',
      description: 'Shown under the quote, e.g. "Royal Grain Woodcraft".',
    }),
    defineField({
      name: 'contentClosing',
      title: 'Paragraphs after the quote',
      type: 'array',
      fieldset: 'article',
      description: 'Continues the article below the quote card.',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [{title: 'Normal', value: 'normal'}],
          lists: [],
          marks: {
            decorators: [
              {title: 'Bold', value: 'strong'},
              {title: 'Italic', value: 'em'},
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [
                  defineField({
                    name: 'href',
                    type: 'url',
                    title: 'URL',
                    validation: (Rule) =>
                      Rule.uri({scheme: ['http', 'https', 'mailto', 'tel'], allowRelative: true}),
                  }),
                ],
              },
            ],
          },
        }),
      ],
    }),
    defineField({
      name: 'body',
      title: 'Body (free-form article)',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            {title: 'Normal', value: 'normal'},
            {title: 'Heading 2', value: 'h2'},
            {title: 'Heading 3', value: 'h3'},
            {title: 'Heading 4', value: 'h4'},
            {title: 'Quote', value: 'blockquote'},
          ],
          lists: [
            {title: 'Bullet', value: 'bullet'},
            {title: 'Numbered', value: 'number'},
          ],
          marks: {
            decorators: [
              {title: 'Bold', value: 'strong'},
              {title: 'Italic', value: 'em'},
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [
                  defineField({
                    name: 'href',
                    type: 'url',
                    title: 'URL',
                    validation: (Rule) =>
                      Rule.uri({scheme: ['http', 'https', 'mailto', 'tel'], allowRelative: true}),
                  }),
                ],
              },
            ],
          },
        }),
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({
              name: 'alt',
              title: 'Alternative text',
              type: 'string',
            }),
            defineField({
              name: 'caption',
              title: 'Caption',
              type: 'string',
            }),
          ],
        }),
      ],
    }),
    // ---------- After the article: showcase photos, tips / content, closing, call to action ----------
    defineField({
      name: 'showcaseImageOne',
      title: 'Showcase photo 1 (left)',
      type: 'image',
      fieldset: 'after',
      options: {hotspot: true},
      description: 'Optional. Upload a photo to show it below the article, next to photo 2. Leave empty if the post needs no extra photos.',
      fields: [
        defineField({name: 'alt', title: 'Alt text', type: 'string', description: 'Describe the photo for screen readers.'}),
        defineField({name: 'caption', title: 'Caption', type: 'string', description: 'Shown under the photo, e.g. "Traditional Teakwood Main Door".'}),
      ],
    }),
    defineField({
      name: 'showcaseImageTwo',
      title: 'Showcase photo 2 (right)',
      type: 'image',
      fieldset: 'after',
      options: {hotspot: true},
      description: 'Optional. Shown to the right of photo 1 (stacked below it on mobile).',
      fields: [
        defineField({name: 'alt', title: 'Alt text', type: 'string', description: 'Describe the photo for screen readers.'}),
        defineField({name: 'caption', title: 'Caption', type: 'string', description: 'Shown under the photo, e.g. "Traditional Teakwood Main Door".'}),
      ],
    }),
    defineField({
      name: 'showcaseImages',
      title: 'Showcase photos (older list)',
      type: 'array',
      fieldset: 'after',
      hidden: true,
      description: 'Shown side by side (stacked on mobile) below the article, each with a caption. Add up to 2.',
      validation: (Rule) => Rule.max(2),
      of: [
        defineArrayMember({
          name: 'showcaseImage',
          type: 'object',
          fields: [
            defineField({
              name: 'image',
              title: 'Photo',
              type: 'image',
              options: {hotspot: true},
              fields: [defineField({name: 'alt', title: 'Alt text', type: 'string'})],
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'caption',
              title: 'Caption',
              type: 'string',
              description: 'Short line below the photo, e.g. "Traditional Teakwood Main Door".',
            }),
          ],
          preview: {select: {title: 'caption', media: 'image'}},
        }),
      ],
    }),
    defineField({
      name: 'tipsMode',
      title: 'Tips / content section',
      type: 'string',
      fieldset: 'after',
      initialValue: 'none',
      options: {
        list: [
          {title: 'None (no section)', value: 'none'},
          {title: 'Tips / points (strip with icons)', value: 'tips'},
          {title: 'Content (free paragraphs)', value: 'content'},
        ],
        layout: 'radio',
      },
      description:
        'Choose what appears under the photos for THIS post. Switching never deletes what you typed in the other mode.',
    }),
    defineField({
      name: 'tipsHeading',
      title: 'Section heading',
      type: 'string',
      fieldset: 'after',
      hidden: ({document}) => document?.tipsMode === 'none',
      description: 'e.g. "Care Tips for Long-Lasting Beauty".',
    }),
    defineField({
      name: 'tipsIntro',
      title: 'Intro line (optional)',
      type: 'text',
      rows: 2,
      fieldset: 'after',
      hidden: ({document}) => document?.tipsMode === 'none',
    }),
    defineField({
      name: 'tipsItems',
      title: 'Tips / points',
      type: 'array',
      fieldset: 'after',
      hidden: ({document}) => document?.tipsMode === 'content' || document?.tipsMode === 'none',
      description: '2 to 4 or 6 work best (3 gives the classic 3-column strip). Drag to reorder.',
      validation: (Rule) => Rule.max(6),
      of: [
        defineArrayMember({
          name: 'tip',
          type: 'object',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required()}),
            defineField({name: 'description', title: 'Short description', type: 'text', rows: 3}),
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'string',
              initialValue: 'drop',
              options: {
                layout: 'dropdown',
                list: [
                  {title: 'Droplet (cleaning)', value: 'drop'},
                  {title: 'Sun (light & care)', value: 'sun'},
                  {title: 'Brush (polish)', value: 'brush'},
                  {title: 'Shield (protection)', value: 'shield'},
                  {title: 'Leaf (natural wood)', value: 'leaf'},
                  {title: 'Sparkle (shine)', value: 'sparkle'},
                ],
              },
            }),
            defineField({
              name: 'iconImage',
              title: 'Custom icon (optional)',
              type: 'image',
              description: 'Upload your own icon. It replaces the preset above.',
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'description', media: 'iconImage'}},
        }),
      ],
    }),
    defineField({
      name: 'tipsContent',
      title: 'Content (paragraphs)',
      type: 'array',
      fieldset: 'after',
      hidden: ({document}) => document?.tipsMode !== 'content',
      description: 'Normal writing instead of tip columns: paragraphs, sub-headings and lists.',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            {title: 'Normal', value: 'normal'},
            {title: 'Heading 3', value: 'h3'},
          ],
          lists: [
            {title: 'Bullet', value: 'bullet'},
            {title: 'Numbered', value: 'number'},
          ],
          marks: {
            decorators: [
              {title: 'Bold', value: 'strong'},
              {title: 'Italic', value: 'em'},
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [
                  defineField({
                    name: 'href',
                    type: 'url',
                    title: 'URL',
                    validation: (Rule) =>
                      Rule.uri({scheme: ['http', 'https', 'mailto', 'tel'], allowRelative: true}),
                  }),
                ],
              },
            ],
          },
        }),
      ],
    }),
    defineField({
      name: 'tipsClosing',
      title: 'Closing paragraph',
      type: 'text',
      rows: 4,
      fieldset: 'after',
      description: 'Shown under the tips / content, above the dark banner.',
    }),
    defineField({
      name: 'ctaHide',
      title: 'Hide the dark call-to-action banner',
      type: 'boolean',
      fieldset: 'after',
      initialValue: false,
    }),
    defineField({
      name: 'ctaEyebrow',
      title: 'Banner: small label',
      type: 'string',
      fieldset: 'after',
      description: 'Default: "Crafted with heritage".',
    }),
    defineField({
      name: 'ctaHeading',
      title: 'Banner: heading',
      type: 'string',
      fieldset: 'after',
      description: 'Default: "Where Craftsmanship Meets Royal Elegance."',
    }),
    defineField({
      name: 'ctaText',
      title: 'Banner: text',
      type: 'text',
      rows: 2,
      fieldset: 'after',
      description: 'Default: a short line about handcrafted teakwood.',
    }),
    defineField({
      name: 'ctaButtonLabel',
      title: 'Banner: button text',
      type: 'string',
      fieldset: 'after',
      description: 'Default: "Explore Collections".',
    }),
    defineField({
      name: 'ctaLink',
      title: 'Banner: button link',
      type: 'string',
      fieldset: 'after',
      description: 'Default: /contact-us. A page of this site (/...) or a full https:// address.',
      validation: (Rule) =>
        Rule.custom((v) => !v || /^(\/|https?:\/\/)/.test(v) || 'Start with / or https://'),
    }),
    defineField({name: 'seo', title: 'SEO', type: 'seoFields'}),
  ],
  orderings: [
    {
      title: 'Published date, newest first',
      name: 'publishedAtDesc',
      by: [{field: 'publishedAt', direction: 'desc'}],
    },
  ],
  preview: {
    select: {title: 'title', category: 'category.title', date: 'publishedAt', media: 'mainImage'},
    prepare: ({title, category, date, media}) => ({
      title,
      subtitle: [category, date].filter(Boolean).join(' · '),
      media,
    }),
  },
})
