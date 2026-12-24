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
