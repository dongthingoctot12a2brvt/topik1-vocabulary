export interface Word {
  ko: string;
  vi: string;
  category?: string;
}

export interface Sentence {
  ko: string;
  vi: string;
  tokens: string[]; // for the ordering game
}

export interface ReadingPassage {
  title: string;
  ko: string;
  vi: string;
}

export const VOCABULARY: Word[] = [
  // ... existing words
  // Quốc gia & Quốc tịch
  { ko: "나라", vi: "đất nước, quốc gia", category: "Quốc gia" },
  { ko: "국적", vi: "quốc tịch", category: "Quốc gia" },
  { ko: "독일", vi: "Đức", category: "Quốc gia" },
  { ko: "독일 사람", vi: "người Đức", category: "Quốc tịch" },
  { ko: "미국", vi: "Mỹ", category: "Quốc gia" },
  { ko: "미국 사람", vi: "người Mỹ", category: "Quốc tịch" },
  { ko: "영국", vi: "Anh", category: "Quốc gia" },
  { ko: "영국 사람", vi: "người Anh", category: "Quốc tịch" },
  { ko: "일본", vi: "Nhật Bản", category: "Quốc gia" },
  { ko: "일본 사람", vi: "người Nhật", category: "Quốc tịch" },
  { ko: "중국", vi: "Trung Quốc", category: "Quốc gia" },
  { ko: "중국 사람", vi: "người Trung Quốc", category: "Quốc tịch" },
  { ko: "프랑스", vi: "Pháp", category: "Quốc gia" },
  { ko: "프랑스 사람", vi: "người Pháp", category: "Quốc tịch" },
  { ko: "한국", vi: "Hàn Quốc", category: "Quốc gia" },
  { ko: "한국 사람", vi: "người Hàn Quốc", category: "Quốc tịch" },
  { ko: "호주", vi: "Úc", category: "Quốc gia" },
  { ko: "호주 사람", vi: "người Úc", category: "Quốc tịch" },

  // Nghề nghiệp
  { ko: "직업", vi: "nghề nghiệp", category: "Nghề nghiệp" },
  { ko: "가수", vi: "ca sĩ", category: "Nghề nghiệp" },
  { ko: "군인", vi: "quân nhân, bộ đội", category: "Nghề nghiệp" },
  { ko: "기자", vi: "phóng viên, nhà báo", category: "Nghề nghiệp" },
  { ko: "선생님", vi: "giáo viên, thầy/cô", category: "Nghề nghiệp" },
  { ko: "요리사", vi: "đầu bếp", category: "Nghề nghiệp" },
  { ko: "의사", vi: "bác sĩ", category: "Nghề nghiệp" },
  { ko: "학생", vi: "học sinh, sinh viên", category: "Nghề nghiệp" },
  { ko: "회사원", vi: "nhân viên công ty", category: "Nghề nghiệp" },
  { ko: "주부", vi: "nội trợ", category: "Nghề nghiệp" },

  // Chào hỏi & Đồ dùng
  { ko: "인사", vi: "chào hỏi", category: "Giao tiếp" },
  { ko: "인사말", vi: "lời chào hỏi", category: "Giao tiếp" },
  { ko: "가방", vi: "túi xách, cặp", category: "Đồ dùng" },
  { ko: "공책", vi: "vở", category: "Đồ dùng" },
  { ko: "볼펜", vi: "bút bi", category: "Đồ dùng" },
  { ko: "연필", vi: "bút chì", category: "Đồ dùng" },
  { ko: "의자", vi: "ghế", category: "Đồ dùng" },
  { ko: "지우개", vi: "cục tẩy", category: "Đồ dùng" },
  { ko: "책", vi: "sách", category: "Đồ dùng" },
  { ko: "책상", vi: "bàn học, bàn làm việc", category: "Đồ dùng" },
  { ko: "모자", vi: "mũ", category: "Đồ dùng" },
  { ko: "사전", vi: "từ điển", category: "Đồ dùng" },
  { ko: "시계", vi: "đồng hồ", category: "Đồ dùng" },
  { ko: "신문", vi: "báo", category: "Đồ dùng" },
  { ko: "안경", vi: "kính mắt", category: "Đồ dùng" },
  { ko: "우산", vi: "ô, dù", category: "Đồ dùng" },
  { ko: "카메라", vi: "máy ảnh", category: "Đồ dùng" },
  { ko: "휴대폰", vi: "điện thoại di động", category: "Đồ dùng" },

  // Hoạt động
  { ko: "공부하다", vi: "học", category: "Hoạt động" },
  { ko: "밥을 먹다", vi: "ăn cơm / ăn bữa", category: "Hoạt động" },
  { ko: "숙제를 하다", vi: "làm bài tập", category: "Hoạt động" },
  { ko: "영화를 보다", vi: "xem phim", category: "Hoạt động" },
  { ko: "옷을 사다", vi: "mua quần áo", category: "Hoạt động" },
  { ko: "운동하다", vi: "tập thể dục", category: "Hoạt động" },
  { ko: "일하다", vi: "làm việc", category: "Hoạt động" },
  { ko: "자다", vi: "ngủ", category: "Hoạt động" },
  { ko: "책을 읽다", vi: "đọc sách", category: "Hoạt động" },
  { ko: "친구를 만나다", vi: "gặp bạn", category: "Hoạt động" },
  { ko: "커피를 마시다", vi: "uống cà phê", category: "Hoạt động" },
  { ko: "태권도를 배우다", vi: "học Taekwondo", category: "Hoạt động" },

  // Địa điểm
  { ko: "공원", vi: "công viên", category: "Địa điểm" },
  { ko: "극장", vi: "rạp chiếu phim / rạp hát", category: "Địa điểm" },
  { ko: "도서관", vi: "thư viện", category: "Địa điểm" },
  { ko: "백화점", vi: "trung tâm bách hóa / trung tâm thương mại", category: "Địa điểm" },
  { ko: "시장", vi: "chợ", category: "Địa điểm" },
  { ko: "식당", vi: "nhà hàng / quán ăn", category: "Địa điểm" },
  { ko: "집", vi: "nhà", category: "Địa điểm" },
  { ko: "커피숍", vi: "quán cà phê", category: "Địa điểm" },
  { ko: "학교", vi: "trường học", category: "Địa điểm" },
  { ko: "회사", vi: "công ty", category: "Địa điểm" },
  { ko: "가게", vi: "cửa hàng", category: "Địa điểm" },
  { ko: "공항", vi: "sân bay", category: "Địa điểm" },
  { ko: "대사관", vi: "đại sứ quán", category: "Địa điểm" },
  { ko: "미용실", vi: "tiệm làm tóc", category: "Địa điểm" },
  { ko: "병원", vi: "bệnh viện", category: "Địa điểm" },
  { ko: "약국", vi: "hiệu thuốc", category: "Địa điểm" },
  { ko: "우체국", vi: "bưu điện", category: "Địa điểm" },
  { ko: "은행", vi: "ngân hàng", category: "Địa điểm" },

  // Vị trí
  { ko: "뒤", vi: "phía sau", category: "Vị trí" },
  { ko: "밑", vi: "phía dưới (bên dưới)", category: "Vị trí" },
  { ko: "아래", vi: "ở dưới", category: "Vị trí" },
  { ko: "안", vi: "bên trong", category: "Vị trí" },
  { ko: "앞", vi: "phía trước", category: "Vị trí" },
  { ko: "옆", vi: "bên cạnh", category: "Vị trí" },
  { ko: "위", vi: "phía trên", category: "Vị trí" },

  // Số đếm Hán Hàn
  { ko: "일", vi: "một", category: "Số đếm (Hán Hàn)" },
  { ko: "이", vi: "hai", category: "Số đếm (Hán Hàn)" },
  { ko: "삼", vi: "ba", category: "Số đếm (Hán Hàn)" },
  { ko: "사", vi: "bốn", category: "Số đếm (Hán Hàn)" },
  { ko: "오", vi: "năm", category: "Số đếm (Hán Hàn)" },
  { ko: "육", vi: "sáu", category: "Số đếm (Hán Hàn)" },
  { ko: "칠", vi: "bảy", category: "Số đếm (Hán Hàn)" },
  { ko: "팔", vi: "tám", category: "Số đếm (Hán Hàn)" },
  { ko: "구", vi: "chín", category: "Số đếm (Hán Hàn)" },
  { ko: "십", vi: "mười", category: "Số đếm (Hán Hàn)" },
  { ko: "백", vi: "trăm", category: "Số đếm (Hán Hàn)" },
  { ko: "천", vi: "ngàn", category: "Số đếm (Hán Hàn)" },
  { ko: "만", vi: "vạn", category: "Số đếm (Hán Hàn)" },

  // Thời gian
  { ko: "월요일", vi: "Thứ 2", category: "Ngày tháng" },
  { ko: "화요일", vi: "Thứ 3", category: "Ngày tháng" },
  { ko: "수요일", vi: "Thứ 4", category: "Ngày tháng" },
  { ko: "목요일", vi: "Thứ 5", category: "Ngày tháng" },
  { ko: "금요일", vi: "Thứ 6", category: "Ngày tháng" },
  { ko: "토요일", vi: "Thứ 7", category: "Ngày tháng" },
  { ko: "일요일", vi: "Chủ nhật", category: "Ngày tháng" },
  { ko: "주말", vi: "cuối tuần", category: "Thời gian" },

  // Ẩm thực
  { ko: "갈비탕", vi: "canh sườn bò", category: "Món ăn" },
  { ko: "김밥", vi: "cơm cuộn rong biển", category: "Món ăn" },
  { ko: "김치", vi: "kim chi", category: "Món ăn" },
  { ko: "김치찌개", vi: "canh kim chi", category: "Món ăn" },
  { ko: "냉면", vi: "mì lạnh", category: "Món ăn" },
  { ko: "라면", vi: "mì ăn liền", category: "Món ăn" },
  { ko: "불고기", vi: "thịt bò nướng", category: "Món ăn" },
  { ko: "비빔밥", vi: "cơm trộn", category: "Món ăn" },
  { ko: "샌드위치", vi: "bánh sandwich", category: "Món ăn" },
  { ko: "스파게티", vi: "mì spaghetti", category: "Món ăn" },
  { ko: "피자", vi: "pizza", category: "Món ăn" },
  { ko: "햄버거", vi: "hamburger", category: "Món ăn" },
  
  // Trái cây
  { ko: "과일", vi: "trái cây", category: "Trái cây" },
  { ko: "귤", vi: "quýt", category: "Trái cây" },
  { ko: "딸기", vi: "dâu tây", category: "Trái cây" },
  { ko: "사과", vi: "táo", category: "Trái cây" },
  { ko: "수박", vi: "dưa hấu", category: "Trái cây" },

  // Số đếm Thuần Hàn
  { ko: "하나", vi: "một", category: "Số đếm (Thuần Hàn)" },
  { ko: "둘", vi: "hai", category: "Số đếm (Thuần Hàn)" },
  { ko: "셋", vi: "ba", category: "Số đếm (Thuần Hàn)" },
  { ko: "넷", vi: "bốn", category: "Số đếm (Thuần Hàn)" },
  { ko: "다섯", vi: "năm", category: "Số đếm (Thuần Hàn)" },
  { ko: "여섯", vi: "sáu", category: "Số đếm (Thuần Hàn)" },
  { ko: "일곱", vi: "bảy", category: "Số đếm (Thuần Hàn)" },
  { ko: "여덟", vi: "tám", category: "Số đếm (Thuần Hàn)" },
  { ko: "아홉", vi: "chín", category: "Số đếm (Thuần Hàn)" },
  { ko: "열", vi: "mười", category: "Số đếm (Thuần Hàn)" },
  { ko: "얼마", vi: "bao nhiêu", category: "Câu hỏi" },

  // Thời tiết & Mùa
  { ko: "눈이 오다", vi: "có tuyết rơi", category: "Thời tiết" },
  { ko: "덥다", vi: "nóng", category: "Thời tiết" },
  { ko: "따뜻하다", vi: "ấm", category: "Thời tiết" },
  { ko: "맑다", vi: "trong, quang đãng", category: "Thời tiết" },
  { ko: "비가 오다", vi: "trời mưa", category: "Thời tiết" },
  { ko: "시원하다", vi: "mát mẻ", category: "Thời tiết" },
  { ko: "춥다", vi: "lạnh", category: "Thời tiết" },
  { ko: "흐리다", vi: "u ám, nhiều mây", category: "Thời tiết" },
  { ko: "계절", vi: "mùa", category: "Mùa" },
  { ko: "봄", vi: "mùa xuân", category: "Mùa" },
  { ko: "여름", vi: "mùa hè", category: "Mùa" },
  { ko: "가을", vi: "mùa thu", category: "Mùa" },
  { ko: "겨울", vi: "mùa đông", category: "Mùa" },

  // Tính từ
  { ko: "가볍다", vi: "nhẹ", category: "Tính từ" },
  { ko: "무겁다", vi: "nặng", category: "Tính từ" },
  { ko: "쉽다", vi: "dễ", category: "Tính từ" },
  { ko: "어렵다", vi: "khó", category: "Tính từ" },
  { ko: "맵다", vi: "cay", category: "Tính từ" },

  // Giải trí
  { ko: "게임을 하다", vi: "chơi game", category: "Giải trí" },
  { ko: "골프를 치다", vi: "chơi golf", category: "Giải trí" },
  { ko: "기타를 치다", vi: "chơi guitar", category: "Giải trí" },
  { ko: "농구를 하다", vi: "chơi bóng rổ", category: "Giải trí" },
  { ko: "당구를 치다", vi: "chơi bida", category: "Giải trí" },
  { ko: "스케이트를 타다", vi: "trượt băng", category: "Giải trí" },
  { ko: "스키를 타다", vi: "trượt tuyết", category: "Giải trí" },
  { ko: "자전거를 타다", vi: "đi xe đạp", category: "Giải trí" },
  { ko: "축구를 하다", vi: "chơi bóng đá", category: "Giải trí" },
  { ko: "테니스를 치다", vi: "chơi tennis", category: "Giải trí" },
  { ko: "피아노를 치다", vi: "chơi piano", category: "Giải trí" },
  { ko: "낮잠을 자다", vi: "ngủ trưa", category: "Giải trí" },
  { ko: "노래방에 가다", vi: "đi karaoke", category: "Giải trí" },
  { ko: "등산(을) 하다", vi: "leo núi", category: "Giải trí" },
  { ko: "산책(을) 하다", vi: "đi dạo", category: "Giải trí" },
  { ko: "여행(을) 하다", vi: "du lịch", category: "Giải trí" },
  { ko: "찜질방에 가다", vi: "đi sauna (jjimjilbang)", category: "Giải trí" },
];

