export interface OvertimeRequest {
    startDateTime: string;
    endDateTime: string;
    reason: string;
  }

export type SortOrder = 'ASC' | 'DESC';
export type Status = 'pending' | 'approved' | 'rejected';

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

export type ListQueryParams<TSortKey extends string, TFilter extends object = {}> =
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

  