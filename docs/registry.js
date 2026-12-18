// The map of the docs site, organized like Apple's Human Interface Guidelines: Foundations, Patterns, then Components in seven groups (alphabetical).
// To add a component: add it to a group below (id, title, its README, and a sandbox in sandboxes.js).

// Foundations: everything system-wide, one alphabetical list (styles and principles together, like Apple's Foundations). Motion has its own pages.
export const FOUNDATIONS = [
  { id: 'molde', title: 'Molde', sub: 'Concept, logo, voice', md: '/docs/foundations/molde.md' },
  { id: 'story', title: 'Why Molde', sub: 'Story and process', md: '/docs/foundations/story.md' },
  { id: 'accessibility', title: 'Accessibility', sub: 'WCAG 2.2 AA', md: '/docs/foundations/accessibility.md' },
  { id: 'imagery', title: 'Imagery', sub: 'Photos, screens, video', md: '/docs/foundations/imagery.md' },
  { id: 'page-building', title: 'Building pages', sub: 'Story, shape, phones', md: '/docs/foundations/page-building.md' },
];

// Motion is its own section in the menu. Each "##" of its doc is either a page in the menu or a tab of Overview
export const MOTION = { id: 'motion', title: 'Motion', md: '/docs/styles/motion.md',
  pages: ['Overview', 'Press and respond', 'Arrive and leave', 'Loading and data', 'Expressive moves'],
  overviewTabs: ['Overview', 'Easing & springs', 'Patterns', 'Reduced motion'] };

export const STYLES = [
  { id: 'color', title: 'Color', md: '/docs/styles/color.md', explore: '/tokens/preview/themes.html' },
  { id: 'elevation', title: 'Elevation & surface', md: '/docs/styles/elevation.md', explore: '/tokens/preview/primitives.html' },
  { id: 'icons', title: 'Icons', md: '/docs/styles/icons.md', sandbox: 'icon', preview: '/components/web/icon/preview.html' },
  { id: 'shape', title: 'Roundness', md: '/docs/styles/shape.md' },
  { id: 'spacing', title: 'Spacing', md: '/docs/styles/spacing.md' },
  { id: 'typography', title: 'Typography', md: '/docs/styles/typography.md' },
];

const c = (id, title, preview) => ({ id, title, md: `/components/${id}/README.md`, sandbox: id, preview });
const P = '/components/web';

export const COMPONENT_GROUPS = [
  { title: 'Content', items: [c('avatar', 'Avatar', `${P}/atoms/preview.html`), c('chart', 'Bar chart'), c('heading', 'Heading', `${P}/typography/preview.html`), c('line-chart', 'Line chart'), c('stat', 'Stat'), c('summary-list', 'Summary list'), c('text', 'Text', `${P}/typography/preview.html`)] },
  { title: 'Layout and organization', items: [c('card', 'Card'), c('divider', 'Divider', `${P}/atoms/preview.html`), c('list-item', 'List item'), c('tabs', 'Tabs')] },
  { title: 'Menus and actions', items: [c('button', 'Button', `${P}/button/preview.html`), c('icon-button', 'Icon button', `${P}/icon-button/preview.html`), c('menu', 'Menu')] },
  { title: 'Navigation and search', items: [c('breadcrumb', 'Breadcrumb'), c('footer', 'Footer'), c('header', 'Header'), c('link', 'Link', `${P}/typography/preview.html`), c('pagination', 'Pagination'), c('search', 'Search'), c('tab-bar', 'Tab bar')] },
  { title: 'Presentation', items: [c('dialog', 'Dialog'), c('toast', 'Toast'), c('tooltip', 'Tooltip')] },
  { title: 'Selection and input', items: [c('checkbox', 'Checkbox', `${P}/forms/preview.html`), c('form-field', 'Form field', `${P}/forms/preview.html`), c('input', 'Input & Textarea', `${P}/forms/preview.html`), c('radio', 'Radio', `${P}/forms/preview.html`), c('segmented-control', 'Segmented control'), c('select', 'Select'), c('switch', 'Switch', `${P}/forms/preview.html`), c('tag', 'Tag', `${P}/atoms/preview.html`)] },
  { title: 'Status', items: [c('alert', 'Alert'), c('badge', 'Badge', `${P}/atoms/preview.html`), c('empty-state', 'Empty state'), c('progress', 'Progress'), c('skeleton', 'Skeleton', `${P}/atoms/preview.html`), c('spinner', 'Spinner', `${P}/atoms/preview.html`)] },
]

// Coming next, shown greyed out in the menu so the shape of the system is visible
export const PLANNED = {
  Content: ['Quote', 'Media'],
  'Navigation and search': ['Pager'],
};

// Every component page has the same five tabs. A README's "##" headings decide where each section goes:
//   Overview: "When to use" (the page also shows a live example above it)
//   Specs: everything else (Anatomy, Variants, Sizes, States, Tones, Options…)
//   Guidelines: Usage, Content, Rules, Do and don't
//   Accessibility: Accessibility, Visually hidden, Focus ring
// Build notes ("Files", "Definition of Done") live in components/STATUS.md, never on a page. If one slips in, it is hidden.
export const TAB_OF_HEADING = [
  [/^(when to use|related)/i, 'overview'],
  [/^(files|definition of done|status|use it in the app)/i, 'hidden'],
  [/^(usage|guidelines|content|rules|the wow|differences|do and)/i, 'guidelines'],
  [/^(accessibility|visually hidden|focus ring)/i, 'accessibility'],
];

// Reference scenarios (Phase 7): realistic pages built only from the system, to test the pieces together
export const SCENARIOS = [
  { id: 'send-money', title: 'Send money', sub: 'Form & checkout flow' },
  { id: 'dashboard', title: 'Dashboard', sub: 'Numbers that change' },
  { id: 'list-detail', title: 'Activity: list → detail', sub: 'Browse, then open one' },
  { id: 'settings', title: 'Settings', sub: 'Many small controls' },
  { id: 'onboarding', title: 'Onboarding', sub: 'First impressions and motion' },
  { id: 'landing', title: 'Landing page', sub: 'Storytelling and hero moments' },
].map((s) => ({ ...s, page: `/docs/scenarios/${s.id}.html`, md: `/docs/scenarios/${s.id}.md` }));
