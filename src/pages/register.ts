import { Locator, Page } from "@playwright/test";

export default class RegisterPage {
  readonly page: Page;
  readonly logInLink: Locator;
  readonly registerLink: Locator;
  readonly firstNameField: Locator;
  readonly lastNameField: Locator;
  readonly emailField: Locator;
  readonly passwordField: Locator;
  readonly termsCheckbox: Locator;
  readonly registerButton: Locator;

  readonly registersuccess: Locator;

  // Error message locators
  readonly emailDuplicateError: Locator;
  readonly firstNameError: Locator;
  readonly lastNameError: Locator;
  readonly emailError: Locator;
  readonly passwordError: Locator;
  readonly termsCheckboxError: Locator;
  readonly invalidDataError: Locator;
  readonly firstNameSpecialCharError: Locator;
  readonly lastNameSpecialCharError: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logInLink = page.getByRole("button", { name: "Log In" });
    this.registerLink = page.getByText("สมัครสมาชิก");
    this.firstNameField = page.getByRole("textbox", { name: "กรุณากรอกชื่อ" });
    this.lastNameField = page.getByRole("textbox", {name: "กรุณากรอกนามสกุล"});
    this.emailField = page.getByRole("textbox", { name: "example@email.com" });
    this.passwordField = page.getByRole("textbox", {name: "อย่างน้อย 12 ตัวอักษร",});
    this.termsCheckbox = page.getByRole("checkbox", {name: '"การสมัครสมาชิกถือว่าคุณยอมรับข้อตกลงและนโยบายความเป็นส่วนตัวเพื่อความถูกต้องทาง'});
    this.registerButton = page.getByRole("button", { name: "สมัครสมาชิก" });
    this.registersuccess = page.getByRole('dialog', { name: 'สมัครสมาชิกสำเร็จ!' });

    // Error message locators
    this.emailDuplicateError = page.getByRole("dialog", {name: "อีเมลนี้ถูกใช้งานแล้ว"});
    this.firstNameError = page.getByText('กรุณากรอกชื่อ');
    this.lastNameError = page.getByText('กรุณากรอกนามสกุล');
    this.emailError = page.getByText('กรุณากรอกอีเมลที่ถูกต้อง')
    this.passwordError = page.getByText('รหัสผ่านต้องมี 12–64');
    this.termsCheckboxError = page.getByText('กรุณายอมรับข้อตกลงและนโยบายความเป็นส่วนตัว');
    this.invalidDataError = page.getByRole('dialog', { name: 'ข้อมูลไม่ถูกต้อง' });
    this.firstNameSpecialCharError = page.getByText('First name may contain');
    this.lastNameSpecialCharError = page.getByText('Last name may contain letters');

  }

  //action
  async clickLoginLink() {
    await this.logInLink.click();
  }

  async clickRegisterLink() {
    await this.registerLink.click();
  }

  async fillFirstName(firstName: string) {
    await this.firstNameField.fill(firstName);
  }

  async fillLastName(lastName: string) {
    await this.lastNameField.fill(lastName);
  }

  async fillEmail(email: string) {
    await this.emailField.fill(email);
  }

  async fillPassword(password: string) {
    await this.passwordField.fill(password);
  }

  async clickTermsCheckbox() {
    await this.termsCheckbox.click();
  }

  async clickRegisterButton() {
    await this.registerButton.click();
  }

  displayregisterSuccess() {
    return this.registersuccess;
  }

  displayemailDuplicateError() {
    return this.emailDuplicateError;
  }

  displayfirstNameEmptyError() {
    return this.firstNameError;
  }

  displaylastNameEmptyError() {
    return this.lastNameError;
  }

  displayemailEmptyError() {
    return this.emailError;
  }

  displaypasswordEmptyError() {
    return this.emailError;
  }

  displaytermEmptyError() {
    return this.termsCheckboxError;
  }

  displayinvalidDataError(){
    return this.invalidDataError;
  }

  displayfirstNameSpecialCharError() {
    return this.firstNameSpecialCharError;
  }

  displaylastNameSpecialCharError() {
    return this.lastNameSpecialCharError;
  }

  displaypasswordError() {
    return this.passwordError;
  }
}
