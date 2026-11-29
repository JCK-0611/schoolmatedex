// data.js

export const CHARACTERS = [
  // 나 영역
  { id: "naegayong", circle: "나", stage: "인식", name: "내가용", skill: "나의 빛과 그림자 발견하기", color: "#F59E0B", bg: "#FEF3C7" },
  { id: "izzeumi", circle: "나", stage: "관리", name: "이쯔미", skill: "감정과 충동 조절하기", color: "#D97706", bg: "#FDE68A" },
  { id: "kiumi", circle: "나", stage: "성장", name: "키움이", skill: "나의 강점을 발견하고 성장하기", color: "#B45309", bg: "#FCD34D" },
  // 너 영역
  { id: "geureolsuri", circle: "너", stage: "인식", name: "그럴수리", skill: "너의 마음과 관점 이해하기", color: "#10B981", bg: "#D1FAE5" },
  { id: "yongkkikki", circle: "너", stage: "관리", name: "용끼끼", skill: "근거를 들어 소통하고 갈등 해결하기", color: "#059669", bg: "#A7F3D0" },
  { id: "jjinbbeumi", circle: "너", stage: "성장", name: "찐쁨이", skill: "너의 기쁨을 진심으로 함께하기", color: "#047857", bg: "#6EE7B7" },
  // 우리 영역
  { id: "hangyeoli", circle: "우리", stage: "인식", name: "한결이", skill: "공정함과 불공정함 발견하기", color: "#3B82F6", bg: "#DBEAFE" },
  { id: "nabuteo", circle: "우리", stage: "관리", name: "나부터", skill: "소외와 방관을 외면하지 않고 행동하기", color: "#2563EB", bg: "#BFDBFE" },
  { id: "ieumi", circle: "우리", stage: "성장", name: "이음이", skill: "서로의 힘으로 공동체 가꾸기", color: "#1D4ED8", bg: "#93C5FD" },
  // 세계 영역
  { id: "gamsayeon", circle: "세계", stage: "인식", name: "감사연", skill: "세상과 나의 연결과 도움 발견하기", color: "#8B5CF6", bg: "#EDE9FE" },
  { id: "hearimi", circle: "세계", stage: "관리", name: "헤아리미", skill: "세상의 아픔과 필요 헤아리기", color: "#7C3AED", bg: "#DDD6FE" },
  { id: "sseuimi", circle: "세계", stage: "성장", name: "쓰임이", skill: "나의 힘으로 세상의 행복 가꾸기", color: "#6D28D9", bg: "#C4B5FD" }
];

export function getCharacterById(id) {
  return CHARACTERS.find((c) => c.id === id) || CHARACTERS[0];
}

export function renderCharacterBadge(charId, size = "md") {
  const c = getCharacterById(charId);
  return `
    <div class="char-placeholder char-${size}" style="background:${c.bg}; border-color:${c.color}; color:${c.color};">
      <span class="char-circle-tag">${c.circle}·${c.stage}</span>
      <strong class="char-name-text">${c.name}</strong>
    </div>
  `;
}

