import {defineArrayMember, defineField, defineType} from 'sanity'
import {createElement} from 'react'
import {ICONS} from './expertisePage'
import {InlineSvgPreviewItem} from '@focus-reactive/sanity-plugin-inline-svg-input'
const altField = defineField({name: 'alt', title: 'Alt text', type: 'string'})

const imageWithAlt = (name: string, title: string, group?: string, description?: string) =>
  defineField({
    name,
    title,
    type: 'image',
    // Fields nested inside an array item must NOT set a group: only the
    // document declares groups.
    ...(group ? {group} : {}),
    description,
    options: {hotspot: true},
    fields: [altField],
  })

// Small line icon (uploaded). Without one, the site shows a neutral default icon.
const iconField = defineField({
  name: 'icon',
  title: 'Icon (SVG)',
  type: 'inlineSvg',
  description:
    'Choose an .svg file. It is stored inside the document, with no image upload or CDN. Leave empty for the default icon.',
})

// Reusable "list of objects" field
const objectList = (
  name: string,
  title: string,
  group: string,
  memberName: string,
  fields: any[],
  previewSelect: Record<string, string>,
  description?: string,
  svgPreview = false,
) =>
  defineField({
    name,
    title,
    type: 'array',
    group,
    description,
    of: [
      defineArrayMember({
        name: memberName,
        type: 'object',
        fields,
        preview: {select: previewSelect},
        ...(svgPreview
          ? {
              components: {
                preview: (p: any) =>
                  createElement(InlineSvgPreviewItem, {
                    icon: p.icon,
                    title: p.title,
                    subtitle: p.subtitle,
                  }),
              },
            }
          : {}),
      }),
    ],
  })

// Icons for the intro strip. Values = keys in frontend/components/ExpertiseIcon.tsx
const INTRO_ICONS = [
  {title: 'Tree (solid teakwood)', value: 'tree'},
  {title: 'Ruler / joinery', value: 'ruler'},
  {title: 'Resize (custom sizes)', value: 'resize'},
  {title: 'Bed', value: 'bed'},
  {title: 'Sofa', value: 'sofa'},
  {title: 'Armchair', value: 'chair'},
  {title: 'Table', value: 'table'},
  {title: 'Wardrobe', value: 'wardrobe'},
  {title: 'Shelves / storage', value: 'shelf'},
  {title: 'Storage chest', value: 'chest'},
  {title: 'Door', value: 'door'},
  {title: 'Temple / heritage', value: 'temple'},
  {title: 'Gear / joinery', value: 'gear'},
  {title: 'Diamond / finish', value: 'diamond'},
  {title: 'Shield / durability', value: 'shield'},
  {title: 'Check', value: 'check'},
  {title: 'Leaf', value: 'leaf'},
]

const titleField = defineField({
  name: 'title',
  title: 'Title',
  type: 'string',
  validation: (r) => r.required(),
})
const descField = (rows = 3) =>
  defineField({name: 'description', title: 'Description', type: 'text', rows})

// One document per collection (the 4 solutions): feeds the /explore-collections cards and the
// full /explore-collections/<slug> detail page.
// Old sections: not shown on /explore-collections/<slug> any more. Hidden (not deleted), so
// anything already saved in these fields stays in the dataset.
const LEGACY_GROUPS = ['keyFeatures', 'why', 'highlights', 'benefits', 'cover']
const hideLegacy = <T extends {group?: string | string[]}>(fields: T[]): T[] =>
  fields.map((f) => (LEGACY_GROUPS.includes(String(f.group)) ? {...f, hidden: true} : f))

