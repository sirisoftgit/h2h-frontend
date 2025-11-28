export interface IResPagging<T> {
  data: T[];
  total: number;
  page: number;
  size: number;
  total_pages: number;
}

export interface IPaggingSearch {
  order?: string;
  page: number;
  size: number;
  sortBy?: string;
}