const ITEM_BLUEPRINTS = [
  { category: "자연", baseNames: ["새싹", "민들레", "해바라기", "튤립", "벚꽃나무", "단풍나무", "소나무", "버드나무", "사과나무", "함께 피어나는 나무", "작은 연못", "맑은 시냇물", "이끼 바위", "조약돌 언덕", "대나무 숲길", "라벤더 화단", "수국 정원", "갈대밭", "무궁화", "은행나무", "클로버 밭", "옹달샘", "산딸기 덤불", "구름 언덕", "햇살 잔디"], palette: ["#22C55E", "#16A34A", "#86EFAC", "#F472B6", "#38BDF8"] },
  { category: "건물·시설", baseNames: ["마음 쉼터", "작은 오두막", "나무 도서관", "마을회관", "지혜의 등대", "기억의 정자", "별빛 전망대", "풍차 방앗간", "온실 정원", "우정의 학교", "책방 오두막", "음악당", "미술 공방", "시계탑", "돌다리 오두막", "햇살 정자", "나눔 가게", "이야기 극장", "마음 박물관", "별 관측소", "구름 다리집", "물레방아", "나무 위 아지트", "평화의 종탑", "꿈꾸는 작업실"], palette: ["#F59E0B", "#D97706", "#EF4444", "#6366F1", "#14B8A6"] },
  { category: "관계·공동체", baseNames: ["우정의 나무다리", "나란히 벤치", "마음 우체통", "원형 만남 광장", "함께 가꾸는 텃밭", "공정 저울 조형물", "도움의 등불", "소통의 확성기탑", "칭찬 게시판", "모두의 놀이터", "손잡기 분수대", "화해의 아치문", "배려의 횡단보도", "공동체 캠프파이어", "나눔 우물", "응원 깃발", "함께 걷는 산책로", "약속의 나무", "미소 거울", "연결의 징검다리"], palette: ["#10B981", "#3B82F6", "#F97316", "#EC4899", "#06B6D4"] },
  { category: "세계·생태", baseNames: ["연결의 숲", "생명 생태공원", "동물 보호소", "지구본 광장", "풍력 발전기", "태양광 정원", "맑은 강줄기", "철새 쉼터", "산호초 수족관", "별빛 폭포", "무지개 다리", "세계 평화 정원", "생명의 씨앗탑", "푸른 바다 항구", "나비 생태관", "숲속 옹달샘", "하늘 정원", "공존의 숲길", "지구 지킴이 탑", "행복의 등대"], palette: ["#8B5CF6", "#0EA5E9", "#10B981", "#6366F1", "#14B8A6"] },
  { category: "장식·특수", baseNames: ["돌길 타일", "나무 울타리", "따뜻한 가로등", "하얀 뭉게구름", "꽃밭 테두리", "마음 이정표", "무지개 아치", "반딧불이 불빛", "작은 분수", "바람개비", "새집 우체통", "별빛 가로등", "돌탑", "꽃수레", "화분 장식", "나비 무리", "하늘 열기구", "무지개 폭포", "거대한 생명나무", "별빛 도서관", "황금 해바라기", "수정 연못", "소원 분수", "마음 나침반", "빛나는 오벨리스크", "무지개 정원", "은하수 다리", "태양의 해시계", "평화의 비둘기탑", "우리 반 기념비"], palette: ["#EC4899", "#F59E0B", "#8B5CF6", "#3B82F6", "#10B981"] }
];

export const ITEMS_LIBRARY = (() => {
  const list = [];
  let idx = 1;
  for (const group of ITEM_BLUEPRINTS) {
    group.baseNames.forEach((name, i) => {
      const color = group.palette[i % group.palette.length];
      const tier =
        group.category === "장식·특수" && i >= 17
          ? "3단계 · 희귀 아이템"
          : group.category === "건물·시설" || group.category === "관계·공동체"
          ? "2단계 · 특별 아이템"
          : "1단계 · 기본 아이템";
      list.push({
        id: `item_${String(idx).padStart(3, "0")}`,
        index: idx,
        name,
        category: group.category,
        tier,
        color
      });
      idx++;
    });
  }
  return list;
})();

export function getItemById(itemId) {
  return ITEMS_LIBRARY.find((it) => it.id === itemId) || ITEMS_LIBRARY[0];
}

