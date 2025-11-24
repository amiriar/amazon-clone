import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  Req,
  All,
  HttpCode,
} from '@nestjs/common';
import { Request } from 'express';
import { ProxyService } from './proxy.service';

@Controller('api')
export class RestController {
  constructor(private readonly proxyService: ProxyService) {}

  @All('auth/:path(*)')
  async authProxy(@Param('path') path: string, @Req() req: Request) {
    return this.proxyService.proxyRequest('auth', `/auth/${path}`, req.method, req.body, req.headers);
  }

  @All('users/:path(*)')
  async usersProxy(@Param('path') path: string, @Req() req: Request) {
    return this.proxyService.proxyRequest('users', `/users/${path}`, req.method, req.body, req.headers);
  }

  @All('products/:path(*)')
  async productsProxy(@Param('path') path: string, @Req() req: Request) {
    return this.proxyService.proxyRequest('products', `/products/${path}`, req.method, req.body, req.headers);
  }

  @All('orders/:path(*)')
  async ordersProxy(@Param('path') path: string, @Req() req: Request) {
    return this.proxyService.proxyRequest('orders', `/orders/${path}`, req.method, req.body, req.headers);
  }

  @All('payments/:path(*)')
  async paymentsProxy(@Param('path') path: string, @Req() req: Request) {
    return this.proxyService.proxyRequest('payments', `/payments/${path}`, req.method, req.body, req.headers);
  }

  @All('search/:path(*)')
  async searchProxy(@Param('path') path: string, @Req() req: Request) {
    return this.proxyService.proxyRequest('search', `/search/${path}`, req.method, req.body, req.headers);
  }

  @All('inventory/:path(*)')
  async inventoryProxy(@Param('path') path: string, @Req() req: Request) {
    return this.proxyService.proxyRequest('inventory', `/inventory/${path}`, req.method, req.body, req.headers);
  }

  private async proxyRequest(service: string, path: string, method: string, req: Request) {
    return this.proxyService.proxyRequest(service, path, method, req.body, req.headers);
  }
}

