// data.js
const docs = [
  { title: "Software Architecture.pdf", type: "Document", size: "4.2MB", date: "12/06/2026", status: "Ready", icon: "file-text" },
  { title: "Lecture 07 - React Hooks.pptx", type: "Document", size: "8.1MB", date: "11/06/2026", status: "Shared", icon: "presentation" },
  { title: "ERD AI Study Hub.png", type: "Image", size: "1.9MB", date: "10/06/2026", status: "Ready", icon: "image" },
  { title: "SWR302 Quiz Review.mp4", type: "Video", size: "780MB", date: "08/06/2026", status: "Large", icon: "video" },
  { title: "English Listening Unit 4.mp3", type: "Audio", size: "32MB", date: "06/06/2026", status: "Ready", icon: "music" },
  { title: "Project Proposal.docx", type: "Document", size: "620KB", date: "04/06/2026", status: "Trash", icon: "file-text" }
];

const histories = [
  ["Upload Document", "Software Architecture.pdf", "2 phút trước", "Success"],
  ["AI Summary", "Lecture 07 - React Hooks.pptx", "15 phút trước", "Saved"],
  ["Download Document", "SWR302 Quiz Review.mp4", "1 giờ trước", "Success"],
  ["Delete Document", "Project Proposal.docx", "Hôm qua", "Moved to trash"],
  ["Payment", "Study +30GB", "2 ngày trước", "Pending"]
];

const users = [
  ["ThangDND", "thangdnd@fpt.edu.vn", "Active", "6.4GB used"],
  ["student.demo", "student.demo@fpt.edu.vn", "Locked", "Spam upload"],
  ["group.leader", "leader@fpt.edu.vn", "Active", "3 groups"],
  ["ai.abuse", "ai.abuse@fpt.edu.vn", "Warning", "Prompt abuse"]
];

const flashcardsData = [
  { q: "Design Pattern là gì?", a: "Là các giải pháp chung, có thể tái sử dụng cho các vấn đề thường gặp trong thiết kế phần mềm." },
  { q: "JWT là gì?", a: "JSON Web Token - Chuỗi mã hoá dùng để truyền tải thông tin an toàn giữa các bên dưới dạng JSON object." },
  { q: "REST API hoạt động như thế nào?", a: "Dựa trên HTTP methods (GET, POST, PUT, DELETE) để thao tác với các resource thông qua URI." },
  { q: "React Hooks là gì?", a: "Là các hàm đặc biệt cho phép bạn 'móc' vào các tính năng của React như state và lifecycle trong functional components." }
];
