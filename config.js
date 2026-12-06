// ============================================================
//  CẤU HÌNH THIỆP CƯỚI — chỉ cần sửa file này
//  Ảnh nằm trong thư mục images/. Muốn đổi ảnh ở vị trí nào thì
//  sửa tên file tương ứng bên dưới (hoặc chép đè file cùng tên).
//  Thiếu ảnh nào thì trang tự hiện khung màu thay thế.
// ============================================================
window.WEDDING = {
  // bio: lời giới thiệu ngắn (để "" nếu không cần)
  groom: { name: "Văn Cường", fullName: "Trần Văn Cường", year: 1999, photo: "images/anh-3.jpg", bio: "" },
  bride: { name: "Trần Hồng", fullName: "Trần Thị Hồng", year: 1999, photo: "images/anh-2.jpg", bio: "" },

  // Ngày giờ chính để đếm ngược (định dạng ISO, giờ Việt Nam)
  weddingDate: "2026-12-27T11:00:00+07:00",

  // 3 ảnh dải trên cùng (đè số ngày / tháng / năm)
  heroPhotos: ["images/anh-5.jpg", "images/anh-7.jpg", "images/anh-6.jpg"],

  // Sự kiện đầu tiên được hiện ở thẻ đỏ trên cùng. Thêm/bớt sự kiện tuỳ ý.
  events: [
    { title: "Tiệc nhà trai", place: "Nhà Hàng Thanh Thanh Huyền",
      address: "Số 447 Lý Thường Kiệt, Đa Hội, Phù Khê, Bắc Ninh",
      time: "2026-12-27T11:00:00+07:00", lunar: "Tức ngày 19 tháng 11 năm Bính Ngọ Âm lịch",
      map: "https://www.google.com/maps/search/?api=1&query=Nh%C3%A0+H%C3%A0ng+Thanh+Thanh+Huy%E1%BB%81n+447+L%C3%BD+Th%C6%B0%E1%BB%9Dng+Ki%E1%BB%87t+Ph%C3%B9+Kh%C3%AA+B%E1%BA%AFc+Ninh",
      photo: "images/anh-8.jpg" },
  ],

  // Link nhà trai: index.html?ben=trai (hoặc index.html) — dùng "events" ở trên.
  // Link nhà gái: index.html?ben=gai — dùng "brideEvents" dưới đây.
  // Mọi thứ khác dùng chung với thiệp nhà trai, chỉ thay phần sự kiện này.
  brideEvents: [
    { title: "Tiệc nhà gái", place: "Nhà Hàng Ngọc Anh",
      address: "Số 547 Lý Thường Kiệt, Đa Hội, Phù Khê, Bắc Ninh",
      time: "2026-12-27T11:00:00+07:00", lunar: "Tức ngày 19 tháng 11 năm Bính Ngọ Âm lịch",
      map: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Nhà hàng Ngọc Anh 547 Lý Thường Kiệt Đa Hội Phù Khê Bắc Ninh"),
      photo: "images/anh-8.jpg" },
  ],

  story: [
    { date: "2006", title: "Lần đầu gặp", photo: "images/anh-9.jpg",
      text: "Chúng mình biết nhau từ năm lớp 2, khi còn là những cô cậu học trò nhỏ bé, vô tư và hồn nhiên." },
    { date: "2017", title: "Ngỏ lời yêu", photo: "images/anh-1.jpg",
      text: "Sau bao năm thân quen, chúng mình đã can đảm nói lời yêu thương, chính thức viết nên một chương mới trong câu chuyện của hai đứa." },
    { date: "05/2026", title: "Cầu hôn", photo: "images/anh-4.jpg",
      text: "Sau hành trình dài từ những người bạn nhỏ năm lớp 2, chúng mình đã có một lời cầu hôn, một lời hứa sẽ cùng nhau đi hết chặng đường còn lại." },
    { date: "27/12/2026", title: "Ngày trọng đại", photo: "images/anh-7.jpg",
      text: "Hóa ra, tình yêu đẹp nhất đôi khi không phải là gặp được một người mới, mà là nhận ra người đã ở bên mình từ những ngày thơ bé chính là người mình muốn nắm tay đi đến hết cuộc đời." },
  ],

  album: ["images/bia.jpg", "images/anh-1.jpg", "images/anh-2.jpg", "images/anh-3.jpg", "images/anh-4.jpg",
          "images/anh-5.jpg", "images/anh-6.jpg", "images/anh-7.jpg"],

  gifts: [
    { who: "Chú rể", bank: "MB Bank", account: "160124071999", holder: "TRAN VAN CUONG", qr: "images/qr-chu-re.svg" },
    { who: "Cô dâu", bank: "BIDV", account: "2790444025", holder: "TRAN THI HONG", qr: "images/qr-co-dau.svg" },
  ],

  closingPhoto: "images/bia.jpg",
  thanks: "Cảm ơn bạn đã dành tình cảm cho chúng mình! Sự hiện diện của bạn chính là món quà ý nghĩa nhất, và chúng mình vô cùng trân quý khi được cùng bạn chia sẻ niềm hạnh phúc trong ngày trọng đại này.",

  // Link Google Form để khách xác nhận tham dự (để "" nếu không dùng)
  rsvpLink: "https://forms.gle/8y4ijGUyDMBec1dZ8",
  music: "music/I Do.mp3", // để "" nếu không dùng nhạc
};
