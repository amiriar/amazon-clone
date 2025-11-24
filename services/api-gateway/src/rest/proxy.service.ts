import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class ProxyService {
  private readonly serviceUrls: Map<string, string> = new Map();

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.serviceUrls.set('auth', this.configService.get('AUTH_SERVICE_URL') || 'http://localhost:3003');
    this.serviceUrls.set('users', this.configService.get('USERS_SERVICE_URL') || 'http://localhost:3004');
    this.serviceUrls.set('products', this.configService.get('PRODUCT_SERVICE_URL') || 'http://localhost:3005');
    this.serviceUrls.set('orders', this.configService.get('ORDER_SERVICE_URL') || 'http://localhost:3006');
    this.serviceUrls.set('payments', this.configService.get('PAYMENT_SERVICE_URL') || 'http://localhost:3007');
    this.serviceUrls.set('search', this.configService.get('SEARCH_SERVICE_URL') || 'http://localhost:3008');
    this.serviceUrls.set('inventory', this.configService.get('INVENTORY_SERVICE_URL') || 'http://localhost:3009');
  }

  async proxyRequest(service: string, path: string, method: string, data?: any, headers?: any) {
    const baseUrl = this.serviceUrls.get(service);
    if (!baseUrl) {
      throw new HttpException(`Service ${service} not found`, HttpStatus.BAD_GATEWAY);
    }

    const url = `${baseUrl}${path}`;
    
    try {
      const response = await firstValueFrom(
        this.httpService.request({
          method: method as any,
          url,
          data,
          headers: {
            ...headers,
            'X-Internal-Request': 'true',
          },
          timeout: 30000,
        }),
      );
      return response.data;
    } catch (error: any) {
      if (error.response) {
        throw new HttpException(error.response.data, error.response.status);
      }
      throw new HttpException(
        `Service ${service} unavailable`,
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
  }
}