// NOTE: the stored type name stays 'holiday' (renaming it would hide the existing documents
// in the dataset). Everything editors see in Studio says "Collection".
export default defineType({
  name: 'holiday',
  title: 'Collection',
  type: 'document',
  groups: [
    {name: 'card', title: '1 · Card & Menu', default: true},
    {name: 'hero', title: '2 · Page hero'},
    {name: 'intro', title: '3 · Intro (below banner)'},
    {name: 'styles', title: '4 · Style cards'},
    {name: 'craft', title: '5 · Experience section'},
    {name: 'cta', title: '6 · Call to action'},
    {name: 'whyChoose', title: '7 · Why Choose'},
    {name: 'faq', title: '8 · FAQ'},
    {name: 'seo', title: '9 · SEO'},
    // Old sections that no longer appear on the page. Their fields are hidden below (the saved
    // data is kept), so these tabs never show in Studio.
    {name: 'keyFeatures', title: 'Old · Key Features'},
    {name: 'why', title: 'Old · Why do you need…'},
    {name: 'highlights', title: 'Old · Highlights'},
    {name: 'benefits', title: 'Old · Benefits'},
    {name: 'cover', title: 'Old · What we cover'},
  ],

  fields: hideLegacy([
    // ---------- 1 · Card, menu and basics ----------
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'card',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'titleGold',
      title: 'Title: gold part (old, use "Gold part of the banner heading")',
      type: 'string',
      group: 'card',
      hidden: true,
      description: 'Replaced by the banner fields in "2 · Page hero". Still read by the site while those are empty.',
    }),
    defineField({
      name: 'slug',
      title: 'Slug (page address)',
      type: 'slug',
      group: 'card',
      description: 'The page will live at /explore-collections/<slug>.',
      options: {source: 'title', maxLength: 96},
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'cardIcon',
      title: 'Card icon',
      type: 'string',
      group: 'card',
      description: 'Round gold-bordered icon on the /explore-collections card. Leave empty to pick one automatically from the title.',
      options: {list: ICONS},
    }),
    defineField({
      name: 'order',
      title: 'Display order',
      type: 'number',
      group: 'card',
      description: '1 = first. Controls the order on /explore-collections.',
      initialValue: 1,
      validation: (r) => r.required().integer().min(1),
    }),
    {
      ...imageWithAlt(
        'image',
        'Featured image',
        'card',
        'Used on the /explore-collections card and as the page hero image unless a separate hero image is set.',
      ),
      validation: (r: any) => r.required(),
    },
    defineField({
      name: 'shortDescription',
      title: 'Short description',
      type: 'text',
      rows: 3,
      group: 'card',
      description: 'Shown on the /explore-collections card and used as the page subtitle if no hero subtitle is set.',
      validation: (r) => r.required().max(320),
    }),
    defineField({
      name: 'features',
      title: 'Features (bullet list)',
      type: 'array',
      group: 'card',
      description:
        'The bullet list on the /explore-collections card AND the inline feature tags in the hero of the detail page. Drag to reorder.',
      of: [defineArrayMember({type: 'string'})],
    }),

    // ---------- 2 · Page hero ----------
    defineField({
      name: 'heroTitleWhite',
      title: 'Banner heading',
      type: 'string',
      group: 'hero',
      description:
        'The big heading on the banner (can be longer than the collection name), e.g. “Teakwood Designer Beds Crafted for Restful Comfort”. Empty = the collection Title.',
    }),
    defineField({
      name: 'heroTitleBlue',
      title: 'Gold part of the banner heading',
      type: 'string',
      group: 'hero',
      description:
        'Optional. The END of the banner heading shown in gold, typed exactly as in the heading (e.g. “Restful Comfort”). Empty = the last two words.',
    }),
    defineField({
      name: 'heroSubtitle',
      title: 'Hero subtitle',
      type: 'text',
      rows: 2,
      group: 'hero',
      description: 'Leave empty to use the short description.',
    }),
    imageWithAlt(
      'heroImage',
      'Hero background image (optional)',
      'hero',
      'A navy tint is added automatically. Leave empty to reuse the featured image.',
    ),

    // ---------- 3 · Intro section (right below the banner) ----------
    defineField({
      name: 'introHeading',
      title: 'Section heading',
      type: 'string',
      group: 'intro',
      description: 'The heading above the paragraph, e.g. “Timeless Comfort Anchored in Solid Teakwood”. Empty = the built-in text for this collection.',
    }),
    defineField({
      name: 'introHeadingGold',
      title: 'Gold part of the section heading',
      type: 'string',
      group: 'intro',
      description: 'Optional. The END of the heading shown in gold, typed exactly as in the heading (e.g. “Solid Teakwood”). Empty = the last two words.',
    }),
    defineField({
      name: 'introText',
      title: 'Description',
      type: 'text',
      rows: 6,
      group: 'intro',
      description: 'The paragraph under the heading. Empty = the built-in text for this collection.',
    }),
    imageWithAlt(
      'introImage',
      'Showcase photo',
      'intro',
      'The rounded photo on the right. Empty = the "Why do you need…" photo, then the card photo.',
    ),
    defineField({
      name: 'introFeatures',
      title: 'Feature strip (4 items)',
      type: 'array',
      group: 'intro',
      description: 'The four items under the photo: icon, bold title, short description. Empty = the built-in four for this collection. Drag to reorder.',
      validation: (r) => r.max(4),
      of: [
        defineArrayMember({
          name: 'introFeature',
          type: 'object',
          fields: [
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'string',
              options: {list: INTRO_ICONS, layout: 'dropdown'},
              description: 'Pick a ready-made icon, or upload your own below (the upload wins).',
            }),
            imageWithAlt('customIcon', 'Custom icon image (optional)'),
            defineField({name: 'title', title: 'Title', type: 'string', validation: (r) => r.required()}),
            defineField({name: 'description', title: 'Description', type: 'text', rows: 2}),
          ],
          preview: {select: {title: 'title', subtitle: 'description'}},
        }),
      ],
    }),

    // ---------- 4 · Style cards (second section) ----------
    defineField({
      name: 'stylesHeading',
      title: 'Section heading',
      type: 'string',
      group: 'styles',
      description: 'e.g. “Designer Bed Styles”. Empty = the built-in heading for this collection.',
    }),
    defineField({
      name: 'stylesHeadingGold',
      title: 'Gold part of the section heading',
      type: 'string',
      group: 'styles',
      description: 'Optional. The END of the heading shown in gold, typed exactly as in the heading (e.g. “Sofa Styles”). Empty = no gold.',
    }),
    defineField({
      name: 'styleCards',
      title: 'Style cards',
      type: 'array',
      group: 'styles',
      description: 'Photo cards with a dark caption (4 per row). Empty = the built-in four for this collection. Add, drag to reorder, or remove.',
      of: [
        defineArrayMember({
          name: 'styleCard',
          type: 'object',
          fields: [
            imageWithAlt('image', 'Photo'),
            defineField({name: 'title', title: 'Title', type: 'string', validation: (r) => r.required()}),
            defineField({
              name: 'description',
              title: 'Description (optional)',
              type: 'text',
              rows: 2,
              description: 'One or two short lines shown under the title in the dark panel.',
            }),
            defineField({
              name: 'link',
              title: 'Link (optional)',
              type: 'string',
              description: 'A page (/contact-us), an anchor (#faq) or a full https:// address. Empty = the card is not clickable.',
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'description', media: 'image'}},
        }),
      ],
    }),

    // ---------- 5 · Experience section (third section) ----------
    imageWithAlt(
      'craftImage',
      'Showcase photo',
      'craft',
      'The rounded photo on the left. Empty = the "Why do you need…" photo, then the card photo.',
    ),
    defineField({
      name: 'craftHeading',
      title: 'Section heading',
      type: 'string',
      group: 'craft',
      description: 'e.g. “Precision Woodwork Tailored to Your Space”. Empty = the built-in heading for this collection.',
    }),
    defineField({
      name: 'craftHeadingGold',
      title: 'Gold part of the section heading',
      type: 'string',
      group: 'craft',
      description: 'Optional. The END of the heading shown in gold, typed exactly as in the heading. Empty = no gold.',
    }),
    defineField({
      name: 'craftText',
      title: 'Description',
      type: 'text',
      rows: 5,
      group: 'craft',
      description: 'The paragraph under the heading. Empty = the built-in text for this collection.',
    }),
    defineField({
      name: 'craftStats',
      title: 'Numbers (3 items)',
      type: 'array',
      group: 'craft',
      description: 'The row under the paragraph, e.g. 30+ / Years Expertise. Empty = the built-in three. Drag to reorder.',
      validation: (r) => r.max(3),
      of: [
        defineArrayMember({
          name: 'craftStat',
          type: 'object',
          fields: [
            defineField({name: 'value', title: 'Value', type: 'string', description: 'e.g. 30+, 50,000+, 100%', validation: (r) => r.required()}),
            defineField({name: 'label', title: 'Label', type: 'string', description: 'e.g. Years Expertise'}),
          ],
          preview: {select: {title: 'value', subtitle: 'label'}},
        }),
      ],
    }),

    // ---------- 3 · Key Features (tabs) ----------
    defineField({
      name: 'keyFeaturesHeading',
      title: 'Section heading',
      type: 'string',
      group: 'keyFeatures',
      initialValue: 'Key Features',
    }),
    defineField({
      name: 'keyFeaturesIntro',
      title: 'Intro text (right of the heading)',
      type: 'text',
      rows: 2,
      group: 'keyFeatures',
    }),
    objectList(
      'keyFeatures',
      'Tabs',
      'keyFeatures',
      'keyFeature',
      [
        defineField({
          name: 'tabLabel',
          title: 'Tab label',
          type: 'string',
          description: 'Also shown as the small label above the title, e.g. "3-night houseboat stay".',
          validation: (r) => r.required(),
        }),
        titleField,
        descField(4),
        imageWithAlt('image', 'Image'), // no group: nested fields can't use document groups
      ],
      {title: 'tabLabel', subtitle: 'title', media: 'image'},
      '3 tabs fit best. Drag to reorder.',
    ),

    // ---------- 4 · Why do you need… ----------
    defineField({
      name: 'whyHeading',
      title: 'Heading',
      type: 'string',
      group: 'why',
      description: 'Leave empty for "Why do you need <collection title>?".',
    }),
    defineField({name: 'whyText', title: 'Text', type: 'text', rows: 4, group: 'why'}),
    defineField({
      name: 'whyPoints',
      title: 'Critical points (bullets)',
      type: 'array',
      group: 'why',
      of: [defineArrayMember({type: 'string'})],
    }),
    imageWithAlt('whyImage', 'Image', 'why'),

    // ---------- 5 · Highlights ----------
    defineField({
      name: 'highlightsHeading',
      title: 'Section heading',
      type: 'string',
      group: 'highlights',
      initialValue: 'Highlights',
    }),
    objectList(
      'highlightItems',
      'Cards',
      'highlights',
      'highlightItem',
      [titleField, descField(3), imageWithAlt('image', 'Image')], // no group here either
      {title: 'title', subtitle: 'description', media: 'image'},
      'Image cards, 4 per row.',
    ),

    // ---------- 6 · Benefits ----------
    defineField({
      name: 'benefitsHeading',
      title: 'Section heading',
      type: 'string',
      group: 'benefits',
      description: 'Leave empty for "How does <collection title> benefit your brand?".',
    }),
    objectList(
      'benefits',
      'Benefit cards',
      'benefits',
      'benefit',
      [iconField, titleField, descField(3)],
      {icon: 'icon', title: 'title', subtitle: 'description'},
      'Dark cards, 4 per row.',
      true,
    ),

    // ---------- 7 · What we cover ----------
    defineField({
      name: 'coverHeading',
      title: 'Section heading',
      type: 'string',
      group: 'cover',
      initialValue: 'What we cover',
    }),
    defineField({
      name: 'coverIntro',
      title: 'Intro text (right of the heading)',
      type: 'text',
      rows: 2,
      group: 'cover',
    }),
    objectList(
      'coverItems',
      'Items',
      'cover',
      'coverItem',
      [
        iconField,
        titleField,
        defineField({
          name: 'description',
          title: 'Description (optional)',
          type: 'text',
          rows: 2,
        }),
      ],
      {icon: 'icon', title: 'title', subtitle: 'description'},
      'Icon cards, 4 per row (8 fills two rows).',
      true,
    ),

    // ---------- 6 · Call to action ----------
    defineField({
      name: 'ctaEyebrow',
      title: 'Small label (optional)',
      type: 'string',
      group: 'cta',
      initialValue: "Let's talk",
    }),
    defineField({
      name: 'ctaHeading',
      title: 'Heading',
      type: 'string',
      group: 'cta',
      initialValue: 'Start your project with Royal Grain.',
    }),
    defineField({
      name: 'ctaHeadingGold',
      title: 'Heading: gold part',
      type: 'string',
      group: 'cta',
      description:
        'The words of the heading shown in gold. Empty: the last two words are gold.',
    }),
    defineField({
      name: 'ctaText',
      title: 'Text',
      type: 'text',
      rows: 2,
      group: 'cta',
      initialValue:
        'Talk to our team to plan the right piece for your space, budget and style.',
    }),
    defineField({
      name: 'ctaButtonLabel',
      title: 'Button text',
      type: 'string',
      group: 'cta',
      initialValue: 'Get in touch',
    }),
    defineField({
      name: 'ctaLink',
      title: 'Button link',
      type: 'string',
      group: 'cta',
      description: 'A page on this site (e.g. /contact-us) or a full https:// link.',
      initialValue: '/contact-us',
      validation: (r) =>
        r.custom(
          (v) =>
            !v || /^(\/|https?:\/\/)/.test(v) || 'Start with / for a page on this site, or https://',
        ),
    }),
    imageWithAlt(
      'ctaImage',
      'Showcase photo (right side)',
      'cta',
      'Fills the right half of the card. Empty: a photo of this collection is used.',
    ),
    // ---------- 7 · Why Choose ----------
    defineField({
      name: 'whyChooseHeading',
      title: 'Heading',
      type: 'string',
      group: 'whyChoose',
      initialValue: 'Why Choose',
      description:
        'White part of the heading. Leave the whole section empty to use the shared content from Explore Collections Page.',
    }),
    defineField({
      name: 'whyChooseHeadingGold',
      title: 'Heading: gold part',
      type: 'string',
      group: 'whyChoose',
      initialValue: 'Royal Grain',
      description: 'Shown in gold after the heading.',
    }),
    defineField({
      name: 'whyChooseItems',
      title: 'Cards',
      type: 'array',
      group: 'whyChoose',
      description:
        'Dark cards, 3 per row. Add, edit and drag to reorder. Without an icon the section shows its built-in gold line icons.',
      initialValue: [
        {
          _type: 'strength',
          title: '100% Pure Teakwood',
          description:
            'Authentic, premium solid teakwood selected for lasting strength and natural beauty.',
        },
        {
          _type: 'strength',
          title: 'Master Craftsmanship',
          description:
            'Rooted in traditional craft, refined with modern precision by skilled artisans.',
        },
        {
          _type: 'strength',
          title: 'Bespoke Interiors',
          description:
            'Custom-built furniture and interiors, thoughtfully tailored to your space.',
        },
      ],
      of: [
        defineArrayMember({
          name: 'strength',
          type: 'object',
          fields: [
            titleField,
            descField(3),
            imageWithAlt(
              'iconImage',
              'Icon / image (optional)',
              undefined,
              'Upload your own icon (PNG, SVG or photo). Empty: the built-in gold icon for this card is used.',
            ),
            defineField({
              ...iconField,
              name: 'icon',
              title: 'Icon (SVG, older cards)',
              description:
                'Older way of adding an icon. The uploaded Icon / image above is used first.',
            } as any),
          ],
          preview: {
            select: {title: 'title', subtitle: 'description', media: 'iconImage'},
          },
        }),
      ],
    }),
    // ---------- 8 · FAQ ----------
    defineField({
      name: 'faqHeading',
      title: 'Section heading',
      type: 'string',
      group: 'faq',
      initialValue: 'Frequently Asked Questions',
    }),
    objectList(
      'faqs',
      'Questions',
      'faq',
      'faq',
      [
        defineField({
          name: 'question',
          title: 'Question',
          type: 'string',
          validation: (r) => r.required(),
        }),
        defineField({
          name: 'answer',
          title: 'Answer',
          type: 'text',
          rows: 4,
          validation: (r) => r.required(),
        }),
      ],
      {title: 'question', subtitle: 'answer'},
      'The first question opens by default. Drag to reorder.',
    ),
    defineField({name: 'seo', title: 'SEO', type: 'seoFields', group: 'seo'}),
  ]),
  orderings: [
    {title: 'Display order', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]},
  ],
  preview: {
    select: {title: 'title', subtitle: 'slug.current', media: 'image'},
  },
})