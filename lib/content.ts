export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  code?: string[];
  table?: { shortcut: string; purpose: string }[];
};

export type Article = {
  slug: string;
  number: string;
  category: string;
  title: string;
  dek: string;
  readTime: string;
  tone: 'blue' | 'violet' | 'teal';
  visualWord: string;
  intro: string[];
  sections: ArticleSection[];
  conclusion: string[];
  references: { label: string; href: string }[];
};

export const articles: Article[] = [
  {
    slug: 'online-security',
    number: '01',
    category: 'Cybersecurity',
    title: 'How to Protect Your Online Accounts as a Student',
    dek: 'Five realistic habits that make your school, social, and financial accounts much harder to compromise.',
    readTime: '7 min read',
    tone: 'blue',
    visualWord: 'SECURE',
    intro: [
      'A typical student signs in to email, a learning management system, cloud storage, social media, and payment apps—often from the same phone or laptop. Those accounts hold class files, private conversations, contact details, and sometimes financial information. One stolen password can therefore create problems far beyond a single login.',
      'Online security does not need to be complicated. A few repeatable habits can stop many common attacks and make it easier to recover when something goes wrong. Start with the accounts that matter most: your primary email, school portal, cloud drive, and banking or payment apps.',
    ],
    sections: [
      {
        heading: '1. Use a unique, strong password for every account',
        paragraphs: [
          'Short passwords based on a name, birthday, or favorite team are easier to guess. Reusing one password is even riskier: if one service is breached, attackers may try that same email-and-password combination elsewhere. Use a different password for every important account and make it long enough that it is difficult to guess.',
          'A password manager can generate and remember unique passwords for you. Protect the manager itself with a strong master password. If you prefer a passphrase, combine several unrelated words with numbers or symbols in a way that you can remember without using personal facts.',
        ],
        code: ['Weak: john123', 'Stronger pattern: CoffeeStudy!Laptop2026'],
      },
      {
        heading: '2. Turn on multifactor authentication',
        paragraphs: [
          'Multifactor authentication, also called MFA or 2FA, asks for more than a password. After entering your password, you may approve a prompt, use an authenticator app, enter a code, or use a security key. That second step helps protect the account even if someone learns your password.',
          'Enable MFA first on your email because password-reset links for other services usually arrive there. Then protect your school portal, cloud storage, social networks, and financial apps. Save recovery codes in a secure place instead of keeping the only copy on the phone you might lose.',
        ],
      },
      {
        heading: '3. Pause before you click',
        paragraphs: [
          'Phishing messages try to create urgency: “Your account will be closed,” “Your payment failed,” or “Open this file now.” The sender may copy a school logo or use a display name that looks familiar. Before clicking, check the full sender address, hover over links when possible, and look for unusual spelling or a domain that is slightly wrong.',
          'Never type a password into a page reached through a suspicious message. Open the official app or type the known website address yourself. If a message claims to come from your school, confirm it through an official contact channel. Report suspicious messages so other students can avoid them too.',
        ],
        bullets: ['Unexpected urgency', 'A request for your password or verification code', 'An unfamiliar attachment', 'A link whose domain does not match the organization'],
      },
      {
        heading: '4. Use public Wi-Fi with good judgment',
        paragraphs: [
          'Most modern websites protect traffic with HTTPS, so public Wi-Fi is not automatically unsafe. Still, confirm that the network name is legitimate and that the browser shows a secure connection. Avoid joining look-alike networks, disable automatic connection to unknown hotspots, and do not ignore certificate warnings.',
          'If a network behaves strangely or a sensitive site does not show HTTPS, switch to mobile data or wait until you have a trusted connection. Remember that the network name alone does not prove who operates it.',
        ],
      },
      {
        heading: '5. Keep devices and apps updated',
        paragraphs: [
          'Updates often fix security weaknesses as well as bugs. Turn on automatic updates for your operating system, browser, phone, and frequently used apps. Restart when an update requires it instead of postponing for weeks. Remove software and browser extensions you no longer use because every installed tool adds another thing to maintain.',
          'Also lock your screen with a PIN, password, fingerprint, or face recognition. A secure account is less useful if anyone can open an unattended device.',
        ],
      },
    ],
    conclusion: [
      'Good security is a routine, not a one-time setup. Use unique passwords, add MFA, question urgent messages, connect carefully, and install updates. These small actions take only minutes, but together they reduce the chance that one mistake becomes a major academic or personal problem.',
    ],
    references: [
      { label: 'CISA — Secure Our World', href: 'https://www.cisa.gov/secure-our-world' },
      { label: 'FTC — How to Recognize and Avoid Phishing Scams', href: 'https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams' },
      { label: 'FTC — Are Public Wi-Fi Networks Safe?', href: 'https://consumer.ftc.gov/articles/are-public-wi-fi-networks-safe-what-you-need-know' },
    ],
  },
  {
    slug: 'ai-for-students',
    number: '02',
    category: 'Artificial Intelligence',
    title: 'How AI Can Help Students Without Doing Their Work for Them',
    dek: 'Use AI to explain, question, and improve your work—without handing over the thinking that makes learning valuable.',
    readTime: '7 min read',
    tone: 'violet',
    visualWord: 'LEARN',
    intro: [
      'Artificial intelligence tools can explain a difficult topic in seconds, suggest an outline, review a paragraph, or help trace a programming error. That speed is useful, but it can also tempt students to skip the struggle that produces real understanding. If a tool completes every important decision, the final output may look finished while the student has learned very little.',
      'A better approach is to treat AI as a learning assistant. Use it to ask questions, compare options, and receive feedback, while keeping responsibility for the ideas, evidence, and final work. Your instructor’s rules always come first.',
    ],
    sections: [
      {
        heading: '1. Ask for explanations, not finished answers',
        paragraphs: [
          'When a lesson feels confusing, ask AI to explain it at your current level. You can request an analogy, a step-by-step example, or a short quiz. Follow up when an explanation is unclear. This turns the conversation into guided practice instead of answer collection.',
          'After reading the explanation, close the tool and restate the idea in your own words. Then solve a similar problem independently. If you cannot explain why a solution works, you are not finished learning it.',
        ],
        code: ['Helpful: Explain recursion with one simple JavaScript example, then quiz me.', 'Unhelpful: Complete my entire programming assignment.'],
      },
      {
        heading: '2. Brainstorm before you commit',
        paragraphs: [
          'AI can help generate research questions, presentation angles, project themes, or website concepts. Give it your subject, audience, and constraints, then ask for several different directions. Treat the suggestions as raw material rather than final choices.',
          'Select an idea because you understand and care about it—not simply because it appeared first. Improve it with your own experience, class discussions, and research. Original work often begins with a prompt, but it becomes meaningful through human judgment.',
        ],
        bullets: ['Compare three possible presentation angles', 'List questions an audience may ask', 'Suggest counterarguments to investigate', 'Turn a broad topic into a focused research question'],
      },
      {
        heading: '3. Improve writing without losing your voice',
        paragraphs: [
          'A useful writing prompt asks for feedback: identify unclear sentences, point out missing transitions, or check whether the structure fits the intended audience. Ask the tool to explain each suggestion so you can decide whether it actually improves the piece.',
          'Do not paste generated paragraphs into your work without review. AI can make writing sound generic, invent facts, or change your meaning. Keep your own examples and phrasing. If your school requires disclosure or citation of AI use, include it honestly.',
        ],
      },
      {
        heading: '4. Debug code by learning from the error',
        paragraphs: [
          'For programming tasks, share the smallest relevant code sample and the exact error message. Ask what the message means, what assumptions to test, and how to isolate the cause. Try each debugging step yourself before requesting a complete replacement.',
          'Read any suggested code line by line. Test it, check edge cases, and compare it with official documentation. You remain responsible for knowing what the program does and for protecting any private data, API keys, or school credentials.',
        ],
      },
      {
        heading: '5. Verify every important claim',
        paragraphs: [
          'AI can produce confident statements that are incomplete, outdated, or wrong. Verify definitions, statistics, quotations, dates, and technical instructions using textbooks, official documentation, and credible academic sources. Follow links yourself rather than assuming a citation exists or says what the tool claims.',
          'For high-impact topics—health, finance, law, safety, or academic policy—seek qualified guidance. AI is useful for forming questions, not for replacing expert judgment.',
        ],
      },
      {
        heading: '6. Make responsible use visible',
        paragraphs: [
          'Before submitting, ask: Did I make the important decisions? Can I explain every part? Did I verify the evidence? Did I follow the instructor’s rules? If the answer is no, revise. Keeping a short record of prompts and changes can also show how the tool supported your process.',
        ],
      },
    ],
    conclusion: [
      'AI is most valuable when it increases curiosity and gives you more ways to practice. Let it explain, question, and challenge you—but keep the thinking, checking, and final decisions your own. Use AI as a learning assistant, not as a replacement for learning.',
    ],
    references: [
      { label: 'OpenAI — College Students and ChatGPT Adoption in the US', href: 'https://openai.com/global-affairs/college-students-and-chatgpt/' },
      { label: 'OpenAI Help — Responding to AI-generated Student Work', href: 'https://help.openai.com/en/articles/8313351-how-can-educators-respond-to-students-presenting-ai-generated-content-as-their-own' },
      { label: 'OpenAI — Ensuring AI Use in Education Leads to Opportunity', href: 'https://openai.com/index/ai-education-opportunity/' },
    ],
  },
  {
    slug: 'computer-skills',
    number: '03',
    category: 'Digital Skills',
    title: '5 Computer Skills Every College Student Should Know',
    dek: 'A practical foundation for organizing work, protecting files, moving faster, spotting suspicious links, and solving common problems.',
    readTime: '7 min read',
    tone: 'teal',
    visualWord: 'READY',
    intro: [
      'College work depends on technology, but many frustrating computer problems come from a few basic habits: files saved in random places, no backup before a deadline, or a suspicious link opened too quickly. You do not need to be an IT expert to prevent these problems.',
      'The five skills below are simple enough to practice today. Together, they help you work faster, recover from mistakes, and ask for better technical help when something fails.',
    ],
    sections: [
      {
        heading: '1. Organize files so future you can find them',
        paragraphs: [
          'Create one main folder for school, then separate work by semester and subject. Keep assignments, references, and project assets in predictable places. A clear structure reduces duplicate files and makes backup easier.',
          'Use names that describe the subject, task, and version. “document1.docx” gives you no clue later; “PurposiveCommunication_BlogReflection_v2.docx” does. Add a date when it matters, and avoid calling multiple files “final.” Archive completed terms instead of mixing old work with current tasks.',
        ],
        code: ['School / 1st Semester / Purposive Communication', 'PurposiveCommunication_BlogReflection_v2.docx'],
      },
      {
        heading: '2. Keep more than one copy of important work',
        paragraphs: [
          'A file stored only on one laptop can disappear because of accidental deletion, device damage, theft, or drive failure. Keep the working copy on your device, a backup on another device or drive, and a cloud copy when appropriate. Saving and backing up are different actions: Save updates the current file; a backup creates another recoverable copy.',
          'Turn on automatic cloud synchronization for school folders if your institution allows it. Check occasionally that files are actually syncing. Before a major update, device repair, or presentation, make a fresh copy and confirm that it opens.',
        ],
      },
      {
        heading: '3. Learn shortcuts that remove repeated effort',
        paragraphs: [
          'Keyboard shortcuts save only seconds at a time, but those seconds add up during research, coding, and writing. Start with the actions you use every day. Practice one or two until they become automatic, then add more.',
        ],
        table: [
          { shortcut: 'Ctrl + C', purpose: 'Copy selected content' },
          { shortcut: 'Ctrl + V', purpose: 'Paste copied content' },
          { shortcut: 'Ctrl + Z', purpose: 'Undo the last action' },
          { shortcut: 'Ctrl + S', purpose: 'Save the current file' },
          { shortcut: 'Ctrl + F', purpose: 'Find text on a page or document' },
          { shortcut: 'Win + Shift + S', purpose: 'Capture part of the screen' },
        ],
      },
      {
        heading: '4. Inspect links before opening them',
        paragraphs: [
          'A link may display familiar words while opening a different address. On a computer, hover over the link and read the destination. On a phone, press and hold to preview it. Check the real domain carefully, especially the part immediately before “.com,” “.edu,” or another ending.',
          'Be suspicious of misspellings, extra words, shortened links from unknown senders, and messages that demand urgent action. If a notice claims to come from your school or bank, open the official app or type the known address yourself. Never share a password or verification code because a message asks for it.',
        ],
      },
      {
        heading: '5. Troubleshoot in a calm, repeatable order',
        paragraphs: [
          'When something breaks, first read the full error instead of closing it immediately. Note what you were doing and capture a screenshot without exposing private information. Check simple causes: internet connection, storage space, cables, permissions, and whether the correct account is signed in.',
          'Restart the application, then the device if needed. Search the exact error text together with the product name, preferring official support pages. Change one thing at a time so you know what helped. If the problem continues, tell technical support the device, application, steps, error message, and fixes already attempted.',
        ],
        code: ['Read the error → Check basics → Restart the app → Restart the device → Search official support → Ask for help'],
      },
    ],
    conclusion: [
      'Good computer habits create quiet advantages. Organized files reduce stress, backups protect deadlines, shortcuts save time, careful link checking improves safety, and a consistent troubleshooting process turns confusion into useful evidence. Master these basics and you will be better prepared for both classwork and future professional tasks.',
    ],
    references: [
      { label: 'Microsoft Support — Save, Back Up, and Recover a File', href: 'https://support.microsoft.com/en-us/office/collab-files/save-back-up-and-recover-a-file-in-microsoft-office' },
      { label: 'Microsoft Support — Windows Help and Learning', href: 'https://support.microsoft.com/en-us/windows/' },
      { label: 'CISA — Secure Our World', href: 'https://www.cisa.gov/secure-our-world' },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
