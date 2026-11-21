import {test, expect} from "@playwright/test";
import { loginData } from "./testData";

test.describe("Log in", () => {
    test.beforeEach(async ({page}) => {
        await page.goto("https://www.shopify.com/ca")
        await page.getByRole('link', { name: 'Log in' }).click();

        // await expect(page.url()).toContain("accounts.shopify.com");
        await expect(page.locator("#account_email")).toBeVisible();
    })

    test("Login", async ({page}) => {
        await page.locator("#account_email").fill(loginData.email)
        await expect(page.getByRole("button", { name: "Continue with email", exact:true })).toBeEnabled();
        await page.getByRole("button", {name: "Continue with email", exact:true }).click()
    })
})
