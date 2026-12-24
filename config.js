/**
 * Cấu hình trung tâm - Nhung nói tiếng Trung (當代中文課程)
 * Cách 1: Để audio/media chung trên GitHub Pages -> MEDIA_BASE_URL = "./"
 * Sau này nếu chuyển audio sang Cloudflare R2, chỉ cần đổi duy nhất dòng MEDIA_BASE_URL.
 */
window.NHUNG_CONFIG = {
  APP_NAME: "Nhung nói tiếng Trung",
  SUBTITLE: "當代中文課程 · Tiếng Trung Phồn Thể",
  COURSES_MANIFEST: "./content/courses.json",
  MEDIA_BASE_URL: "./",
  DEFAULT_THEME: "ocean",
  // Mã PIN nhỏ để giáo viên bật Teacher Mode ngay trên iPad/MacBook (ghi chú, đáp án, gọi tên)
  TEACHER_PIN: "2026",
};

window.resolveMediaUrl = function (relativePath) {
  if (!relativePath) return "";
  if (/^(https?:|data:|blob:)/i.test(relativePath)) return relativePath;
  var base = (window.NHUNG_CONFIG.MEDIA_BASE_URL || "./").replace(/\/+$/, "");
  var clean = String(relativePath).replace(/^\.?\/+/, "");
  return base + "/" + clean;
};
