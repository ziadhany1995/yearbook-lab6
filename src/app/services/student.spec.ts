import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  provideHttpClientTesting,
  HttpTestingController
} from '@angular/common/http/testing';
import {
  describe, it, expect, beforeEach, afterEach, vi
} from 'vitest';
import { firstValueFrom } from 'rxjs';
import { StudentService } from './student';

describe('StudentService', () => {
  let service: StudentService;
  let http: HttpTestingController;

  const students = [
    { id: 1, name: 'Maya Hassan', faculty: 'Computer Science' },
    { id: 2, name: 'Adam Schneider', faculty: 'Engineering' }
  ];

  beforeEach(() => {
    vi.useFakeTimers();

    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(StudentService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    vi.useRealTimers();
  });

  it('sends a GET request and returns students', async () => {
    const result = firstValueFrom(service.getStudents());

    const req = http.expectOne('mock-api/students.json');

    expect(req.request.method).toBe('GET');

    req.flush(students);

    await vi.advanceTimersByTimeAsync(300);

    expect(await result).toEqual(students);
  });

  it('waits before returning students', async () => {
    const callback = vi.fn();

    service.getStudents().subscribe(callback);

    http.expectOne('mock-api/students.json').flush(students);

    expect(callback).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(299);

    expect(callback).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(1);

    expect(callback).toHaveBeenCalledWith(students);
  });

  it('handles an HTTP error', () => {
    const error = vi.fn();

    service.getStudents().subscribe({ error });

    http.expectOne('mock-api/students.json').flush(
      'Server error',
      { status: 500, statusText: 'Server Error' }
    );

    expect(error).toHaveBeenCalled();
    expect(error.mock.calls[0][0].status).toBe(500);
  });
});
