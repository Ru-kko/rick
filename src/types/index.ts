interface Page<T> {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  }
  results: T[];
}

interface IdEntity {
  id: number;
}

export type { Page, IdEntity };
export * from "./location";
export * from "./character";