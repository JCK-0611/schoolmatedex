// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// [필수 입력] Firebase 콘솔에서 발급받은 웹 앱 설정값을 아래에 입력하세요.
export const firebaseConfig = {
  apiKey: "AIzaSyBVWxB0c4-5qYSX7hmL2TJs1MSxziAEXg0",
  authDomain: ""socialcharacter-school.firebaseapp.com"",
  projectId: "socialcharacter-school",
  storageBucket: "socialcharacter-school.firebasestorage.app",
  messagingSenderId: "195166780222",
  appId: "1:195166780222:web:c66dd9e3a39a03bd6c8a6f"
};

// [필수 입력] 교사용 관리자 계정으로 사용할 이메일 주소
export const TEACHER_EMAIL = "teacher@mate.com";

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export function getTodayString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function isDateInRange(targetStr, startStr, endStr) {
  if (!targetStr || !startStr || !endStr) return false;
  return targetStr >= startStr && targetStr <= endStr;
}

/**
 * 현재 로그인한 사용자의 권한, 방학 기간 차단 여부, 기간제 이용 제한 여부를 확인합니다.
 */
export async function checkAccessAndRenderNav(activePage) {
  return new Promise((resolve) => {
    onAuthStateChanged(auth, async (user) => {
      if (!user) {
        if (activePage !== "index") {
          window.location.href = "index.html";
        }
        resolve(null);
        return;
      }

      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);
      const profile = userSnap.exists()
        ? userSnap.data()
        : {
            uid: user.uid,
            email: user.email,
            name: user.email.split("@")[0],
            role: user.email === TEACHER_EMAIL ? "teacher" : "student",
            xp: 0,
            writingLevel: "standard",
            startDate: getTodayString()
          };

      const isTeacher = profile.role === "teacher" || user.email === TEACHER_EMAIL;

      // 학생일 경우 방학 기간 및 개인 기간제 차단 검사
      if (!isTeacher) {
        const today = getTodayString();

        // 1. 여름 방학 / 겨울 방학 날짜 확인
        const settingsSnap = await getDoc(doc(db, "settings", "classConfig"));
        if (settingsSnap.exists()) {
          const cfg = settingsSnap.data();
          const inSummer = isDateInRange(today, cfg.summerStart, cfg.summerEnd);
          const inWinter = isDateInRange(today, cfg.winterStart, cfg.winterEnd);
          if (inSummer || inWinter) {
            const periodName = inSummer ? "여름 방학" : "겨울 방학";
            const start = inSummer ? cfg.summerStart : cfg.winterStart;
            const end = inSummer ? cfg.summerEnd : cfg.winterEnd;
            alert(
              `현재는 ${periodName} 기간(${start} ~ ${end})입니다.\n개학식 이후에 다시 마음도감을 이어서 기록해 주세요!`
            );
            await signOut(auth);
            window.location.href = "index.html";
            resolve(null);
            return;
          }
        }

        // 2. 부정적 참여 학생 기간제 차단 확인
        if (profile.banStart && profile.banEnd) {
          if (isDateInRange(today, profile.banStart, profile.banEnd)) {
            alert(
              `현재 마음도감 이용이 일시 제한된 기간입니다.\n제한 기간: ${profile.banStart} ~ ${profile.banEnd}\n사유: ${profile.banReason || "선생님과 함께 참여 태도를 돌아보는 시간입니다."}`
            );
            await signOut(auth);
            window.location.href = "index.html";
            resolve(null);
            return;
          }
        }
      }

      renderHeaderNav(profile, isTeacher, activePage);
      resolve({ user, profile, isTeacher });
    });
  });
}

function renderHeaderNav(profile, isTeacher, activePage) {
  const navContainer = document.getElementById("app-header");
  if (!navContainer) return;

  const menuItems = isTeacher
    ? [
        { id: "admin", label: "교사 관리자", href: "admin.html" },
        { id: "village", label: "우리 반 마음마을", href: "village.html" }
      ]
    : [
        { id: "record", label: "마음기술 기록하기", href: "record.html" },
        { id: "my-growth", label: "나의 성장", href: "my-growth.html" },
        { id: "village", label: "우리 반 마음마을", href: "village.html" },
        { id: "reflection", label: "주간·종업식 성찰", href: "reflection.html" }
      ];

  navContainer.innerHTML = `
    <div class="header-inner">
      <div class="brand">
        <span class="brand-badge">MATE 프로젝트</span>
        <a href="${isTeacher ? "admin.html" : "record.html"}" class="brand-title">📖 나의 마음도감</a>
      </div>
      <nav class="main-nav">
        ${menuItems
          .map(
            (item) =>
              `<a href="${item.href}" class="nav-link ${activePage === item.id ? "active" : ""}">${item.label}</a>`
          )
          .join("")}
      </nav>
      <div class="user-bar">
        <span class="user-name">${profile.name} (${isTeacher ? "선생님" : "학생"})</span>
        <button id="logout-btn" class="btn btn-sm btn-outline">로그아웃</button>
      </div>
    </div>
  `;

  document.getElementById("logout-btn").addEventListener("click", async () => {
    await signOut(auth);
    window.location.href = "index.html";
  });
}
