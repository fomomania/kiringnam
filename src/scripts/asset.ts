/** 배포 경로(base)를 고려한 public 파일 주소 */
export const asset = (file: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${file}`;
