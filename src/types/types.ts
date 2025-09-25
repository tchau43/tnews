export interface UserRole {
  id: string;
  createdAt: string;
  updatedAt: string;
  name: string;
  description?: string;
}

export interface User {
  id: string;
  createdAt: string;
  updatedAt: string;
  discordId?: string;
  email: string;
  name: string;
  phone?: string;
  userRoles: UserRole[];
}

export type SortOrder = 'ASC' | 'DESC';

export interface LimitParam {
  limit?: number;
}

export interface CursorParams {
  afterCursor?: string;
  beforeCursor?: string;
}

export interface SearchParam {
  q?: string;
}

export type SortBy<TSortKey extends string> = {
  sortBy?: TSortKey;
  order?: SortOrder;
};

export type ListQueryParams<TSortKey extends string, TFilter extends object = Record<string, never>> =
  CursorParams &
  LimitParam &
  SearchParam &
  SortBy<TSortKey> &
  TFilter;

export interface CursorPageInfo {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startCursor?: string;
  endCursor?: string;
}

export interface CursorPaginatedResponse<TItem> {
  items: TItem[];
  pageInfo: CursorPageInfo;
}

// Pagination response from API
export interface PaginationInfo {
  limit: number;
  afterCursor?: string;
  beforeCursor?: string;
}


  