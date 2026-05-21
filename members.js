const rawMembers = [
  {
    classNo: 158,
    sbd: "1",
    name: "Lê Nguyễn Hoàng An",
    nickname: "Hoàng An",
    achievements: [
      "Giải Ba môn Toán kì thi chọn HSGVH cấp tỉnh NH 2025-2026",
      "Đạt danh hiệu học sinh Giỏi"
    ]
  },
  {
    classNo: 159,
    sbd: "2",
    name: "Hạ Quốc Anh",
    nickname: "Quốc Anh",
    achievements: [
      "Giải Nhì môn Toán kì thi chọn HSGVH cấp tỉnh NH 2025-2026",
      "Đạt danh hiệu học sinh Xuất sắc"
    ]
  },
  {
    classNo: 160,
    sbd: "3",
    name: "Nguyễn Ngọc Minh Châu",
    nickname: "Minh Châu",
    achievements: [
      "Đạt danh hiệu học sinh Xuất sắc"
    ]
  },
  {
    classNo: 161,
    sbd: "4",
    name: "Nguyễn Hoàng Minh Duy",
    nickname: "Minh Duy",
    achievements: [
      "Đạt danh hiệu học sinh Giỏi"
    ]
  },
  {
    classNo: 162,
    sbd: "5",
    name: "Nguyễn Lê Thế Duy",
    nickname: "Thế Duy",
    achievements: [
      "Giải Ba môn Toán kì thi chọn HSGVH cấp tỉnh NH 2025-2026",
      "Đạt danh hiệu học sinh Xuất sắc"
    ]
  },
  {
    classNo: 163,
    sbd: "6",
    name: "Nguyễn Mai Ánh Dương",
    nickname: "Ánh Dương",
    achievements: [
      "Đạt danh hiệu học sinh Xuất sắc"
    ]
  },
  {
    classNo: 164,
    sbd: "7",
    name: "Nguyễn Thùy Dương",
    nickname: "Thùy Dương",
    achievements: [
      "Đạt danh hiệu học sinh Xuất sắc"
    ]
  },
  {
    classNo: 165,
    sbd: "8",
    name: "Hồ Hải Đăng",
    nickname: "Hải Đăng",
    achievements: [
      "Huy chương Vàng môn Toán 10 kì thi Olympic truyền thống 30/4 năm 2026",
      "Giải Khuyến khích môn Toán khối 10 kì thi chọn HSG các trường THPT chuyên khu vực Duyên hải và Đồng bằng Bắc bộ năm 2026",
      "Giải Nhì môn Toán kì thi chọn HSGVH cấp tỉnh NH 2025-2026",
      "Đạt danh hiệu học sinh Xuất sắc"
    ]
  },
  {
    classNo: 166,
    sbd: "9",
    name: "Thân Huỳnh Hải Đăng",
    nickname: "Hải Đăng",
    achievements: [
      "Đạt danh hiệu học sinh Giỏi"
    ]
  },
  {
    classNo: 167,
    sbd: "10",
    name: "Lê Toàn Huy",
    nickname: "Toàn Huy",
    achievements: [
      "Giải Ba môn Sinh học kì thi chọn HSGVH cấp tỉnh NH 2025-2026",
      "Đạt danh hiệu học sinh Xuất sắc"
    ]
  },
  {
    classNo: 168,
    sbd: "11",
    name: "Phạm Nguyễn Đình Khang",
    nickname: "Đình Khang",
    achievements: [
      "Đạt danh hiệu học sinh Xuất sắc"
    ]
  },
  {
    classNo: 169,
    sbd: "12",
    name: "Trương Vũ Thiên Kim",
    nickname: "Thiên Kim",
    achievements: [
      "Đạt danh hiệu học sinh Xuất sắc"
    ]
  },
  {
    classNo: 170,
    sbd: "13",
    name: "Phạm Hoàng Gia Linh",
    nickname: "Gia Linh",
    achievements: [
      "Đạt danh hiệu học sinh Xuất sắc"
    ]
  },
  {
    classNo: 171,
    sbd: "14",
    name: "Trần Minh Luân",
    nickname: "Minh Luân",
    achievements: [
      "Đạt danh hiệu học sinh Giỏi"
    ]
  },
  {
    classNo: 172,
    sbd: "15",
    name: "Trịnh Đức Minh",
    nickname: "Đức Minh",
    achievements: [
      "Giải Khuyến khích môn Toán kì thi chọn HSGVH cấp tỉnh NH 2025-2026",
      "Đạt danh hiệu học sinh Xuất sắc"
    ]
  },
  {
    classNo: 173,
    sbd: "16",
    name: "Trần Hoàn Mỹ",
    nickname: "Hoàn Mỹ",
    achievements: [
      "Đạt danh hiệu học sinh Xuất sắc"
    ]
  },
  {
    classNo: 174,
    sbd: "17",
    name: "Lê Quang Nghĩa",
    nickname: "Quang Nghĩa",
    achievements: [
      "Đạt danh hiệu học sinh Giỏi"
    ]
  },
  {
    classNo: 175,
    sbd: "18",
    name: "Trịnh Nguyễn Kim Ngọc",
    nickname: "Kim Ngọc",
    achievements: [
      "Đạt danh hiệu học sinh Giỏi"
    ]
  },
  {
    classNo: 176,
    sbd: "19",
    name: "Lê Sỉ Nguyên",
    nickname: "Sỉ Nguyên",
    achievements: [
      "Đạt danh hiệu học sinh Giỏi"
    ]
  },
  {
    classNo: 177,
    sbd: "20",
    name: "Nguyễn Trọng Nhân",
    nickname: "Trọng Nhân",
    achievements: [
      "Giải Ba môn Toán kì thi chọn HSGVH cấp tỉnh NH 2025-2026",
      "Đạt danh hiệu học sinh Xuất sắc"
    ]
  },
  {
    classNo: 178,
    sbd: "21",
    name: "Nguyễn Xuân Nhi",
    nickname: "Xuân Nhi",
    achievements: [
      "Đạt danh hiệu học sinh Giỏi"
    ]
  },
  {
    classNo: 179,
    sbd: "22",
    name: "Đinh Cẩm Nhung",
    nickname: "Cẩm Nhung",
    achievements: [
      "Đạt danh hiệu học sinh Xuất sắc"
    ]
  },
  {
    classNo: 180,
    sbd: "23",
    name: "Hồ Gia Phát",
    nickname: "Gia Phát",
    achievements: [
      "Huy chương Đồng môn Toán 10 kì thi Olympic truyền thống 30/4 năm 2026",
      "Giải Ba môn Toán kì thi chọn HSGVH cấp tỉnh NH 2025-2026",
      "Đạt danh hiệu học sinh Giỏi"
    ]
  },
  {
    classNo: 181,
    sbd: "24",
    name: "Đỗ Huỳnh Thiên Phúc",
    nickname: "Thiên Phúc",
    achievements: [
      "Đạt danh hiệu học sinh Xuất sắc"
    ]
  },
  {
    classNo: 182,
    sbd: "25",
    name: "Lê Quốc Quyền",
    nickname: "Quốc Quyền",
    achievements: [
      "Đạt danh hiệu học sinh Giỏi"
    ]
  },
  {
    classNo: 183,
    sbd: "26",
    name: "Mai Gia Thịnh",
    nickname: "Gia Thịnh",
    achievements: [
      "Huy chương Đồng môn Toán 10 kì thi Olympic truyền thống 30/4 năm 2026",
      "Giải Khuyến khích môn Toán khối 10 kì thi chọn HSG các trường THPT chuyên khu vực Duyên hải và Đồng bằng Bắc bộ năm 2026",
      "Giải Nhì môn Toán kì thi chọn HSGVH cấp tỉnh NH 2025-2026",
      "Đạt danh hiệu học sinh Xuất sắc"
    ]
  },
  {
    classNo: 184,
    sbd: "27",
    name: "Võ Lê Anh Thư",
    nickname: "Anh Thư",
    achievements: [
      "Đạt danh hiệu học sinh Giỏi"
    ]
  },
  {
    classNo: 185,
    sbd: "28",
    name: "Nguyễn Đan Thy",
    nickname: "Đan Thy",
    achievements: [
      "Đạt danh hiệu học sinh Xuất sắc"
    ]
  },
  {
    classNo: 186,
    sbd: "29",
    name: "Nguyễn Hữu Phước Tín",
    nickname: "Phước Tín",
    achievements: [
      "Đạt danh hiệu học sinh Giỏi"
    ]
  },
  {
    classNo: 187,
    sbd: "30",
    name: "Dương Quốc Toàn",
    nickname: "Quốc Toàn",
    achievements: [
      "Đạt danh hiệu học sinh Xuất sắc"
    ]
  },
  {
    classNo: 188,
    sbd: "31",
    name: "Nguyễn Minh Trí",
    nickname: "Minh Trí",
    achievements: [
      "Đạt danh hiệu học sinh Giỏi"
    ]
  },
  {
    classNo: 189,
    sbd: "32",
    name: "Phạm Minh Tuấn",
    nickname: "Minh Tuấn",
    achievements: [
      "Đạt danh hiệu học sinh Giỏi"
    ]
  },
  {
    classNo: 190,
    sbd: "33",
    name: "Đỗ Ngọc Như Ý",
    nickname: "Như Ý",
    achievements: [
      "Đạt danh hiệu học sinh Xuất sắc"
    ]
  }
];

