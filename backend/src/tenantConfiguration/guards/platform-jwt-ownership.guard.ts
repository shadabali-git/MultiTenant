import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class PlatformJwtOwnershipGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers['authorization'];

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Missing or invalid authorization token');
    }

    const token = authHeader.split(' ')[1];
    let payload: any;

    try {
      payload = this.jwtService.verify(token, {
        secret: process.env.JWT_SECRET || 'saas-super-secret-jwt-key-2026',
      });
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }

    const userId = payload.sub;
    const workspaceId = request.params.workspaceId || request.params.id;

    if (!workspaceId) {
      throw new NotFoundException('Workspace UUID not provided in route');
    }

    // Verify workspace existence and ownership strictly by UUID (id)
    const workspace = await this.prisma.platformUser.findUnique({
      where: { id: workspaceId },
    });

    if (!workspace) {
      throw new NotFoundException('Workspace not found');
    }

    if (workspace.user_id !== userId) {
      throw new ForbiddenException('Unauthorized workspace access');
    }

    request.user = {
      userId,
      workspaceId: workspace.id,
      slug: workspace.slug,
      email: payload.email,
      role: payload.role,
      workspace,
    };

    return true;
  }
}
