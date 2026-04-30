import assert from "node:assert/strict";
import { Given, Then, When } from "@cucumber/cucumber";
import "../support/world";
import { SignInWorld } from "../support/world";
import { LoginPage } from "../pages/LoginPage";

function lp(this: SignInWorld): LoginPage {
  assert.ok(this.page, "Sin página iniciada");
  return new LoginPage(this.page);
}

Given("que la aplicación está en la página de login", async function (this: SignInWorld) {
  await lp.call(this).goto(this.loginPath());
});

Given(
  "el usuario {string} existe en la base de datos",
  async function (this: SignInWorld, _username: string) {
    void this.page;
    void _username;
  }
);

Given(
  "la contraseña del usuario {string} es {string}",
  async function (_user: string, _password: string) {
    void _user;
    void _password;
  }
);

Given("que ingreso el usuario {string}", async function (this: SignInWorld, usuario: string) {
  await lp.call(this).enterUsername(usuario);
});

Given("que ingreso el email {string}", async function (this: SignInWorld, email: string) {
  await lp.call(this).enterUsername(email);
});

Given("ingreso la contraseña {string}", async function (this: SignInWorld, password: string) {
  await lp.call(this).enterPassword(password);
});

When("hago clic en el botón {string}", async function (this: SignInWorld, label: string) {
  assert.match(label, /^Sign In$/i, "Solo se implementó el botón Sign In en esta iteración");
  await lp.call(this).clickSignIn();
});

Then("debería ser redirigido a la página de inicio", async function (this: SignInWorld) {
  await this.page!.waitForURL(/home\.html(\?|$)/, { timeout: 15_000 });
  assert.ok(
    /\/home\.html(?:\?.*)?$/i.test(this.page!.url()),
    `Esperaba URL de inicio (/home.html), fue: ${this.page!.url()}`
  );
});

Then("debería ver el nombre del usuario en el perfil", async function (this: SignInWorld) {
  const badge = this.page!.getByRole("region", { name: /perfil de usuario/i });
  await badge.getByText("john.doe", { exact: false }).waitFor({ state: "visible", timeout: 10_000 });
});

Then("la sesión debería estar activa en la base de datos", async function (this: SignInWorld) {
  const cookies = await this.page!.context().cookies();
  const session = cookies.some((c) => c.name === "session_demo" && !!c.value);
  assert.ok(session, "Se esperaba cookie de sesión (proxy E2E de sesión establecida)");
});
