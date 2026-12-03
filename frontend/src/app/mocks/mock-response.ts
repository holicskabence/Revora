import { Observable, delay, of } from 'rxjs';

const MOCK_LATENCY_MS = 400;

export function mockResponse<T>(data: T): Observable<T> {
  return of(data).pipe(delay(MOCK_LATENCY_MS));
}
