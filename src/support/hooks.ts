import { After, AfterAll, Before, BeforeAll } from "@cucumber/cucumber";
import { chromium, type Browser } from "playwright";
import { SignInWorld } from "./world";

let browser: Browser;

BeforeAll(async function () {
  browser = await chromium.launch({
    headless: process.env.HEADED !== "true",
  });
});

Before(async function (this: SignInWorld) {
  if (!browser) throw new Error("Browser no inicializado");
  this.context = await browser.newContext();
  this.page = await this.context.newPage();
});

After(async function (this: SignInWorld) {
  await this.page?.close().catch(() => undefined);
  await this.context?.close().catch(() => undefined);
});

AfterAll(async function () {
  await browser?.close();
});
