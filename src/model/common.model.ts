export interface IResPagging<T> {
  data: T[];
  total: number;
  page: number;
  size: number;
  total_pages: number;
}

export interface IPaggingSearch {
  filter?: any
  order?: "asc" | "desc" | null;
  page: number;
  size: number;
  sortBy?: string;
}
