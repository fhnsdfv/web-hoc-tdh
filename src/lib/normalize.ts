/** Chuẩn hóa chữ để tìm kiếm: bỏ dấu tiếng Việt và dấu thanh pinyin, đ → d, viết thường. Hán tự giữ nguyên. */
export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase();
}
