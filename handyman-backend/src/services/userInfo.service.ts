export class UserInfoService {
  private static email: string;
  private static role: number;
  private static businessId: number | null;

  public static init() {
    this.email = '';
    this.role = NaN;
  }

  public static setUser(user: { email: string; role: number; businessId: number }): void {
    this.email = user.email;
    this.role = user.role;
    this.businessId = user.businessId;
  }

  public static getUser() {
    return { email: this.email, role: this.role, businessId: this.businessId };
  }
}
