import { TestBed } from '@angular/core/testing';
import { HttpInterceptorFn } from '@angular/common/http';

import { AuthService } from './auth-service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService],
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); // verifica que no queden peticiones pendientes
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call login and return token', () => {
    const mockResponse = {
      token: 'eyJhbGciOiJIUzI1NiJ9...',
      authorities: ['ADMIN']
    };

    service.login({ username: 'test', password: '1234' }).subscribe((res) => {
      expect(res.token).toBe(mockResponse.token);
      expect(res.authorities).toContain('ADMIN');
    });

    const req = httpMock.expectOne('http://tu-backend.com/api/login'); // URL que uses
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse); // responde con el mock
  });
});
