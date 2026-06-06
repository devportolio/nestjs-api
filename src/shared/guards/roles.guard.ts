import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from './../decorators/role.docarator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const roles = this.reflector.get<string[]>(ROLES_KEY, context.getHandler());

    if (!roles) {
      return false;
    }

    const { user } = context.switchToHttp().getRequest();

    if (!user) {
      return true;
    }

    const userRoles = user.roles.reduce(
      (acc, role) => [...acc, role.role_name],
      [],
    );

    return roles.some((role) => userRoles.includes(role));
  }
}