function slugifyName(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function createMonogram(name) {
  return name
    .split(" ")
    .slice(-2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function buildBadges(achievements) {
  const text = achievements.join(" ").toLowerCase();
  const badges = [];

  if (text.includes("toán")) {
    badges.push("math core");
  }

  if (text.includes("olympic") || text.includes("huy chương")) {
    badges.push("medal mode");
  }

  if (text.includes("xuất sắc")) {
    badges.push("honor roll");
  }

  if (text.includes("giỏi") && !badges.includes("honor roll")) {
    badges.push("steady force");
  }

  if (text.includes("sinh học")) {
    badges.push("cross-discipline");
  }

  if (!badges.length) {
    badges.push("k25 member");
  }

  return badges.slice(0, 3);
}

window.MATH_K25_MEMBERS = rawMembers.map((member, index) => ({
  ...member,
  id: `member-${String(index + 1).padStart(2, "0")}`,
  slug: slugifyName(member.name),
  featured: index < 6,
  signature: member.nickname,
  monogram: createMonogram(member.nickname),
  badges: buildBadges(member.achievements),
  quote: "Mỗi người là một đường nét riêng trong blueprint của 10T1.",
  role: "Một mảnh ghép của 10T1, góp phần tạo nên nhịp học thuật và thanh xuân của K25.",
  remembered: `${member.nickname} là một phần của những ký ức rất riêng mà 10T1 sẽ còn nhắc lại nhiều lần sau này.`,
  message: `Cảm ơn ${member.nickname} vì đã là một phần của T1K25.`
}));
