// Starting text of the Terms and Conditions. It pre-fills the Studio document, and the website shows
// it until that document is published. After publishing, edit the terms in the Studio, not here.

type Span = {_type: 'span'; _key: string; text: string; marks: string[]}
type LinkDef = {_type: 'link'; _key: string; href: string}

let count = 0

// "[label](address)" inside the text becomes a link
function block(text: string, style = 'normal', listItem?: 'bullet') {
  const key = `tc${count++}`
  const markDefs: LinkDef[] = []
  const children: Span[] = []
  const add = (value: string, marks: string[] = []) => {
    if (value) children.push({_type: 'span', _key: `${key}s${children.length}`, text: value, marks})
  }
  let last = 0
  for (const match of text.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)) {
    add(text.slice(last, match.index))
    const linkKey = `${key}l${markDefs.length}`
    markDefs.push({_type: 'link', _key: linkKey, href: match[2]})
    add(match[1], [linkKey])
    last = match.index + match[0].length
  }
  add(text.slice(last))
  return {
    _type: 'block' as const,
    _key: key,
    style,
    ...(listItem ? {listItem, level: 1} : {}),
    markDefs,
    children,
  }
}

const h2 = (text: string) => block(text, 'h2')
const p = (text: string) => block(text)
const bullet = (text: string) => block(text, 'normal', 'bullet')

export const TERMS_TITLE = 'Terms and Conditions'
export const TERMS_LAST_UPDATED = '2026-12-29'

export const TERMS_CONTENT = [
  p('Royal Grain Woodcraft & Interiors\nWebsite: [https://www.royalgrainwoodcraft.in/](https://www.royalgrainwoodcraft.in/)\nEmail: [royalgrainwood@gmail.com](mailto:royalgrainwood@gmail.com)\nAddress: Puthentheru, Tanur, Malappuram, Kerala, India - 676302'),
  h2('1. General & Acceptance'),
  p('Welcome to Royal Grain Woodcraft & Interiors. Please read these Terms and Conditions carefully before accessing or using our website.'),
  p('These Terms govern your access to and use of our website, including browsing product collections, viewing woodcraft designs, submitting enquiries and requesting quotations for our furniture and interior design services.'),
  p('For the purpose of these Terms:'),
  bullet('"We", "Us", "Our" or "Company" refer to Royal Grain Woodcraft & Interiors.'),
  bullet('"You", "Your" or "User" refer to any individual accessing or using our website or services.'),
  p('These Terms constitute an electronic record under the Information Technology Act, 2000, and applicable Indian laws.'),
]

// Added by the website only while the Studio document is unpublished
export const TERMS_PENDING_NOTE = p(
  'The remaining terms are being finalised. For questions in the meantime, please [contact us](/contact-us).',
)
