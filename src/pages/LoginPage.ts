import type { Locator, Page } from "playwright";

/** Page object Login alineado a selectores por rol/etiqueta (test-app y SUT típico). */
export class LoginPage {
  constructor(private readonly page: Page) {}

  usernameField(): Locator {
    return this.page.getByLabel(/usuario\s+o\s+correo|username|usuario|correo|email/i);
  }

  passwordField(): Locator {
    return this.page.getByLabel(/contraseña|password/i).first();
  }

  signInButton(): Locator {
    return this.page.getByRole("button", { name: /^Sign\s*In$/i });
  }

  async goto(loginUrl: string): Promise<void> {
    await this.page.goto(loginUrl, { waitUntil: "networkidle", timeout: 30_000 });
  }

  async enterUsername(username: string): Promise<void> {
    await this.usernameField().fill(username);
  }

  async enterPassword(password: string): Promise<void> {
    await this.passwordField().fill(password);
  }

  async clickSignIn(): Promise<void> {
    const start = Date.now();
    await this.signInButton().click();
    const elapsedMs = Date.now() - start;
    const threshold = Number(process.env.LOGIN_SLOW_MS ?? "2000");
    if (!Number.isNaN(threshold) && elapsedMs > threshold) {
      console.warn(`[LoginPage] clic Sign In tardó ${elapsedMs}ms (>$ ${threshold}ms)`);
    }
  }
}
