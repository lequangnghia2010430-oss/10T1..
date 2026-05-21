const members = Array.isArray(window.MATH_K25_MEMBERS) ? window.MATH_K25_MEMBERS : [];

function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function createProfileUrl(memberId) {
  const url = new URL("profile.html", window.location.href);
  url.searchParams.set("id", memberId);
  return url.toString();
}

const searchableMembers = members.map((member) => ({
  ...member,
  normalizedName: normalizeText(member.name),
  normalizedNickname: normalizeText(member.nickname),
  normalizedSlug: normalizeText(member.slug).replace(/\s+/g, "-"),
  searchableText: normalizeText([member.name, member.nickname, member.sbd, member.classNo].join(" "))
}));

function findMembers(query) {
  const rawQuery = String(query || "").trim();
  const normalizedQuery = normalizeText(rawQuery);

  if (!normalizedQuery) {
    return [];
  }

  return searchableMembers
    .map((member) => {
      let score = 0;

      if (rawQuery === member.sbd) {
        score += 500;
      } else if (member.sbd.startsWith(rawQuery)) {
        score += 250;
      }

      if (rawQuery === String(member.classNo)) {
        score += 420;
      } else if (String(member.classNo).startsWith(rawQuery)) {
        score += 220;
      }

      if (normalizedQuery === member.normalizedName) {
        score += 450;
      } else if (member.normalizedName.startsWith(normalizedQuery)) {
        score += 240;
      } else if (member.normalizedName.includes(normalizedQuery)) {
        score += 170;
      }

      if (normalizedQuery === member.normalizedNickname) {
        score += 360;
      } else if (member.normalizedNickname.startsWith(normalizedQuery)) {
        score += 180;
      }

      if (normalizedQuery === member.normalizedSlug) {
        score += 320;
      }

      return { member, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((left, right) => {
      if (right.score !== left.score) {
        return right.score - left.score;
      }

      return left.member.classNo - right.member.classNo;
    })
    .map((entry) => entry.member);
}

function findExactMatches(query) {
  const rawQuery = String(query || "").trim();
  const normalizedQuery = normalizeText(rawQuery);

  if (!normalizedQuery) {
    return [];
  }

  return searchableMembers.filter((member) => (
    rawQuery === member.sbd ||
    rawQuery === String(member.classNo) ||
    normalizedQuery === member.normalizedName ||
    normalizedQuery === member.normalizedNickname ||
    normalizedQuery === member.normalizedSlug
  ));
}

window.MATH_K25_UTILS = {
  normalizeText,
  findMembers,
  findExactMatches
};

function renderSignatureTrack() {
  const signatureTrack = document.getElementById("signatureTrack");

  if (!signatureTrack) {
    return;
  }

  const tickerMembers = [...members, ...members];
  signatureTrack.innerHTML = tickerMembers.map((member) => `
    <div class="signature-pill">
      <span class="signature-script">${escapeHtml(member.signature)}</span>
      <span class="signature-name">${escapeHtml(member.name)}</span>
    </div>
  `).join("");
}

function renderSearchResults(results, query, statusElement, resultsElement) {
  const cleanQuery = String(query || "").trim();

  if (!results.length) {
    resultsElement.hidden = true;
    resultsElement.innerHTML = "";
    statusElement.textContent = cleanQuery
      ? `Không tìm thấy kết quả khớp với "${cleanQuery}".`
      : "Ví dụ: 400424 hoặc Hồ Hải Đăng";
    return;
  }

  resultsElement.hidden = false;
  resultsElement.innerHTML = results.slice(0, 6).map((member) => `
    <button class="search-result-item" type="button" data-member-id="${escapeHtml(member.id)}">
      <span class="search-result-name">${escapeHtml(member.name)}</span>
      <span class="search-result-meta">SBD ${escapeHtml(member.sbd)} · STT ${escapeHtml(member.classNo)}</span>
    </button>
  `).join("");

  if (results.length === 1) {
    statusElement.textContent = `Nhấn Enter để mở mini profile của ${results[0].name}.`;
    return;
  }

  statusElement.textContent = `Tìm thấy ${results.length} kết quả gần đúng. Chọn đúng người bên dưới.`;
}

function setupSearchPanel() {
  const form = document.getElementById("profileSearchForm");
  const input = document.getElementById("profileSearchInput");
  const status = document.getElementById("searchStatus");
  const results = document.getElementById("searchResults");

  if (!form || !input || !status || !results) {
    return;
  }

  function navigateToMember(member) {
    window.location.href = createProfileUrl(member.id);
  }

  function handleLookup(query, shouldNavigateSingle) {
    const exactMatches = findExactMatches(query);

    if (exactMatches.length === 1) {
      navigateToMember(exactMatches[0]);
      return;
    }

    const matches = findMembers(query);

    if (shouldNavigateSingle && matches.length === 1) {
      navigateToMember(matches[0]);
      return;
    }

    renderSearchResults(matches, query, status, results);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    handleLookup(input.value, true);
  });

  input.addEventListener("input", () => {
    const query = input.value.trim();

    if (!query) {
      results.hidden = true;
      results.innerHTML = "";
      status.textContent = "VD: 400424 hoặc Hồ Hải Đăng";
      return;
    }

    handleLookup(query, false);
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      input.value = "";
      results.hidden = true;
      results.innerHTML = "";
      status.textContent = "VD: 400424 hoặc Hồ Hải Đăng";
    }
  });

  results.addEventListener("click", (event) => {
    const target = event.target.closest("[data-member-id]");

    if (!target) {
      return;
    }

    const member = members.find((entry) => entry.id === target.dataset.memberId);

    if (member) {
      navigateToMember(member);
    }
  });
}

function renderBackdropPage() {
  renderSignatureTrack();
  setupSearchPanel();
}

function renderProfilePage() {
  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id");
  const fallbackMember = members[0];
  const member = members.find((entry) => entry.id === requestedId || entry.slug === requestedId) || fallbackMember;

  if (!member) {
    return;
  }

  document.title = `${member.name} | T1K25`;

  const assignments = [
    ["profileName", member.name],
    ["profileNickname", member.nickname],
    ["profileId", member.id.toUpperCase()],
    ["profileClassNo", `STT ${member.classNo}`],
    ["profileSbd", `SBD ${member.sbd}`],
    ["profileRole", member.role],
    ["profileRemembered", member.remembered],
    ["profileMessage", member.message],
    ["profileSignature", member.signature],
    ["profileMonogram", member.monogram]
  ];

  assignments.forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) {
      element.textContent = value;
    }
  });

  const achievements = document.getElementById("profileAchievements");
  if (achievements) {
    achievements.innerHTML = member.achievements.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  }

  const badges = document.getElementById("profileBadges");
  if (badges) {
    badges.innerHTML = member.badges.map((item) => `<span class="badge-chip">${escapeHtml(item)}</span>`).join("");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;

  if (page === "backdrop") {
    renderBackdropPage();
  }

  if (page === "profile") {
    renderProfilePage();
  }
});
