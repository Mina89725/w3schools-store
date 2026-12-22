import { HttpErrorResponse } from '@angular/common/http';

export const API_BASE_URL = '/api';

export interface CreateResult {
  insertId: number;
}

export interface ChangeResult {
  affectedRows: number;
}

export function refusalReason(error: unknown): string | undefined {
  if (!(error instanceof HttpErrorResponse) || error.status !== 400) {
    return undefined;
  }
  return error.error.error;
}

export function understandableReason(reason: string): string {
  const text = reason.toLowerCase();
  if (text.includes('foreign key')) {
    return 'The supplier or the category does not exist.';
  }
  if (text.includes('too long')) {
    return 'One of the texts is too long.';
  }
  if (text.includes('incorrect') || text.includes('out of range') || text.includes('truncated')) {
    return 'One of the numbers is not valid.';
  }
  return 'The database refused these values.';
}