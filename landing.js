// The five lists are the app's own (www/model.js, templates); tests/landing.test.mjs keeps them the same.
// Nothing a visitor ticks is stored or sent.
const lists = {
 picnic: ['돗자리', '물티슈', '휴지', '마실 물', '간식 또는 도시락', '쓰레기봉투', '보조배터리', '자외선 차단제', '밴드', '날씨 확인', '머리끈'],
 movie: ['영화 예매 확인', '상영 시간 확인', '휴대전화', '가벼운 겉옷', '머리끈'],
 drive: ['운전면허증', '주유·충전 확인', '목적지 확인', '마실 물', '충전 케이블', '머리끈'],
 day: ['교통편 예약 확인', '신분증', '보조배터리', '편한 신발', '밴드', '마실 물', '날씨 확인', '머리끈'],
 stay: ['숙소 예약 확인', '신분증', '세면도구', '갈아입을 옷', '충전기', '복용 중인 약', '밴드', '머리끈']
};
const items = document.querySelector('#items'), count = document.querySelector('#count'), bar = document.querySelector('#bar');
const buttons = [...document.querySelectorAll('.types button')];
const ticked = Object.fromEntries(Object.keys(lists).map(type => [type, new Set()]));
let type = 'picnic';

function progress() {
 const all = lists[type].length, done = ticked[type].size;
 count.textContent = done === all ? '“이런 것까지 챙겼어?”' : `${all}개 중 ${done}개 챙겼어요`;
 bar.style.width = `${done / all * 100}%`;
}
function show(next) {
 type = next;
 for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.type === type));
 items.replaceChildren(...lists[type].map(title => {
  const li = document.createElement('li'), label = document.createElement('label'), box = document.createElement('input'), text = document.createElement('span');
  box.type = 'checkbox'; box.checked = ticked[type].has(title); text.textContent = title;
  box.addEventListener('change', () => { ticked[type][box.checked ? 'add' : 'delete'](title); progress(); });
  label.append(box, text); li.append(label); return li;
 }));
 progress();
}
for (const button of buttons) button.addEventListener('click', () => show(button.dataset.type));
show(type);

// 챙겼어? 센스: the first three things of each list and how many more there are, as the app previews them.
const sense = {
 '기념일 데이트': ['예약 확인', '선물', '편지', 2],
 '비 오는 날': ['우산', '실내 데이트 장소 확인', '여분 양말', 4],
 '캠핑': ['캠핑장 예약 확인', '텐트·타프 확인', '침낭 또는 담요', 7],
 '카페 투어': ['가고 싶은 카페 목록', '영업시간·휴무일 확인', '보조배터리', 4],
 '전시·공연': ['티켓 예매 확인', '입장 시간 확인', '할인용 신분증·학생증', 3],
 '바다·물놀이': ['수영복', '비치타월', '자외선 차단제', 7],
 '놀이공원': ['입장권·자유이용권 확인', '편한 신발', '밴드', 4],
 '발렌타인': ['함께 만들 요리 장보기', '초콜릿 또는 디저트', '볼 영화·드라마 고르기', 6],
 '화이트데이': ['사탕 또는 선물', '편지', '꽃 예약', 6],
 '크리스마스': ['식당 예약 확인', '케이크 예약·픽업 시간', '선물', 7],
 '연말 카운트다운': ['카운트다운 볼 장소 정하기', '식당·숙소 예약 확인', '막차·택시 시간 확인', 7]
};
const peek = document.querySelector('#peek'), picks = [...document.querySelectorAll('.picks button')];
for (const pick of picks) pick.addEventListener('click', () => {
 for (const other of picks) other.setAttribute('aria-pressed', String(other === pick));
 const list = sense[pick.dataset.list], more = list.at(-1);
 const part = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });
 peek.replaceChildren(part('b', pick.dataset.list), ...list.slice(0, 3).map(title => part('span', title)), part('em', `외 ${more}가지`));
});
