// Everything shown on the artboard: which project an image belongs to, the row it
// sits in, and where that ends up on the canvas. Captions come from the case pages,
// so an image is described the same way wherever it appears.
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { stories as everyStory, scope } from './stories.mjs';
import { chosen } from './chosen.mjs';
import { sizes } from './sizes.mjs';

const script = ['concepts.js', 'work.js'].map(f => readFileSync('src/data/' + f, 'utf8')).join('\n');
const { projects, studies } = runInNewContext(script + '\n;({projects,studies})', {}, { timeout: 1000 });

const captions = {
  'charcoal': '차콜 치약 · 제품 연출 컷',
  'charcoal-pack': '튜브와 단상자 정면 목업',
  'charcoal-texture': '숯 알갱이가 드러난 제형 원본',
  'fx-sample': '칫솔과 치약을 함께 놓은 제품 사진',
  'fd-seven': '히노아 · 자막 입력 전 장면 1',
  'fd-eight': '히노아 · 자막 입력 전 장면 2'
};
for (const p of studies) captions['concept-' + p.id] = p.name + ' · ' + p.industry;
for (const s of everyStory) for (const part of s.parts) for (const [key, text] of part.art) captions[key] ??= text;
for (const p of projects) for (const b of p.blocks) for (const [key, , text] of b.images) captions[key] ??= text;
for (const s of everyStory) {
  captions[s.cover] ??= s.alt;
  if (s.companion) captions[s.companion] ??= s.sideAlt;
}
export const clips = ['fd-hinoa','fd-touch','fd-deep','fd-idea','mabit-pull','mabit-ko','mabit-ja','mabit-wash','serum-drop','wash-full','wash-light'];

const story = slug => ({ href: slug + '.html', role: scope[slug] });
const dialog = id => ({ href: '#project/' + id, role: projects.find(p => p.id === id).role });
const row = text => text.trim().split(/\s+/);

const every = [
  { id: 'commerce', name: '커머스', width: 1600, columns: 2, order: 'charcoal wash goods labs beautyora photo', frames: [
    { id: 'charcoal', name: '차콜 치약 상세페이지', sub: '한국어 · 일본어', ...dialog('charcoal'), rows: [
      'charcoal charcoal-before charcoal-after charcoal-ja', 'charcoal-how charcoal-how-ja charcoal-still charcoal-pack',
      'ai-water ai-blue ai-light charcoal-texture'] },
    { id: 'wash', name: '바디워시', sub: '상세페이지 모션과 패키지', ...story('body-wash'), rows: [
      'wash-hero wash-lavender wash-ko wash-ja', 'wash-full wash-light', 'wash-dark wash-side wash-pack'] },
    { id: 'labs', name: 'MY, Labs', sub: '세럼 상세페이지', ...story('my-labs'), rows: [
      'serum-glass serum-drop serum-bottle serum-box', 'serum-may serum-june serum-ja serum-use serum-use-ja serum-label'] },
    { id: 'goods', name: '상품 이미지', sub: '촬영 · 배너 · 섬네일 · 카드뉴스', ...story('my-bathroom'), rows: [
      'set-pc set-mobile set-tubes', 'fx-sample set-camera bundle-plain bundle-ko bundle-ja',
      'card-front card-ko card-ja card-brush card-diagram card-end'] },
    { id: 'beautyora', name: '뷰티오라 홈페이지', sub: 'PC · 모바일', ...dialog('beautyora'), rows: [
      'beautyora beautyora-mobile', 'beautyora-shelf beautyora-store beautyora-channel'] },
    { id: 'photo', name: '제품 촬영', sub: '가죽 스트랩 상세페이지', ...dialog('photo'), rows: [
      'photo photo-desk', 'photo-story photo-scroll photo-outdoor'] }
  ]},
  { id: 'brand', name: '브랜드 · 콘텐츠', width: 1600, columns: 3, order: 'hakata beauty petite expo recruitment mabit editorial vmd', frames: [
    { id: 'beauty', name: 'BEAUTYORA', sub: '소개서 · 브랜드 영상 · 팝업', ...story('beautyora-brand'), rows: [
      'key-start key-type', 'key-diagram key-loop key-final', 'book-group book-offline book-partner book-pharmacy',
      'bc-corner bc-en bc-kr', 'bc-front', 'bc-strip'] },
    { id: 'mabit', name: '마빗', sub: '캐릭터 디자인', ...dialog('mabit'), rows: [
      'mabit-tube mabit-volume mabit-line', 'mabit-brush mabit-read mabit-rest mabit-clean mabit-teeth mabit-bath',
      'mabit-pull mabit-ko mabit-ja mabit-wash', 'mabit-hand mabit-paw mabit-stamp',
      { keys: 'mabit-home mabit-shop mabit-bag mabit-find mabit-me mabit-menu', height: 120 }] },
    { id: 'petite', name: 'Petite Box', sub: '모바일 캠페인과 매장 그래픽', ...story('petite-box'), rows: [
      'petite petite-light pb-counter pb-pair', 'pb-pink pb-reference pb-gift pb-price',
      'petite-event petite-pick petite-place pop-cleanser petite-objects'] },
    { id: 'editorial', name: '브랜드 소개서', sub: '기획과 편집', ...dialog('editorial'), rows: [
      'editorial-my editorial-design', 'editorial-series editorial-overview editorial-story', 'editorial editorial-store'] },
    { id: 'hakata', name: '하카타 팝업', sub: '일본어 인쇄물과 현장', ...story('hakata'), rows: [
      'pop-wide pop-near', 'pop-paste pop-rabbit pop-ritual pop-bath', 'pop-daily pop-products pop-plan', 'pop-card-paste pop-card-serum'] },
    { id: 'expo', name: '뷰티&헬스케어쇼', sub: '박람회 현장과 인쇄물 3종', ...dialog('expo'), rows: ['expo-booth expo-table', 'expo-rabbit expo-foam expo-text'] },
    { id: 'recruitment', name: '채용 페이지', sub: '직무별 상세페이지', ...story('recruitment'), rows: [
      'hire-brand hire-pink hire-large', 'hire-sales hire-small tasks-brand tasks-pink tasks-sales'] },
    { id: 'vmd', name: '매대 디자인', sub: 'VMD 시안', ...dialog('vmd'), rows: [
      'vmd-arch vmd-line vmd-sign', 'vmd-paste vmd-brush vmd-graphic'] }
  ]},
  { id: 'tools', name: 'AI 도구', width: 2300, columns: 1, frames: [
    { id: 'fx', name: 'FX ATELIER', sub: '이미지 효과 편집기', ...story('fx-atelier'), rows: ['fx-screen fx-brush', 'fx-wash fx-brush-ui fx-wash-ui'] },
    { id: 'desk', name: 'Frame Desk', sub: '인터뷰 쇼츠 자동 편집', ...story('frame-desk'), rows: ['fd-hinoa fd-touch fd-deep fd-idea fd-seven fd-eight'] }
  ]},
  { id: 'concept', name: '개인 시안', width: 2300, columns: 1, frames: [
    { id: 'study', name: 'Concept studies', sub: '개인 콘셉트 작업', href: '', role: '콘셉트 · 화면 디자인', rows: ['concept-stride concept-moru', 'concept-sono concept-yeon'] }
  ]}
];

