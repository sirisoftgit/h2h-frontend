export interface IResPagging<T> {
  data: T[];
  total: number;
  page: number;
  size: number;
  total_pages: number;
}
