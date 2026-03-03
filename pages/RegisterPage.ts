import { Page } from "@playwright/test";
import { CommonPage } from "./CommonPage";

export class RegisterPage extends CommonPage {

    private readonly txtAccountRegister = this.page.locator("#taiKhoan");
    private readonly txtPasswordRegister = this.page.locator("#matKhau");
    private readonly txtConfirmPassword = this.page.locator("#confirmPassWord");
    private readonly txtFullName = this.page.locator("#hoTen");
    private readonly txtEmail = this.page.locator("#email");
    private readonly btnRegister = this.page.locator("//button[span[text()='Đăng ký']]");

    constructor(page: Page) {
        super(page);
    }

    async enterAccount(account: string) {
        await this.input(this.txtAccountRegister, account);
    }

    async enterPassword(password: string) {
        await this.input(this.txtPasswordRegister, password);
    }

    async enterConfirmPassword(password: string) {
        await this.input(this.txtConfirmPassword, password);
    }

    async enterFullName(fullName: string) {
        await this.input(this.txtFullName, fullName);
    }

    async enterEmail(email: string) {
        await this.input(this.txtEmail, email);
    }

    async clickRegister(){
        await this.click(this.btnRegister);
    }

    async register(username: string, password: string, fullName: string, email: string) {
        await this.enterAccount(username);
        await this.enterPassword(password);
        await this.enterConfirmPassword(password);
        await this.enterFullName(fullName);
        await this.enterEmail(email);
        await this.clickRegister();
    }
}