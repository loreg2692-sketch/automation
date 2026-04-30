import { setWorldConstructor, World, type IWorldOptions } from "@cucumber/cucumber";
import type { BrowserContext, Page } from "playwright";

/**
 * Estado aislado por escenario (nuevo BrowserContext después de cada test).
 */
export class SignInWorld extends World {
  context!: BrowserContext;
  page!: Page;
  readonly baseURL: string;

  constructor(options: IWorldOptions) {
    super(options);
    this.baseURL = (process.env.BASE_URL ?? "http://127.0.0.1:4173").replace(/\/$/, "");
  }

  loginPath(): string {
    return `${this.baseURL}/login.html`;
  }
}

setWorldConstructor(SignInWorld);
