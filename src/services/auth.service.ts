import { Service } from 'typedi';
import { logger } from '@/utils/logger';
import { AuthUser } from '@prisma/client';

const { OAuth2Client } = require('google-auth-library');

@Service()
export class AuthService {
  private jwt = require('jsonwebtoken');
  private clientId = process.env.CLIENT_ID;
  private accessTokenExpiration = process.env.ACCESS_TOKEN_EXPIRATION;

  public async getTicket(token) {
    const oAuth2Client = new OAuth2Client(this.clientId);
    try {
      const ticket = await oAuth2Client.verifyIdToken({
        idToken: token,
        audience: this.clientId,
      });

      return ticket;
    } catch (error) {
      logger.error(`[$Message:: ${error.message}`);
      throw new Error(error.message);
    }
  }

  public generateAccessToken(user: AuthUser, businessId: number): string {
    return this.jwt.sign(
      {
        user: {
          email: user.email,
          role: user.roleId,
          businessId,
        },
      },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: this.accessTokenExpiration },
    );
  }
}
