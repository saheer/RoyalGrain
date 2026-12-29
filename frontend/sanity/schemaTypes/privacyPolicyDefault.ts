// Starting text of the Privacy Policy. It pre-fills the Studio document, and the website shows it
// until that document is published. After publishing, edit the policy in the Studio, not here.

type Span = {_type: 'span'; _key: string; text: string; marks: string[]}
type LinkDef = {_type: 'link'; _key: string; href: string}

let count = 0

// "[label](address)" inside the text becomes a link
function block(text: string, style = 'normal', listItem?: 'bullet') {
  const key = `pp${count++}`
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
const h3 = (text: string) => block(text, 'h3')
const p = (text: string) => block(text)
const list = (...items: string[]) => items.map((item) => block(item, 'normal', 'bullet'))

const SITE = '[https://www.royalgrainwoodcraft.in/](https://www.royalgrainwoodcraft.in/)'
const EMAIL = '[royalgrainwood@gmail.com](mailto:royalgrainwood@gmail.com)'

export const PRIVACY_POLICY_TITLE = 'Privacy Policy'
export const PRIVACY_POLICY_EFFECTIVE_DATE = '2026-12-29'

export const PRIVACY_POLICY_CONTENT = [
  p(`Website: ${SITE}\nCompany: Royal Grain Woodcraft & Interiors`),
  h2('1. Introduction & Legal Compliance'),
  p(`Welcome to Royal Grain Woodcraft & Interiors. We respect your privacy and are committed to protecting the Personal Information you share with us through our website, ${SITE}.`),
  p('This Privacy Policy explains how we collect, use, store, and protect your information when you browse our website, submit an enquiry, request a quotation, or communicate with us regarding our custom woodcraft, teakwood furniture, and interior design services.'),
  p('We handle personal information in accordance with applicable Indian data protection and privacy laws, including:'),
  ...list(
    'The Information Technology Act, 2000.',
    'The Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011 (SPDI Rules 2011), to the extent applicable.',
    'The Digital Personal Data Protection Act, 2023, and applicable rules and provisions as they come into force.',
  ),
  p('By using our website and voluntarily submitting your information, you acknowledge the practices described in this Privacy Policy.'),
  h2('2. Information We Collect'),
  p('We may collect the following categories of information when you interact with our website or contact our team.'),
  h3('A. Personal Information'),
  p('When you submit an enquiry or contact form, we may collect:'),
  ...list(
    'Full name.',
    'Email address.',
    'Mobile or WhatsApp number.',
    'City, location, or delivery address, where required.',
    'Project details and service preferences.',
    'Any additional information you voluntarily provide.',
  ),
  h3('B. Project-Related Information'),
  p('For custom furniture and interior design enquiries, we may collect:'),
  ...list(
    'Furniture and woodcraft requirements.',
    'Interior design preferences and specifications.',
    'Project measurements and site details.',
    'Reference photographs, drawings, or design attachments.',
    'Budget estimates and quotation-related information.',
  ),
  h3('C. Technical and Website Usage Information'),
  p('When you visit our website, certain technical information may be collected automatically, including:'),
  ...list(
    'IP address.',
    'Browser type and device information.',
    'Operating system.',
    'Pages visited and browsing activity.',
    'Date, time, and duration of website visits.',
    'Website traffic and performance data.',
  ),
  p('We collect only the information reasonably necessary for the purposes explained in this policy.'),
  h2('3. How We Use Your Information'),
  p('We use your information to:'),
  ...list(
    'Respond to your enquiries and contact you about them.',
    'Prepare designs, estimates and quotations.',
    'Plan, make, deliver and install the furniture or interiors you ask for.',
    'Send updates to the email address you give us when you subscribe to our newsletter.',
    'Keep our website working and protect our forms from spam and misuse.',
    'Meet our legal, accounting and regulatory obligations.',
  ),
  p('You can stop receiving newsletter emails at any time by writing to us.'),
  h2('4. Cookies and Security Checks'),
  p('Our enquiry form uses Cloudflare Turnstile to tell real visitors apart from automated programs. Cloudflare may process technical information about your browser and device, and may use cookies or similar technologies, to carry out this check.'),
  p('You can block or delete cookies in your browser settings. Some features, such as the enquiry form, may then not work as expected.'),
  h2('5. How We Share Information'),
  p('We do not sell your personal information. We share it only as needed:'),
  ...list(
    'With service providers that help us run the website and handle enquiries, such as Vercel (website hosting), Sanity (content and data storage), Resend (email delivery) and Cloudflare (spam protection).',
    'With craftspeople, installers or delivery partners who need the details to complete your project.',
    'With government or law enforcement authorities when the law requires it.',
  ),
  p('Some of these service providers may process information on servers outside India.'),
  h2('6. Data Security and Retention'),
  p('We take reasonable steps to protect your information against unauthorised access, loss, misuse or disclosure. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.'),
  p('We keep personal information only for as long as it is needed for the purposes in this policy, or for as long as the law requires.'),
  h2('7. Your Rights and Choices'),
  p('Subject to applicable law, you may ask us to:'),
  ...list(
    'Tell you what personal information we hold about you.',
    'Correct or update information that is inaccurate or incomplete.',
    'Delete information that we no longer need to keep.',
    'Stop using your information where you have withdrawn your consent.',
  ),
  p('To make a request, contact us using the details below. We may need to confirm your identity before we act on it.'),
  h2('8. Children\'s Privacy'),
  p('Our services are intended for adults. We do not knowingly collect personal information from anyone under 18. If you believe a child has shared information with us, please contact us so that we can delete it.'),
  h2('9. Third-Party Links'),
  p('Our website links to other services, such as Facebook, Instagram and YouTube. Their own privacy policies apply when you visit them.'),
  h2('10. Changes to This Policy'),
  p('We may update this policy from time to time. The latest version will always be on this page, with its effective date.'),
  h2('11. Grievances and Contact'),
  p('For questions, requests or complaints about your personal information, contact our Grievance Officer. We aim to resolve complaints within one month of receiving them.'),
  p(`Grievance Officer\nRoyal Grain Woodcraft & Interiors\nPuthentheru, Tanur, Malappuram, Kerala, India - 676302\nEmail: ${EMAIL}`),
  p('You can also reach us through our [Contact Us](/contact-us) page.'),
].flat()
