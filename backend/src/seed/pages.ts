// The words on every page. After the first import, edit these in the CMS, not here.
const p = (...points: string[]) => points.join('\n')
export const pages = (id: { swap: (s: string) => number; article: (s: string) => number; mcp: (s: string) => number; skill: (s: string) => number; firstSwaps: number[] }) => [
  { slug: 'free', title: 'Free swaps', line: 'Find the app you pay for. We will show you free ones that do the same job.' },
  { slug: 'tools', title: 'Tools that start free' },
  { slug: 'categories', title: 'Categories', line: 'Pick what you need help with.' },
  { slug: 'collections', title: 'Collections', line: 'Small sets of tools for one goal.' },
  { slug: 'apps', title: 'Works with', line: 'Already use something? Find tools that fit it.' },
  { slug: 'new', title: 'Just added', line: 'The newest tools on FreeFirst.' },
  { slug: 'today', title: 'Tool of the day' },
  { slug: 'deals', title: 'Deals', line: 'Free and cheaper plans you may qualify for. We label every partner deal.' },
  { slug: 'compare', title: 'Paid vs Free', line: 'Simple answers before you spend money.', mood: 'think', layout: [{ blockType: 'list' }, { blockType: 'note', body: 'Looking for a free replacement instead? [See free swaps](/free)' }] },
  { slug: 'start', title: 'Start here', line: 'Never used AI? Five days, about ten minutes a day.', mood: 'wow' },
  { slug: 'prompts', title: 'Prompts', line: 'Copy one, change the parts in [brackets], and paste it into your AI app.', mood: 'wink' },
  { slug: 'blog', title: 'Articles', line: 'Short guides and best-of lists, with no jargon.' },
  { slug: 'reels', title: 'Reels', line: 'Watch the short version, then follow the steps.' },
  { slug: 'courses', title: 'Free courses', line: 'Good places to learn without paying first.' },
  { slug: 'downloads', title: 'Free downloads', line: 'Lists to keep. No email needed.', mood: 'wink', layout: [{ blockType: 'list' }, { blockType: 'note', body: 'The files are made from this site, so they always match it.' }] },
  { slug: 'mcp', title: 'MCP servers', line: 'Connect your AI to the apps you use.' },
  { slug: 'skills', title: 'Skills', line: 'Teach your AI a job once. It remembers how.' },
  { slug: 'github', title: 'GitHub finds', line: 'GitHub is where people share free software. These are worth a look. Star counts are from 1 January 2027.' },
  { slug: 'inspiration', title: 'Inspiration', line: 'Ideas, pictures, fonts and parts for your next project.' },
  { slug: 'curations', title: 'Curations', line: 'Find a good idea for your next project.' },
  { slug: 'previews', title: 'Link previews', line: 'The picture people see when you share a link. Here are eight simple ideas, drawn by us.', layout: [{ blockType: 'list' }, { blockType: 'note', body: 'Use a picture that is 1200 by 630 pixels. Keep the words big, because most people see it on a phone.' }] },
  { slug: 'motion', title: 'Motion', line: 'Tap one to play it, then copy the CSS.', layout: [{ blockType: 'list' }, { blockType: 'note', body: 'Some people turn motion off because it makes them feel ill. Respect the "reduce motion" setting in your own site too.' }] },
  { slug: 'launches', title: 'Launch videos', line: 'See how good companies introduce something new.' },
  { slug: 'menu', title: 'Everything here' },
  {
    slug: 'on-device', title: 'AI on your device', line: 'Some AI runs on your phone or computer, so your data can stay with you.',
    layout: [
      { blockType: 'columns', columns: [{ heading: 'Why it is nice', points: p('It can be more private', 'Some of it works without internet', 'There is often no extra subscription') }, { heading: 'What to expect', points: p('Smaller models, so simpler answers', 'It uses storage and battery', 'Many phones mix this with online AI') }] },
      { blockType: 'list' }, { blockType: 'note', body: 'Features change by country, language and device. Check the official page before you buy anything.' },
    ],
  },
  {
    slug: 'sale', hide: true, title: 'Black Friday', mood: 'think',
    layout: [
      { blockType: 'countdown', date: '2027-11-26T12:00:00.000Z', before: 'The next one is on 26 November 2027. That is {days} days away.', after: 'Deals will be listed here.' },
      { blockType: 'columns', columns: [{ heading: 'Before you buy', points: p('Is there a free tool that does it?', 'Did you need it last month?', 'What does it cost after the first year?', 'Can you cancel online?') }, { heading: 'How we will list deals', points: p('The normal price and the sale price', 'The day it ends', 'A clear label if we earn from the link', 'A free option next to every deal') }] },
      { blockType: 'swaps', heading: 'Try these before you pay', items: id.firstSwaps },
      { blockType: 'note', body: 'There are no sale prices here yet because no sale is running. [See offers open all year](/deals)' },
    ],
  },
  {
    slug: 'agents', title: 'AI agents', line: 'An agent is an AI that can do things, not only talk. These two things make it more useful.', mood: 'wow',
    layout: [
      { blockType: 'agents', serversText: 'They connect your AI to an app, so it can look things up or do a job there.', servers: ['notion', 'microsoft-learn', 'canva', 'playwright'].map(id.mcp), skillsText: 'They teach your AI how to do one job well, so you explain it once.', skills: ['docx', 'canvas-design', 'xlsx', 'skill-creator'].map(id.skill) },
      { blockType: 'articles', heading: 'New to this?', line: 'Read these first.', items: ['what-is-mcp', 'what-is-a-skill', 'add-your-first-mcp-server'].map(id.article) },
      { blockType: 'note', body: '**Stay safe.** Only add things from people you trust. An agent can change or delete files and messages if you let it.' },
    ],
  },
  {
    slug: 'connect', hide: true, title: 'FreeFirst in your AI', line: 'Ask for a free tool without leaving your chat.', mood: 'wow',
    layout: [
      { blockType: 'badge', label: 'Planned' }, { blockType: 'note', body: 'This is not live yet. The page shows how it will work.' },
      { blockType: 'columns', columns: [{ heading: 'What you could ask', points: p('What can I use instead of Photoshop?', 'Find me a free form builder.', 'Is Canva Pro worth it?', 'Which video tool has no watermark?') }, { heading: 'How it will work', points: p('You add one address to your AI app', 'It reads our list and nothing else', 'It needs no account', 'It never sees your files') }] },
      { blockType: 'buttons', buttons: [{ label: 'Use a server that works today', to: '/mcp' }] },
    ],
  },
  {
    slug: 'about', title: 'About FreeFirst', line: 'A simple idea: before you pay, look for free.',
    layout: [
      { blockType: 'mascot', heading: 'Made for beginners', body: 'Good free tools are easy to miss. We collect them, explain them in plain words, and tell you when paying is worth it.', buttons: [{ label: 'Follow on Instagram', to: 'https://www.instagram.com/freefirst.ai' }] },
      { blockType: 'columns', columns: [{ heading: 'Our promises', points: p('Free options come first', 'Sponsored and affiliate links are always labelled', 'We say when something has not been checked', 'No promises about making money') }, { heading: 'What a verdict means', points: p('**Stay Free:** most people do not need to pay', '**Pay If…:** paying helps in one clear case', '**Worth It:** paying makes sense for most people') }] },
    ],
  },
  {
    slug: 'rules', title: 'Listing rules', line: 'What gets on FreeFirst, and what does not.',
    layout: [
      { blockType: 'columns', columns: [{ heading: 'Yes please', points: p('Free, or a free plan you can really use', 'A working official website', 'Clear about who makes it', 'Useful to a beginner') }, { heading: 'No thank you', points: p('Free trials that ask for a card first', 'Cracked or copied software', 'Gambling, adult or get-rich-quick tools', 'Tools that hide their prices or limits') }, { heading: 'How we write a listing', points: p('In our own words, never copied', 'With the catch, not only the good part', 'With the date we checked the free plan') }, { heading: 'When we remove one', points: p('The free plan ends', 'The site goes offline', 'It becomes unsafe') }] },
      { blockType: 'buttons', buttons: [{ label: 'Submit a tool', to: '/submit' }, { label: 'Report a listing', to: '/report', light: true }] },
    ],
  },
  {
    slug: 'sponsor', hide: true, title: 'Sponsored spots', line: 'Companies can pay to be seen. They cannot pay for our opinion.',
    layout: [
      { blockType: 'columns', columns: [{ heading: 'What a company gets', points: p('A spot near the top of one category', 'A clear "Sponsored" label', 'The same honest listing as everyone else') }, { heading: 'What money cannot buy', points: p('A better verdict', 'A place in First Picks', 'Hiding the catch') }, { heading: 'Price', body: 'Not decided yet.' }] },
      { blockType: 'sampleListing', name: 'Example tool', body: 'This is how a paid spot will look. No company is paying us right now.' },
      { blockType: 'buttons', buttons: [{ label: 'Ask about a spot', to: '/contact' }] },
    ],
  },
  { slug: 'submit', title: 'Submit a tool', line: 'Know a good free tool? We read every suggestion.', layout: [{ blockType: 'form', kind: 'Submit a tool' }, { blockType: 'columns', columns: [{ heading: 'What we add', points: p('It is free, or has a free plan you can really use', 'It has a clear official website', 'A beginner can understand what it does', 'Paying us never changes a verdict') }] }] },
  { slug: 'feedback', title: 'Feedback', line: 'What should we make better?', layout: [{ blockType: 'form', kind: 'Feedback' }] },
  { slug: 'report', title: 'Report a mistake', line: 'Wrong price, dead link, or something broken? Tell us.', mood: 'think', layout: [{ blockType: 'form', kind: 'Report a mistake' }] },
  { slug: 'ask', title: 'Stuck on something?', line: 'Tell us what you are trying to do. Your problem could be our next guide.', layout: [{ blockType: 'mascot', heading: 'Any problem is fine', body: '"I need a poster by tonight." "I pay for five apps and hate it." Say it in your own words.', buttons: [{ label: 'Tell us your problem', to: 'https://tally.so/r/dblzLD' }] }] },
  { slug: 'contact', title: 'Contact', line: 'Questions, corrections or partner ideas.', layout: [{ blockType: 'buttons', buttons: [{ label: 'Send us a message', to: '/feedback' }, { label: 'Tell us your problem', to: 'https://tally.so/r/dblzLD', light: true }] }, { blockType: 'note', body: 'Found a mistake? [Report it here](/report).' }] },
  {
    slug: 'privacy', title: 'Privacy', line: 'What we collect, and what you can say no to. Updated 1 January 2027.',
    layout: [
      { blockType: 'text', heading: 'What stays on your device', body: 'Your Backpack, your Start Here progress and your cookie choice are saved in your browser. We cannot see them.' },
      { blockType: 'text', heading: 'What you send us', body: 'When you use a form on this site, we keep what you wrote, and your email if you gave one, so we can read it and answer. To have it deleted, [send us a message](/feedback).' },
      { blockType: 'text', heading: 'Counting visits', body: 'If you press Allow, Google Analytics may count visits and show us which pages people use. It uses cookies and sends Google details such as your device type and rough location. If you say no, it does not load.' },
      { blockType: 'text', heading: 'Ads', body: 'If you press Allow, we may show ads from Google. Google and its partners use cookies to choose ads based on your visits to this site and other sites. You can turn off personal ads in [Google Ads Settings](https://adssettings.google.com), or for other companies at [aboutads.info](https://optout.aboutads.info). Read [how Google uses data from sites like ours](https://policies.google.com/technologies/partner-sites).' },
      { blockType: 'text', heading: 'Changing your mind', body: 'When visit counting or ads are on, every page has a Cookie choices button at the bottom.' },
      { blockType: 'text', heading: 'Other services', body: 'When you press play on a reel or a launch video, it loads from Instagram or YouTube, and they may use cookies. The problem form is run by Tally. The company that hosts this site sees basic details, such as your IP address, to deliver pages and stop abuse.' },
    ],
  },
  {
    slug: 'terms', title: 'Terms', line: 'The simple rules for using FreeFirst. Updated 1 January 2027.',
    layout: [
      { blockType: 'text', heading: 'Check before you pay', body: "Prices and free plans change often. The tool's own website is always the final word." },
      { blockType: 'text', heading: 'Other websites', body: 'We link to tools we do not own. Their rules apply when you use them.' },
      { blockType: 'text', heading: 'Ads and partner links', body: 'Some pages may show ads or partner links, and we label them. Nobody can pay to change what we say about a tool.' },
      { blockType: 'text', heading: 'Names and logos', body: 'Product names belong to their owners. A listing does not mean they work with us.' },
    ],
  },
]
