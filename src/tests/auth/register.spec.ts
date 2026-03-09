import { test, expect } from "@playwright/test";
import RegisterPage from "../../pages/register";
import register from "../../data/userRegister.json";

test.describe("Verify User register", () => {
  test("User registers successfully", async ({ page }) => {
    const registerPage = new RegisterPage(page);
    const firstName = register.valid_input.firstName;
    const lastName = register.valid_input.lastName;
    const email = register.valid_input.email;
    const password = register.valid_input.password;

    await test.step("Open Welcome page", async () => {
      await page.goto("https://skllracademy.com/");
    });

    await test.step("Click login button", async () => {
      await registerPage.clickLoginLink();
    });

    await test.step("Click register link", async () => {
      await registerPage.clickRegisterLink();
    });

    await test.step("Fill firstName", async () => {
      await registerPage.fillFirstName(firstName);
    });

    await test.step("Fill lastName", async () => {
      await registerPage.fillLastName(lastName);
    });

    await test.step("Fill email", async () => {
      await registerPage.fillEmail(email);
    });

    await test.step("Fill password", async () => {
      await registerPage.fillPassword(password);
    });

    await test.step("Click terms checkbox", async () => {
      await registerPage.clickTermsCheckbox();
    });

    await test.step("Click Register button", async () => {
      await registerPage.clickRegisterButton();
    });

    await test.step("Expect display user register successfully", async () => {
      await expect(registerPage.displayregisterSuccess()).toBeVisible();
    });
  });

  test("User fails to register when the email is already registered", async ({
    page,
  }) => {
    const registerPage = new RegisterPage(page);
    const firstName = register.duplicate_email.firstName;
    const lastName = register.duplicate_email.lastName;
    const email = register.duplicate_email.email;
    const password = register.duplicate_email.password;

    await test.step("Open Welcome page", async () => {
      await page.goto("https://skllracademy.com/");
    });

    await test.step("Click login button", async () => {
      await registerPage.clickLoginLink();
    });

    await test.step("Click register link", async () => {
      await registerPage.clickRegisterLink();
    });

    await test.step("Fill firstName", async () => {
      await registerPage.fillFirstName(firstName);
    });

    await test.step("Fill lastName", async () => {
      await registerPage.fillLastName(lastName);
    });

    await test.step("Fill email", async () => {
      await registerPage.fillEmail(email);
    });

    await test.step("Fill password", async () => {
      await registerPage.fillPassword(password);
    });

    await test.step("Click terms checkbox", async () => {
      await registerPage.clickTermsCheckbox();
    });

    await test.step("Click Register button", async () => {
      await registerPage.clickRegisterButton();
    });

    await test.step("Expect display email error message", async () => {
      await expect(registerPage.displayemailDuplicateError()).toBeVisible();
    });
  });

  test("User fails to register when Required field are empty", async ({
    page,
  }) => {
    const registerPage = new RegisterPage(page);
    const firstName = register.invalid_required_field_empty.firstName;
    const lastName = register.invalid_required_field_empty.lastName;
    const email = register.invalid_required_field_empty.email;
    const password = register.invalid_required_field_empty.password;

    await test.step("Open Welcome page", async () => {
      await page.goto("https://skllracademy.com/");
    });

    await test.step("Click login button", async () => {
      await registerPage.clickLoginLink();
    });

    await test.step("Click register link", async () => {
      await registerPage.clickRegisterLink();
    });

    await test.step("Fill firstName", async () => {
      await registerPage.fillFirstName(firstName);
    });

    await test.step("Fill lastName", async () => {
      await registerPage.fillLastName(lastName);
    });

    await test.step("Fill email", async () => {
      await registerPage.fillEmail(email);
    });

    await test.step("Fill password", async () => {
      await registerPage.fillPassword(password);
    });

    await test.step("Click Register button", async () => {
      await registerPage.clickRegisterButton();
    });

    await test.step("Expect display required field error inline", async () => {
      await expect(registerPage.displayfirstNameEmptyError()).toBeVisible();
      await expect(registerPage.displaylastNameEmptyError()).toBeVisible();
      await expect(registerPage.displayemailEmptyError()).toBeVisible();
      await expect(registerPage.displaypasswordEmptyError()).toBeVisible();
      await expect(registerPage.displaytermEmptyError()).toBeVisible();
    });
  });

  test("User fails to register when Invalid email format.", async ({
    page,
  }) => {
    const registerPage = new RegisterPage(page);
    const firstName = register.invalid_email_format.firstName;
    const lastName = register.invalid_email_format.lastName;
    const email = register.invalid_email_format.email;
    const password = register.invalid_email_format.password;

    await test.step("Open Welcome page", async () => {
      await page.goto("https://skllracademy.com/");
    });

    await test.step("Click login button", async () => {
      await registerPage.clickLoginLink();
    });

    await test.step("Click register link", async () => {
      await registerPage.clickRegisterLink();
    });

    await test.step("Fill firstName", async () => {
      await registerPage.fillFirstName(firstName);
    });

    await test.step("Fill lastName", async () => {
      await registerPage.fillLastName(lastName);
    });

    await test.step("Fill email", async () => {
      await registerPage.fillEmail(email);
    });

    await test.step("Fill password", async () => {
      await registerPage.fillPassword(password);
    });

    await test.step("Click terms checkbox", async () => {
      await registerPage.clickTermsCheckbox();
    });

    await test.step("Click Register button", async () => {
      await registerPage.clickRegisterButton();
    });

    await test.step("Expect display email error", async () => {
      await expect(registerPage.displayemailEmptyError()).toBeVisible();
    });
  });

  test("User fails to register when the firstname contains special characters", async ({
    page,
  }) => {
    const registerPage = new RegisterPage(page);
    const firstName = register.invalid_firstname_contains_special_char.firstName;
    const lastName = register.invalid_firstname_contains_special_char.lastName;
    const email = register.invalid_firstname_contains_special_char.email;
    const password = register.invalid_firstname_contains_special_char.password;

    await test.step("Open Welcome page", async () => {
      await page.goto("https://skllracademy.com/");
    });

    await test.step("Click login button", async () => {
      await registerPage.clickLoginLink();
    });

    await test.step("Click register link", async () => {
      await registerPage.clickRegisterLink();
    });

    await test.step("Fill firstName", async () => {
      await registerPage.fillFirstName(firstName);
    });

    await test.step("Fill lastName", async () => {
      await registerPage.fillLastName(lastName);
    });

    await test.step("Fill email", async () => {
      await registerPage.fillEmail(email);
    });

    await test.step("Fill password", async () => {
      await registerPage.fillPassword(password);
    });

    await test.step("Click terms checkbox", async () => {
      await registerPage.clickTermsCheckbox();
    });

    await test.step("Click Register button", async () => {
      await registerPage.clickRegisterButton();
    });

    await test.step("Expect display first name special char error", async () => {
      await expect(registerPage.displayinvalidDataError()).toBeVisible();
      await expect(registerPage.displayfirstNameSpecialCharError()).toBeVisible();
    });
  });

  test("User fails to register when the lastname contains special characters", async ({
    page,
  }) => {
    const registerPage = new RegisterPage(page);
    const firstName = register.invalid_lastname_contains_special_char.firstName;
    const lastName = register.invalid_lastname_contains_special_char.lastName;
    const email = register.invalid_lastname_contains_special_char.email;
    const password = register.invalid_lastname_contains_special_char.password;

    await test.step("Open Welcome page", async () => {
      await page.goto("https://skllracademy.com/");
    });

    await test.step("Click login button", async () => {
      await registerPage.clickLoginLink();
    });

    await test.step("Click register link", async () => {
      await registerPage.clickRegisterLink();
    });

    await test.step("Fill firstName", async () => {
      await registerPage.fillFirstName(firstName);
    });

    await test.step("Fill lastName", async () => {
      await registerPage.fillLastName(lastName);
    });

    await test.step("Fill email", async () => {
      await registerPage.fillEmail(email);
    });

    await test.step("Fill password", async () => {
      await registerPage.fillPassword(password);
    });

    await test.step("Click terms checkbox", async () => {
      await registerPage.clickTermsCheckbox();
    });

    await test.step("Click Register button", async () => {
      await registerPage.clickRegisterButton();
    });

    await test.step("Expect display last name special char error", async () => {
      await expect(registerPage.displayinvalidDataError()).toBeVisible();
      await expect(registerPage.displaylastNameSpecialCharError()).toBeVisible();
    });
  });

  test("User fails to register when the password contains no letters", async ({
    page,
  }) => {
    const registerPage = new RegisterPage(page);
    const firstName = register.invalid_password_no_letter.firstName;
    const lastName = register.invalid_password_no_letter.lastName;
    const email = register.invalid_password_no_letter.email;
    const password = register.invalid_password_no_letter.password;

    await test.step("Open Welcome page", async () => {
      await page.goto("https://skllracademy.com/");
    });

    await test.step("Click login button", async () => {
      await registerPage.clickLoginLink();
    });

    await test.step("Click register link", async () => {
      await registerPage.clickRegisterLink();
    });

    await test.step("Fill firstName", async () => {
      await registerPage.fillFirstName(firstName);
    });

    await test.step("Fill lastName", async () => {
      await registerPage.fillLastName(lastName);
    });

    await test.step("Fill email", async () => {
      await registerPage.fillEmail(email);
    });

    await test.step("Fill password", async () => {
      await registerPage.fillPassword(password);
    });

    await test.step("Click terms checkbox", async () => {
      await registerPage.clickTermsCheckbox();
    });

    await test.step("Click Register button", async () => {
      await registerPage.clickRegisterButton();
    });

    await test.step("Expect display password no letter error", async () => {
      await expect(registerPage.displaypasswordError()).toBeVisible();
    });
  });

  test("User fails to register when the password contains no uppercase letters", async ({
    page,
  }) => {
    const registerPage = new RegisterPage(page);
    const firstName = register.invalid_password_no_uppercase.firstName;
    const lastName = register.invalid_password_no_uppercase.lastName;
    const email = register.invalid_password_no_uppercase.email;
    const password = register.invalid_password_no_uppercase.password;

    await test.step("Open Welcome page", async () => {
      await page.goto("https://skllracademy.com/");
    });

    await test.step("Click login button", async () => {
      await registerPage.clickLoginLink();
    });

    await test.step("Click register link", async () => {
      await registerPage.clickRegisterLink();
    });

    await test.step("Fill firstName", async () => {
      await registerPage.fillFirstName(firstName);
    });

    await test.step("Fill lastName", async () => {
      await registerPage.fillLastName(lastName);
    });

    await test.step("Fill email", async () => {
      await registerPage.fillEmail(email);
    });

    await test.step("Fill password", async () => {
      await registerPage.fillPassword(password);
    });

    await test.step("Click terms checkbox", async () => {
      await registerPage.clickTermsCheckbox();
    });

    await test.step("Click Register button", async () => {
      await registerPage.clickRegisterButton();
    });

    await test.step("Expect display password no uppercase error", async () => {
      await expect(registerPage.displaypasswordError()).toBeVisible();
    });
  });

  test("User fails to register when the password contains no lowercase letters", async ({
    page,
  }) => {
    const registerPage = new RegisterPage(page);
    const firstName = register.invalid_password_no_lowercase.firstName;
    const lastName = register.invalid_password_no_lowercase.lastName;
    const email = register.invalid_password_no_lowercase.email;
    const password = register.invalid_password_no_lowercase.password;

    await test.step("Open Welcome page", async () => {
      await page.goto("https://skllracademy.com/");
    });

    await test.step("Click login button", async () => {
      await registerPage.clickLoginLink();
    });

    await test.step("Click register link", async () => {
      await registerPage.clickRegisterLink();
    });

    await test.step("Fill firstName", async () => {
      await registerPage.fillFirstName(firstName);
    });

    await test.step("Fill lastName", async () => {
      await registerPage.fillLastName(lastName);
    });

    await test.step("Fill email", async () => {
      await registerPage.fillEmail(email);
    });

    await test.step("Fill password", async () => {
      await registerPage.fillPassword(password);
    });

    await test.step("Click terms checkbox", async () => {
      await registerPage.clickTermsCheckbox();
    });

    await test.step("Click Register button", async () => {
      await registerPage.clickRegisterButton();
    });

    await test.step("Expect display password no lowercase error", async () => {
      await expect(registerPage.displaypasswordError()).toBeVisible();
    });
  });

  test("User fails to register when the password contains no numbers", async ({
    page,
  }) => {
    const registerPage = new RegisterPage(page);
    const firstName = register.invalid_password_no_numbers.firstName;
    const lastName = register.invalid_password_no_numbers.lastName;
    const email = register.invalid_password_no_numbers.email;
    const password = register.invalid_password_no_numbers.password;

    await test.step("Open Welcome page", async () => {
      await page.goto("https://skllracademy.com/");
    });

    await test.step("Click login button", async () => {
      await registerPage.clickLoginLink();
    });

    await test.step("Click register link", async () => {
      await registerPage.clickRegisterLink();
    });

    await test.step("Fill firstName", async () => {
      await registerPage.fillFirstName(firstName);
    });

    await test.step("Fill lastName", async () => {
      await registerPage.fillLastName(lastName);
    });

    await test.step("Fill email", async () => {
      await registerPage.fillEmail(email);
    });

    await test.step("Fill password", async () => {
      await registerPage.fillPassword(password);
    });

    await test.step("Click terms checkbox", async () => {
      await registerPage.clickTermsCheckbox();
    });

    await test.step("Click Register button", async () => {
      await registerPage.clickRegisterButton();
    });

    await test.step("Expect display password no numbers error", async () => {
      await expect(registerPage.displaypasswordError()).toBeVisible();
    });
  });

  test("User fails to register when the password contains spaces", async ({
    page,
  }) => {
    const registerPage = new RegisterPage(page);
    const firstName = register.invalid_password_contains_spaces.firstName;
    const lastName = register.invalid_password_contains_spaces.lastName;
    const email = register.invalid_password_contains_spaces.email;
    const password = register.invalid_password_contains_spaces.password;

    await test.step("Open Welcome page", async () => {
      await page.goto("https://skllracademy.com/");
    });

    await test.step("Click login button", async () => {
      await registerPage.clickLoginLink();
    });

    await test.step("Click register link", async () => {
      await registerPage.clickRegisterLink();
    });

    await test.step("Fill firstName", async () => {
      await registerPage.fillFirstName(firstName);
    });

    await test.step("Fill lastName", async () => {
      await registerPage.fillLastName(lastName);
    });

    await test.step("Fill email", async () => {
      await registerPage.fillEmail(email);
    });

    await test.step("Fill password", async () => {
      await registerPage.fillPassword(password);
    });

    await test.step("Click terms checkbox", async () => {
      await registerPage.clickTermsCheckbox();
    });

    await test.step("Click Register button", async () => {
      await registerPage.clickRegisterButton();
    });

    await test.step("Expect display password contains spaces error", async () => {
      await expect(registerPage.displaypasswordError()).toBeVisible();
    });
  });

  test("User fails to register when the password contains emoji", async ({
    page,
  }) => {
    const registerPage = new RegisterPage(page);
    const firstName = register.invalid_password_contains_emoji.firstName;
    const lastName = register.invalid_password_contains_emoji.lastName;
    const email = register.invalid_password_contains_emoji.email;
    const password = register.invalid_password_contains_emoji.password;

    await test.step("Open Welcome page", async () => {
      await page.goto("https://skllracademy.com/");
    });

    await test.step("Click login button", async () => {
      await registerPage.clickLoginLink();
    });

    await test.step("Click register link", async () => {
      await registerPage.clickRegisterLink();
    });

    await test.step("Fill firstName", async () => {
      await registerPage.fillFirstName(firstName);
    });

    await test.step("Fill lastName", async () => {
      await registerPage.fillLastName(lastName);
    });

    await test.step("Fill email", async () => {
      await registerPage.fillEmail(email);
    });

    await test.step("Fill password", async () => {
      await registerPage.fillPassword(password);
    });

    await test.step("Click terms checkbox", async () => {
      await registerPage.clickTermsCheckbox();
    });

    await test.step("Click Register button", async () => {
      await registerPage.clickRegisterButton();
    });

    await test.step("Expect display password contains emoji error", async () => {
      await expect(registerPage.displaypasswordError()).toBeVisible();
    });
  });

  test("User fails to register when the password is less than 12 characters", async ({
    page,
  }) => {
    const registerPage = new RegisterPage(page);
    const firstName = register.invalid_password_less_than_12.firstName;
    const lastName = register.invalid_password_less_than_12.lastName;
    const email = register.invalid_password_less_than_12.email;
    const password = register.invalid_password_less_than_12.password;

    await test.step("Open Welcome page", async () => {
      await page.goto("https://skllracademy.com/");
    });

    await test.step("Click login button", async () => {
      await registerPage.clickLoginLink();
    });

    await test.step("Click register link", async () => {
      await registerPage.clickRegisterLink();
    });

    await test.step("Fill firstName", async () => {
      await registerPage.fillFirstName(firstName);
    });

    await test.step("Fill lastName", async () => {
      await registerPage.fillLastName(lastName);
    });

    await test.step("Fill email", async () => {
      await registerPage.fillEmail(email);
    });

    await test.step("Fill password", async () => {
      await registerPage.fillPassword(password);
    });

    await test.step("Click terms checkbox", async () => {
      await registerPage.clickTermsCheckbox();
    });

    await test.step("Click Register button", async () => {
      await registerPage.clickRegisterButton();
    });

    await test.step("Expect display password less than 12 char error", async () => {
      await expect(registerPage.displaypasswordError()).toBeVisible();
    });
  });
  
});
