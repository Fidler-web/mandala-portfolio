// Answers repeat what the site already says. Update both together.
const WHATSAPP = 'https://wa.me/254794338404';
const EMAIL = 'mailto:fmacsabwa@gmail.com';

const faqs = [
  {
    q: 'What can you help me with?',
    a: 'Websites, data and AI work, Excel and Word documents, IT support and video editing.',
    link: ['See services', 'services.html']
  },
  {
    q: 'How much will it cost?',
    a: 'It depends on the type of work, how complex it is and the time needed. We agree on the cost before I start.',
    link: ['Ask for a quote on WhatsApp', WHATSAPP]
  },
  {
    q: 'How long will it take?',
    a: 'Send me the details and your deadline. I will tell you whether I can meet it and how long the work should take.',
    link: ['Send details on WhatsApp', WHATSAPP]
  },
  {
    q: 'What should I send you first?',
    a: 'What you need, your deadline, and any files or examples you already have.',
    link: ['Contact page', 'contact.html']
  },
  {
    q: 'Can I ask for changes?',
    a: 'Yes. You check the finished work and tell me the agreed changes it needs.',
    link: ['How I work', 'services.html']
  },
  {
    q: 'Will my files stay private?',
    a: 'Yes. I handle your files and information with care and keep them private.',
    link: ['Services page', 'services.html']
  },
  {
    q: 'Do you use AI in your work?',
    a: 'Yes, to write code faster. I then read, test and fix the code myself.',
    link: ['How I build with AI', 'ai-builder.html']
  },
  {
    q: 'How do I pay?',
    a: 'By M-Pesa to 0794 338 404. We agree on the cost before I start.',
    link: ['Confirm on WhatsApp', WHATSAPP]
  },
  {
    q: 'Can you work on-site?',
    a: 'Yes, in Juja, Ruiru and Thika. For Nairobi or elsewhere, send me your location first so we can agree on travel.',
    link: ['Send your location', WHATSAPP]
  },
  {
    q: 'Are you open to jobs or attachments?',
    a: 'I am a final-year BIT student at JKUAT and expect to graduate in December 2027. Email me the role and dates, and I will confirm whether I am available.',
    link: ['Email me', EMAIL]
  }
];

// Creates an element with a class and optional text.
function make(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  if (text) element.textContent = text;
  return element;
}

const toggle = make('button', 'chat-toggle');
const label = make('span', 'chat-label', 'Ask Jonasi for help');

// Jonasi: a box-shaped head (six faces), a body and one arm reaching to the button.
const robot = make('span', 'robot');
robot.setAttribute('aria-hidden', 'true');
const head = make('span', 'robot-head');
for (let i = 0; i < 6; i++) head.append(make('span', 'robot-face'));
robot.append(head, make('span', 'robot-body'), make('span', 'robot-arm'));
toggle.append(robot, label);
toggle.type = 'button';
toggle.setAttribute('aria-expanded', 'false');

const panel = make('div', 'chat-panel');
panel.hidden = true;

const reply = make('div', 'chat-reply');
reply.setAttribute('aria-live', 'polite'); // screen readers announce new answers
reply.append(make('p', '', "Hi, I'm Jonasi. Choose a question below."));

const list = make('div', 'chat-questions');

function showAnswer(faq) {
  const [label, url] = faq.link;
  const link = make('a', 'chat-link', label);
  link.href = url;
  reply.replaceChildren(make('p', '', faq.a), link);
  panel.scrollTop = 0; // the answer sits above the question list
}

for (const faq of faqs) {
  const button = make('button', 'chat-question', faq.q);
  button.type = 'button';
  button.addEventListener('click', () => showAnswer(faq));
  list.append(button);
}

panel.append(reply, list);
document.body.append(panel, toggle);

toggle.addEventListener('click', () => {
  panel.hidden = !panel.hidden;
  toggle.setAttribute('aria-expanded', String(!panel.hidden));
  label.textContent = panel.hidden ? 'Ask Jonasi for help' : 'Close chat';
});