export function getItemSVG(itemId, size = 64) {
  const item = getItemById(itemId);
  const c = item.color;
  const idx = item.index;

  if (item.category === "자연") {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="32" cy="54" rx="18" ry="5" fill="#D1FAE5"/>
        <rect x="29" y="34" width="6" height="20" rx="2" fill="#92400E"/>
        <circle cx="32" cy="26" r="${13 + (idx % 4)}" fill="${c}"/>
        <circle cx="23" cy="30" r="8" fill="${c}" opacity="0.85"/>
        <circle cx="41" cy="30" r="8" fill="${c}" opacity="0.85"/>
        <circle cx="${26 + (idx % 10)}" cy="22" r="2.5" fill="#FEF08A"/>
      </svg>`;
  }
  if (item.category === "건물·시설") {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="32" cy="56" rx="22" ry="4" fill="#E5E7EB"/>
        <rect x="16" y="28" width="32" height="26" rx="3" fill="#FFFBEB" stroke="${c}" stroke-width="2.5"/>
        <polygon points="12,29 32,12 52,29" fill="${c}"/>
        <rect x="28" y="39" width="8" height="15" rx="1" fill="${c}"/>
        <rect x="20" y="33" width="6" height="6" rx="1" fill="#BAE6FD"/>
        <rect x="38" y="33" width="6" height="6" rx="1" fill="#BAE6FD"/>
      </svg>`;
  }
  if (item.category === "관계·공동체") {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 46 Q32 24 54 46" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>
        <path d="M14 48 Q32 30 50 48" fill="none" stroke="#FDE68A" stroke-width="2.5" stroke-dasharray="4 3"/>
        <circle cx="20" cy="24" r="5" fill="${c}"/>
        <circle cx="44" cy="24" r="5" fill="${c}"/>
        <path d="M25 24 L39 24" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`;
  }
  if (item.category === "세계·생태") {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="20" fill="#BAE6FD" stroke="${c}" stroke-width="2.5"/>
        <path d="M22 22 Q28 18 34 24 T44 28 Q40 38 30 40 T20 32 Z" fill="#34D399"/>
        <circle cx="44" cy="16" r="4" fill="#FBBF24"/>
      </svg>`;
  }
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <polygon points="32,10 38,24 53,26 42,36 45,51 32,43 19,51 22,36 11,26 26,24" fill="${c}" opacity="0.9"/>
      <circle cx="32" cy="32" r="6" fill="#FEF9C3"/>
    </svg>`;
}

export function analyzeReflection5Steps({ situation, emotion, action, beforeState, afterState, learning, writingLevel }) {
  const missingSteps = [];
  const questions = [];

  const isShort = (txt) => !txt || txt.trim().length < 8;

  if (isShort(situation)) {
    missingSteps.push("1단계(상황)");
    questions.push(
      writingLevel === "scaffold"
        ? "언제, 어디서, 누구와 있었던 일인지 한 문장으로 덧붙여 볼까요?"
        : "그 일이 일어났을 때 주변 상황이나 상대방의 말·행동은 어떠했나요?"
    );
  }

  if (isShort(emotion)) {
    missingSteps.push("2단계(마음)");
    questions.push(
      writingLevel === "scaffold"
        ? "그때 내 마음속에 어떤 감정이나 걱정이 들었나요? (예: 속상함, 부러움, 망설임)"
        : "겉으로 드러낸 행동 외에 마음속으로 가장 크게 떠오른 생각이나 바람은 무엇이었나요?"
    );
  }

  if (isShort(action)) {
    missingSteps.push("3단계(실천)");
    questions.push(
      writingLevel === "scaffold"
        ? "마음기술을 떠올리며 내가 실제로 한 말이나 행동을 적어 볼까요?"
        : "그 마음기술을 실천하기 위해 내가 선택하거나 시도한 구체적인 행동은 무엇이었나요?"
    );
  }

  if (isShort(beforeState) || isShort(afterState)) {
    missingSteps.push("4단계(변화)");
    questions.push(
      "마음기술을 사용하기 전과 후를 비교했을 때, 내 마음이나 상대방과의 관계에서 조금이라도 달라진 점(또는 아직 어려운 점)이 있나요?"
    );
  }

  if (isShort(learning)) {
    missingSteps.push("5단계(배움)");
    questions.push(
      writingLevel === "deep"
        ? "이번 경험을 통해 나 자신이나 우리 관계에 대해 새롭게 발견한 의미는 무엇이며, 다음에는 어떻게 적용해 보고 싶나요?"
        : "다음에 비슷한 상황이 다시 온다면 어떤 마음기술을 어떻게 써 보고 싶나요?"
    );
  }

  if (questions.length === 0) {
    return {
      completeCount: 5,
      feedbackTitle: "5단계 성찰 원칙(상황·마음·실천·변화·배움)을 모두 차분히 돌아보았어요!",
      questions: [
        writingLevel === "deep"
          ? "오늘 발견한 이 마음기술이 우리 반 친구들이나 더 넓은 세계에는 어떤 긍정적인 연결을 만들 수 있을까요?"
          : "오늘 스스로 마음을 돌아보고 기록한 나 자신에게 칭찬 한마디를 건네 보세요."
      ]
    };
  }

  return {
    completeCount: 5 - missingSteps.length,
    feedbackTitle: `${missingSteps.join(", ")} 부분을 조금 더 들여다보면 마음의 변화를 더 선명하게 발견할 수 있어요.`,
    questions
  };
}
