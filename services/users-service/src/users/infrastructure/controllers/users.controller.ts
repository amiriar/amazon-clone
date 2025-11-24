import { Controller, Get, Param, Put, Body } from '@nestjs/common';
import { UsersService } from '../../application/services/users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  async findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    return this.usersService.findById(id);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() updates: any) {
    return this.usersService.update(id, updates);
  }
}

