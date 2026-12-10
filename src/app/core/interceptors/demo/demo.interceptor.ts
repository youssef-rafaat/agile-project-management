import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import { Observable, of } from 'rxjs';

/**
 * Serves the manager dashboard from local demo data when the visitor signed in
 * with the "demo manager" button.
 *
 * Why this exists: the app talks to a shared teaching API whose seeded manager
 * account has been deactivated upstream, which left the manager-only screens
 * unreachable. With demo mode on, this interceptor answers the few endpoints
 * those screens call and everything else keeps going to the real API.
 *
 * Demo mode is opt-in: it only runs when localStorage.demoMode === '1', which
 * the login screen sets. A normal login is completely unaffected.
 */

const USER = (id: number, name: string, active: boolean) => ({
  id,
  userName: name,
  imagePath: null,
  email: `${name.toLowerCase().replace(/\s+/g, '.')}@example.com`,
  password: '',
  country: 'Egypt',
  phoneNumber: `0100000000${id}`,
  verificationCode: '',
  isVerified: true,
  isActivated: active,
  creationDate: '2026-01-12T09:00:00.000Z',
  modificationDate: '2026-01-12T09:00:00.000Z',
});

const USERS = [
  USER(1, 'Youssef Rafaat', true),
  USER(2, 'Mona Adel', true),
  USER(3, 'Karim Fathy', true),
  USER(4, 'Sara Nabil', true),
  USER(5, 'Omar Hassan', true),
  USER(6, 'Nada Samir', false),
  USER(7, 'Tarek Amin', false),
];

const PROJECT = (id: number, title: string, description: string) => ({
  id,
  title,
  description,
  creationDate: '2026-02-02T10:00:00.000Z',
  modificationDate: '2026-03-11T16:20:00.000Z',
  task: [],
});

const PROJECTS = [
  PROJECT(1, 'Payments dashboard', 'Card and transfer reporting for the retail banking team.'),
  PROJECT(2, 'Branch onboarding', 'Application flow for opening a business account at a branch.'),
  PROJECT(3, 'Internal design system', 'Shared Angular components and tokens used across four products.'),
];

const TASK = (id: number, title: string, description: string, status: string, project: number, user: number) => ({
  id,
  title,
  description,
  status,
  employee: USERS[user],
  project: PROJECTS[project],
  createdAt: '2026-03-01T09:00:00.000Z',
  updatedAt: '2026-03-09T14:30:00.000Z',
});

const TASKS = [
  TASK(1, 'Transactions table filters', 'Date range, category and status filters on the transactions view.', 'ToDo', 0, 1),
  TASK(2, 'Monthly summary export', 'Export the monthly summary to Excel with the same columns as the screen.', 'ToDo', 0, 2),
  TASK(3, 'Branch application validation', 'Validate the national ID and phone fields before submit.', 'InProgress', 1, 3),
  TASK(4, 'Document upload step', 'Upload and preview the required documents in the onboarding flow.', 'InProgress', 1, 4),
  TASK(5, 'Button and input tokens', 'Align the button and input tokens with the new brand guide.', 'Done', 2, 5),
  TASK(6, 'Accessibility pass', 'Keyboard navigation and focus states for the shared components.', 'Done', 2, 1),
];

const paged = <T,>(data: T[]) => ({
  data,
  pageNumber: 1,
  pageSize: data.length || 10,
  totalNumberOfRecords: data.length,
  totalNumberOfPages: 1,
});

const ok = (body: unknown) => of(new HttpResponse({ status: 200, body }));

@Injectable()
export class DemoInterceptor implements HttpInterceptor {
  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    let demo = false;
    try {
      demo = localStorage.getItem('demoMode') === '1';
    } catch {
      demo = false;
    }
    if (!demo) return next.handle(request);

    const url = request.url.toLowerCase().replace(/\/+$/, '');

    if (url.endsWith('users/count')) {
      return ok({
        activatedEmployeeCount: USERS.filter((u) => u.isActivated).length,
        deactivatedEmployeeCount: USERS.filter((u) => !u.isActivated).length,
      });
    }
    if (url.endsWith('task/count')) {
      return ok({
        toDo: TASKS.filter((t) => t.status === 'ToDo').length,
        inProgress: TASKS.filter((t) => t.status === 'InProgress').length,
        done: TASKS.filter((t) => t.status === 'Done').length,
      });
    }
    if (url.endsWith('task/manager') || url === 'task') {
      return ok(paged(TASKS));
    }
    if (url.endsWith('project/manager') || url.endsWith('project/employee')) {
      return ok(paged(PROJECTS));
    }
    if (url.endsWith('users') || url.endsWith('users/')) {
      return ok(paged(USERS));
    }
    if (url.endsWith('users/currentuser')) {
      return ok({ ...USERS[0], userName: 'Demo Manager', email: 'demo@local' });
    }

    return next.handle(request);
  }
}
