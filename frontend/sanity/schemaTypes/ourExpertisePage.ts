import {defineArrayMember, defineField, defineType} from 'sanity'

// Icons an editor can pick for the expertise cards. The values are the keys of ICONS in
// frontend/components/OurExpertiseSection.tsx: add the drawing there first, then the option here.
const EXPERTISE_ICONS = [
  {title: 'Door', value: 'door'},
  {title: 'Bed', value: 'bed'},
  {title: 'Swing (Unjal)', value: 'swing'},
  {title: 'Sofa / living', value: 'living'},
  {title: 'Leaf / natural wood', value: 'leaf'},
  {title: 'Ruler / precision', value: 'ruler'},
  {title: 'Home', value: 'home'},
  {title: 'Award / medal', value: 'award'},
]

// Singleton "Our Expertise Page" (one document, ID "ourExpertisePage"): the /our-expertise
// page = hero + the "Our Expertise" cards section.
export default defineType({
  name: 'ourExpertisePage',
  title: 'Our Expertise Page',
  type: 'document',
  groups: [
    {name: 'hero', title: 'Hero', default: true},
    {name: 'craft', title: 'The Art Behind Our Craft'},
    {name: 'expertise', title: 'Old cards (no longer shown)'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Internal title',
      type: 'string',
      initialValue: 'Our Expertise Page',
      readOnly: true,
    }),

    // ---------- Hero ----------
    defineField({
      name: 'heroEyebrow',
      title: 'Badge (small label)',
      type: 'string',
      group: 'hero',
      initialValue: 'Our Expertise',
    }),
    defineField({
      name: 'heroHeadingWhite',
      title: 'Heading (white part)',
      type: 'string',
      group: 'hero',
      initialValue: 'Solid teakwood,',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'heroHeadingBlue',
      title: 'Heading (gold part)',
      type: 'string',
      group: 'hero',
      initialValue: 'skilfully crafted.',
    }),
    defineField({
      name: 'heroDescription',
      title: 'Subtitle',
      type: 'text',
      rows: 3,
      group: 'hero',
      initialValue:
        'Doors, beds, swings and complete interiors, built from solid teakwood with traditional joinery.',
    }),
    defineField({
      name: 'heroBackground',
      title: 'Background image',
      type: 'image',
      group: 'hero',
      options: {hotspot: true},
      description: 'Wide image (about 2400 × 1200). A dark brown tint is added automatically.',
      fields: [defineField({name: 'alt', title: 'Alt text', type: 'string'})],
    }),

    // ---------- The Art Behind Our Craft section (replaces "Our Expertise in Solid Woodcraft") ----------
    defineField({
      name: 'craftHeading',
      title: 'Heading',
      type: 'string',
      group: 'craft',
      initialValue: 'The Art Behind Our Craft',
    }),
    defineField({
      name: 'craftHeadingAccent',
      title: 'Heading: gold part',
      type: 'string',
      group: 'craft',
      initialValue: 'Our Craft',
      description: 'The word(s) of the heading shown in gold. Leave empty to use the last two words.',
    }),
    defineField({
      name: 'craftSubheading',
      title: 'Bold subheading',
      type: 'string',
      group: 'craft',
      initialValue: 'Thoughtful design. Honest materials. Exceptional craftsmanship.',
    }),
    defineField({
      name: 'craftBody',
      title: 'Paragraph',
      type: 'text',
      rows: 5,
      group: 'craft',
      initialValue:
        'At Royal Grain, every creation begins with an idea and takes shape through careful planning, skilled craftsmanship and an eye for detail. We bring together traditional woodworking knowledge and contemporary design to create spaces that stand the test of time.',
    }),
    defineField({
      name: 'craftButtonLabel',
      title: 'Button label',
      type: 'string',
      group: 'craft',
      initialValue: 'Our Design Philosophy',
    }),
    defineField({
      name: 'craftButtonLink',
      title: 'Button link',
      type: 'string',
      group: 'craft',
      initialValue: '/design-guide',
      description: 'A page path such as /design-guide, or a full https:// address.',
    }),
    defineField({
      name: 'craftImage',
      title: 'Craft image',
      type: 'image',
      group: 'craft',
      options: {hotspot: true},
      description: 'Craftsman at work, landscape (about 1600 x 1000). Shown in a rounded frame on the right.',
      fields: [defineField({name: 'alt', title: 'Alt text', type: 'string'})],
    }),
    defineField({
      name: 'craftSteps',
      title: 'Numbered steps (01 to 04)',
      type: 'array',
      group: 'craft',
      description: 'Shown in a row of four on desktop, two on tablet, one on mobile. Drag to reorder.',
      initialValue: [
        {_key: 'step-1', _type: 'craftStep', number: '01', title: 'Understanding Your Vision', description: 'Every project begins with understanding your ideas, lifestyle, preferences and the purpose behind the space.'},
        {_key: 'step-2', _type: 'craftStep', number: '02', title: 'Thoughtful Design Planning', description: 'We carefully consider proportions, materials, functionality and aesthetics to create designs that feel naturally yours.'},
        {_key: 'step-3', _type: 'craftStep', number: '03', title: 'Precision in Every Detail', description: 'Skilled artisans bring each design to life through precise measurements, traditional joinery and meticulous woodworking.'},
        {_key: 'step-4', _type: 'craftStep', number: '04', title: 'Finishing That Lasts', description: 'Every detail is refined with care, ensuring a beautiful finish, lasting durability and timeless appeal.'},
      ],
      of: [
        defineArrayMember({
          name: 'craftStep',
          type: 'object',
          fields: [
            defineField({name: 'number', title: 'Number', type: 'string', description: 'For example 01', validation: (r) => r.required().max(3)}),
            defineField({name: 'title', title: 'Title', type: 'string', validation: (r) => r.required().max(60)}),
            defineField({name: 'description', title: 'Description', type: 'text', rows: 4, validation: (r) => r.required().max(240)}),
          ],
          preview: {select: {title: 'title', subtitle: 'number'}},
        }),
      ],
    }),

    // ---------- Old "Our Expertise in Solid Woodcraft" cards (kept so saved content is not lost; the page no longer shows them) ----------
    defineField({
      name: 'expertiseHeading',
      title: 'Section heading',
      type: 'string',
      group: 'expertise',
      initialValue: 'Our Expertise in Solid Woodcraft',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'expertiseSubtitle',
      title: 'Subtitle',
      type: 'text',
      rows: 3,
      group: 'expertise',
      description: 'Shown to the right of the heading on desktop.',
      initialValue:
        'From magnificent architectural elements to bespoke interior living spaces, discover what we specialize in crafting.',
    }),
    defineField({
      name: 'expertiseItems',
      title: 'Expertise cards',
      type: 'array',
      group: 'expertise',
      description:
        'One card per expertise area: 4 across on desktop, 2 on tablet, 1 on mobile. Drag to reorder.',
      initialValue: [
        {
          _key: 'main-doors',
          _type: 'expertiseItem',
          icon: 'door',
          title: 'Main Doors & Entrance',
          description:
            'Custom-built heavy teakwood main doors, intricate frames, and grand entrances designed for everlasting first impressions.',
        },
        {
          _key: 'beds-wardrobes',
          _type: 'expertiseItem',
          icon: 'bed',
          title: 'Custom Teakwood Beds & Wardrobes',
          description:
            'Premium box-type beds, sleek wall-mounted wardrobes, and smart bedroom storage tailored to your space.',
        },
        {
          _key: 'wooden-swings',
          _type: 'expertiseItem',
          icon: 'swing',
          title: 'Traditional Wooden Swings (Unjals)',
          description:
            'Authentically crafted Malabar-style hanging swings featuring fine artistic carvings and robust joinery.',
        },
        {
          _key: 'living-dining',
          _type: 'expertiseItem',
          icon: 'living',
          title: 'Living & Dining Collections',
          description:
            'Bespoke solid wood center tables, teepoys, dining sets, and complete custom interior furniture solutions.',
        },
      ],
      validation: (r) => r.min(1).error('Add at least one card.'),
      of: [
        defineArrayMember({
          name: 'expertiseItem',
          type: 'object',
          fields: [
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'string',
              options: {list: EXPERTISE_ICONS, layout: 'dropdown'},
              initialValue: 'door',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (r) => r.required().max(70),
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 4,
              validation: (r) => r.required().max(260),
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'description'}},
        }),
      ],
    }),

    // ---------- SEO ----------
    defineField({name: 'seo', title: 'SEO', type: 'seoFields', group: 'seo'}),
  ],
  preview: {prepare: () => ({title: 'Our Expertise Page'})},
})