export const SENTENCES: Sentence[] = [
  {
    ko: "저는 학생입니다.",
    vi: "Tôi là học sinh.",
    tokens: ["저", "는", "학생", "입니다"]
  },
  {
    ko: "사과가 맛있습니다.",
    vi: "Quả táo ngon.",
    tokens: ["사과", "가", "맛있", "습니다"]
  },
  {
    ko: "학교에 갑니다.",
    vi: "Tôi đi đến trường.",
    tokens: ["학교", "에", "갑니다"]
  },
  {
    ko: "밥을 먹습니다.",
    vi: "Tôi ăn cơm.",
    tokens: ["밥", "을", "먹습니다"]
  },
  {
    ko: "한국 친구를 만납니다.",
    vi: "Tôi gặp người bạn Hàn Quốc.",
    tokens: ["한국", "친구", "를", "만납니다"]
  }
];

export const READINGS: ReadingPassage[] = [
  {
    title: "Giới thiệu bản thân",
    ko: "안녕하세요? 저는 김민수입니다. 한국 사람입니다. 학생입니다. 반갑습니다.",
    vi: "Xin chào? Tôi là Kim Min-su. Tôi là người Hàn Quốc. Tôi là học sinh. Rất vui được gặp bạn."
  },
  {
    title: "Gia đình tôi",
    ko: "우리 가족은 네 명입니다. 아버지, 어머니, 동생, 그리고 저입니다. 우리 가족은 베트남에 살고 있습니다.",
    vi: "Gia đình tôi có 4 người. Bố, mẹ, em trai và tôi. Gia đình tôi đang sống ở Việt Nam."
  },
  {
    title: "Ngày nghỉ của tôi",
    ko: "오늘은 일요일입니다. 저는 집에서 쉽니다. 오후에 공원에 갑니다. 공원에서 운동을 합니다.",
    vi: "Hôm nay là chủ nhật. Tôi nghỉ ngơi ở nhà. Buổi chiều tôi đi công viên. Tôi tập thể dục ở công viên."
  },
  {
    title: "Sở thích của tôi",
    ko: "저는 음악을 좋아합니다. Đặc biệt tôi thường nghe K-pop. 시간이 있으면 노래를 부릅니다.",
    vi: "Tôi thích âm nhạc. Đặc biệt tôi thường nghe K-pop. Khi có thời gian tôi hát."
  },
  {
    title: "Thời tiết hôm nay",
    ko: "오늘은 날씨가 좋습니다. 하늘이 맑고 바람이 시원합니다. 산책하기 좋습니다.",
    vi: "Hôm nay thời tiết đẹp. Trời trong và gió mát. Thích hợp để đi dạo."
  },
  {
    title: "Đi học",
    ko: "저는 매일 학교에 갑니다. 아침에 일찍 일어납니다. 학교에서 공부를 합니다.",
    vi: "Tôi đi học mỗi ngày. Buổi sáng tôi dậy sớm. Tôi học ở trường."
  },
  {
    title: "Ăn uống",
    ko: "저는 김치를 좋아합니다. 한국 음식을 자주 먹습니다. 오늘은 비빔밥을 먹습니다.",
    vi: "Tôi thích kimchi. Tôi thường ăn món Hàn. Hôm nay tôi ăn bibimbap."
  },
  {
    title: "Bạn bè",
    ko: "저는 친구가 많습니다. 친구와 같이 공부합니다. 주말에 같이 영화를 봅니다.",
    vi: "Tôi có nhiều bạn. Tôi học cùng bạn. Cuối tuần cùng nhau xem phim."
  },
  {
    title: "Mua sắm",
    ko: "저는 시장에 갑니다. 과일과 채소를 삽니다. 가격이 쌉니다.",
    vi: "Tôi đi chợ. Tôi mua trái cây và rau. Giá rẻ."
  },
  {
    title: "Buổi sáng",
    ko: "아침에 일어납니다. 세수를 하고 밥을 먹습니다. 그리고 학교에 갑니다.",
    vi: "Buổi sáng tôi thức dậy. Tôi rửa mặt và ăn cơm. Sau đó đi học."
  },
  {
    title: "Buổi tối",
    ko: "저녁에 집에 옵니다. 저녁을 먹고 공부를 합니다. 그리고 잠을 잡니다.",
    vi: "Buổi tối tôi về nhà. Ăn tối rồi học bài. Sau đó đi ngủ."
  },
  {
    title: "Đi du lịch",
    ko: "저는 부산에 가고 싶습니다. 바다를 보고 싶습니다. 친구와 같이 갑니다.",
    vi: "Tôi muốn đi Busan. Tôi muốn ngắm biển. Tôi đi cùng bạn."
  },
  {
    title: "Thể thao",
    ko: "저는 운동을 좋아합니다. 축구를 자주 합니다. 건강에 좋습니다.",
    vi: "Tôi thích thể thao. Tôi thường chơi bóng đá. Tốt cho sức khỏe."
  },
  {
    title: "Ở nhà",
    ko: "저는 집에 있습니다. 텔레비전을 봅니다. 음악도 듣습니다.",
    vi: "Tôi ở nhà. Tôi xem TV. Tôi cũng nghe nhạc."
  },
  {
    title: "Đi siêu thị",
    ko: "저는 슈퍼에 갑니다. 우유와 빵을 삽니다. 사람이 많습니다.",
    vi: "Tôi đi siêu thị. Tôi mua sữa và bánh mì. Có nhiều người."
  },
  {
    title: "Trường học",
    ko: "우리 학교는 큽니다. 학생이 많습니다. 선생님이 친절합니다.",
    vi: "Trường của tôi lớn. Có nhiều học sinh. Giáo viên thân thiện."
  },
  {
    title: "Món ăn yêu thích",
    ko: "저는 불고기를 좋아합니다. 맛있습니다. 자주 먹습니다.",
    vi: "Tôi thích bulgogi. Ngon. Tôi ăn thường xuyên."
  },
  {
    title: "Thời gian rảnh",
    ko: "시간이 있으면 책을 읽습니다. 카페에 갑니다. 커피를 마십니다.",
    vi: "Khi có thời gian tôi đọc sách. Tôi đi quán cà phê. Tôi uống cà phê."
  },
  {
    title: "Gia đình cuối tuần",
    ko: "주말에 가족과 만납니다. 같이 밥을 먹습니다. 이야기를 합니다.",
    vi: "Cuối tuần tôi gặp gia đình. Cùng ăn cơm. Trò chuyện."
  },
  {
    title: "Buổi trưa",
    ko: "점심에 친구를 만납니다. 식당에 갑니다. 같이 밥을 먹습니다.",
    vi: "Buổi trưa tôi gặp bạn. Đi nhà hàng. Cùng ăn cơm."
  },
  {
    title: "Thời tiết lạnh",
    ko: "오늘은 춥습니다. 바람이 붑니다. 옷을 많이 입습니다.",
    vi: "Hôm nay lạnh. Có gió. Tôi mặc nhiều quần áo."
  },
  {
    title: "Thời tiết nóng",
    ko: "오늘은 덥습니다. 물을 많이 마십니다. 에어컨을 켭니다.",
    vi: "Hôm nay nóng. Tôi uống nhiều nước. Tôi bật điều hòa."
  },
  {
    title: "Đi làm thêm",
    ko: "저는 아르바이트를 합니다. 카페에서 일합니다. 돈을 벌어요.",
    vi: "Tôi làm thêm. Làm việc ở quán cà phê. Tôi kiếm tiền."
  },
  {
    title: "Bạn mới",
    ko: "새 친구를 만났습니다. 같이 공부합니다. 아주 좋습니다.",
    vi: "Tôi gặp bạn mới. Cùng học. Rất tốt."
  },
  {
    title: "Đi xe",
    ko: "저는 버스를 탑니다. 학교에 갑니다. 시간이 오래 걸립니다.",
    vi: "Tôi đi xe buýt. Đi đến trường. Mất nhiều thời gian."
  },
  {
    title: "Mua quần áo",
    ko: "옷을 삽니다. 가격이 비쌉니다. 하지만 예쁩니다.",
    vi: "Tôi mua quần áo. Giá đắt. Nhưng đẹp."
  },
  {
    title: "Sinh nhật",
    ko: "오늘은 제 생일입니다. 친구가 선물을 줍니다. 기분이 좋습니다.",
    vi: "Hôm nay là sinh nhật tôi. Bạn tặng quà. Tôi cảm thấy vui."
  },
  {
    title: "Học tiếng Hàn",
    ko: "한국어를 공부합니다. 단어를 외웁니다. 문법을 배웁니다.",
    vi: "Tôi học tiếng Hàn. Tôi học từ vựng. Tôi học ngữ pháp."
  }
];
