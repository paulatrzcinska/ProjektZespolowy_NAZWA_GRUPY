import { expect, test } from "@playwright/test";
import { signIn } from "./helpers";

// Fields accepted more characters than the API allows (#76).

test("checkout fields stop at the API length limits", async ({ page }) => {
  await signIn(page);
  await page.goto("/checkout");
  const limits: [string, number][] = [
    ["Imię i nazwisko na przesyłce", 200],
    ["Ulica i numer", 300],
    ["Kod pocztowy", 32],
    ["Miasto", 120],
    ["Kraj", 120],
  ];
  for (const [label, max] of limits) {
    const field = page.getByLabel(label, { exact: true });
    await field.fill("W".repeat(max + 80));
    await expect(field).toHaveValue("W".repeat(max));
  }
  await expect(page.getByLabel("Uwagi do zamówienia (opcjonalnie)")).toHaveAttribute("maxlength", "8000");
});

test("registration and profile fields stop at the API length limits", async ({ page }) => {
  await page.goto("/login");
  await page.getByRole("button", { name: "Rejestracja", exact: true }).click();
  const name = page.getByLabel("Imię i nazwisko (opcjonalnie)");
  await name.fill("A".repeat(260));
  await expect(name).toHaveValue("A".repeat(200));
  await expect(page.getByLabel("E-mail", { exact: true })).toHaveAttribute("maxlength", "320");

  await signIn(page);
  await page.goto("/profil/dane");
  const city = page.getByLabel("Miasto", { exact: true });
  await city.fill("M".repeat(150));
  await expect(city).toHaveValue("M".repeat(120));
  await expect(page.getByLabel("Nowe hasło", { exact: true })).toHaveAttribute("maxlength", "128");
});
