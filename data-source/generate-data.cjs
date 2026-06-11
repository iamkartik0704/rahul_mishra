const fs = require('fs');
const raw = JSON.parse(fs.readFileSync('data-source/raw_fac.json', 'utf8'));
const r = raw.data || raw;
const blocks = JSON.parse(fs.readFileSync('data-source/parsed_blocks.json', 'utf8'));

const clean = (s) => s.replace(/\s+/g, ' ').trim();
const stripNum = (s) => clean(s.replace(/^\s*\d+\s*[.)]\s*/, ''));
const decodeEmail = (s) => s.replace(/\[\*?AT\]/i, '@').replace(/\[\*?DOT\]/gi, '.');
const yearOf = (s) => {
  const ys = (s.match(/\b(19|20)\d{2}\b/g) || []).map(Number).filter((y) => y <= 2026);
  return ys.length ? Math.max(...ys) : null;
};
const mapItems = (arr) => (arr || []).map((it) => ({ text: stripNum(it.text), links: it.links || [] }));
const cited = (arr) => mapItems(arr).map((it) => ({ ...it, year: yearOf(it.text) }));

// Professional experience: parse "ROLE at ORG from START to END"
function parseExp(text) {
  const t = clean(text).replace(/20204/, '2024'); // fix obvious source typo
  const [head, tail] = t.split(/\s+from\s+/i);
  let role = head, org = '';
  const at = head.split(/\s+at\s+/i);
  if (at.length === 2) { role = clean(at[0]); org = clean(at[1]); }
  else { const m = head.match(/^(.*?)\s+(IISc.*|IIT.*|DA-IICT.*)$/i); if (m) { role = clean(m[1]); org = clean(m[2]); } }
  let period = tail ? clean(tail).replace(/\s+to\s+/i, ' – ') : '';
  period = period.replace(/\bSept\b/, 'Sep');
  return { role, org, period, current: false };
}

const research = clean(r.researchInterests).split(',').map(clean).filter(Boolean);

const identity = {
  name: r.name,
  designation: r.designation,
  department: 'Department of Computer Science & Engineering',
  institute: 'Indian Institute of Technology Patna',
  email: decodeEmail(r.email),
  phone: clean(r.phone),
  photo: { webp: '/rahul-mishra.webp', jpg: '/rahul-mishra.jpg' },
  personalWebsite: r.personalWebsite || null,
  profileUrl: 'https://iitp.ac.in/departments/computer-science-engineering/faculty/profile?id=' + r.id,
};

const experience = [
  { role: r.designation, org: identity.institute + ' · Dept. of CSE', period: 'Present', current: true },
  ...(blocks.professionalExperiences || []).map((it) => parseExp(it.text)),
];

const biography = [
  `${r.name} is ${/^[aeiou]/i.test(r.designation) ? 'an' : 'a'} ${r.designation} in the ${identity.department} at the ${identity.institute}. His research sits at the intersection of distributed intelligence and connected sensing, spanning ${research.slice(0, -1).join(', ')}${research.length > 1 ? ', and ' : ''}${research[research.length - 1]}.`,
  `Prior to joining IIT Patna, he held positions at DA-IICT Gandhinagar and the Indian Institute of Science (IISc) Bangalore. His work has appeared in leading IEEE/ACM venues including IEEE Transactions on Mobile Computing, IEEE Transactions on Parallel and Distributed Systems, and ACM BuildSys, with a strong focus on federated learning, fog computing, and the Internet of Things.`,
];

const sections = [
  { id: 'research', nav: 'Research', title: 'Research Interests', layout: 'pills', items: research.map((t) => ({ text: t })) },
  { id: 'experience', nav: 'Experience', title: 'Professional Experience', layout: 'timeline', items: experience },
  { id: 'publications', nav: 'Publications', title: 'Journal Publications', layout: 'cards', count: true, items: cited(blocks.publications) },
  { id: 'conferences', nav: 'Conferences', title: 'Conference Papers', layout: 'cards', count: true, items: cited(blocks.conferences) },
  { id: 'patents', nav: 'Patents', title: 'Patents', layout: 'cards', items: mapItems(blocks.patents) },
  { id: 'books', nav: 'Books', title: 'Books & Monographs', layout: 'cards', items: mapItems(blocks.books) },
  { id: 'awards', nav: 'Awards', title: 'Awards & Honours', layout: 'list', items: mapItems(blocks.awardsHonours) },
  { id: 'teaching', nav: 'Teaching', title: 'Courses Taught', layout: 'tags', items: mapItems(blocks.coursesTaught) },
  { id: 'memberships', nav: 'Affiliations', title: 'Professional Bodies', layout: 'list', items: mapItems(blocks.professionalBodies) },
].filter((s) => s.items && s.items.length);

const out = {
  meta: {
    source: identity.profileUrl,
    note: 'Content is data-driven. Edit this file to update any field, title, or section; the UI re-renders automatically.',
  },
  identity,
  biography,
  sections,
};

fs.writeFileSync('src/data/profileData.json', JSON.stringify(out, null, 2));
console.log('Wrote src/data/profileData.json');
console.log('Sections:', sections.map((s) => `${s.title}(${s.items.length})`).join(', '));
console.log('Email:', identity.email, '| Exp entries:', experience.length);
console.log('Exp:', experience.map((e) => `${e.role}@${e.org} [${e.period}]`).join(' || '));