for (const id of chosen) if (!every.some(z => z.frames.some(f => f.id === id))) throw new Error('No such work: ' + id);
export const zones = every.map(z => ({ ...z, frames: z.frames.filter(f => chosen.includes(f.id)) })).filter(z => z.frames.length);

// "order" says who takes the next free column; the list view keeps the order written above.
// Rows are justified: every image in a row shares one height and the row fills the frame.
const GAP = 20, LABEL = 160, FRAME = 130, TITLE = 330, ZONE = 460, STACK = 420;
const aspect = key => sizes[key][0] / sizes[key][1];
function lay(frame, width) {
  let y = LABEL;
  frame.items = [];
  for (const entry of frame.rows) {
    const keys = row(entry.keys || entry);
    const height = entry.height || (width - GAP * (keys.length - 1)) / keys.reduce((n, k) => n + aspect(k), 0);
    let x = 0;
    for (const key of keys) {
      if (!sizes[key] || !captions[key]) throw new Error('Board image without size or caption: ' + key);
      frame.items.push({ key, caption: captions[key], x, y, w: height * aspect(key), h: height, clip: clips.includes(key) });
      x += height * aspect(key) + GAP;
    }
    y += height + GAP;
  }
  frame.w = width;
  frame.h = y - GAP;
}
let left = 0, tall = 0;
const place = (zone, x, y) => {
  const columns = Array(zone.columns).fill(y + TITLE);
  zone.x = x; zone.y = y;
  const next = zone.order ? row(zone.order).map(id => zone.frames.find(f => f.id === id)).filter(Boolean) : zone.frames;
  if (new Set(next).size !== zone.frames.length || next.includes(undefined)) throw new Error('Check the frame order: ' + zone.id);
  for (const frame of next) {
    lay(frame, zone.width);
    const c = columns.indexOf(Math.min(...columns));
    frame.x = x + c * (zone.width + FRAME);
    frame.y = columns[c];
    columns[c] += frame.h + FRAME;
  }
  zone.w = zone.columns * (zone.width + FRAME) - FRAME;
  zone.h = Math.max(...columns) - FRAME - y;
  tall = Math.max(tall, y + zone.h);
  return zone;
};
// Zones stand side by side; the concepts go under the tools when both are up.
for (const [i, zone] of zones.entries()) {
  const above = zone.id === 'concept' && zones[i - 1]?.id === 'tools' && zones[i - 1];
  if (above) place(zone, above.x, above.h + STACK); else { place(zone, left, 0); left += zone.w + ZONE; }
}
export const canvas = { w: Math.max(left - ZONE, 1), h: Math.max(tall, 1) };

export const frames = zones.flatMap(z => z.frames.map(f => Object.assign(f, { zone: z.id })));
export const count = id => frames.find(f => f.id === id).items.length;
export const total = frames.reduce((n, f) => n + f.items.length, 0);
export const frameFor = slug => frames.find(f => f.href === slug + '.html').id;
const seen = new Set(frames.flatMap(f => f.items.map(i => i.key)));
if (seen.size !== total) throw new Error('An image is on the board twice');
// Case pages of the works on show.
export const stories = everyStory.filter(s => frames.some(f => f.href === s.slug + '.html'));
