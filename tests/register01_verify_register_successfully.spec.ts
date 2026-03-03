import { randomUUID } from "node:crypto";
import { test, expect } from "../fixtures/custom-fixtures";

const VALID_ACCOUNT = randomUUID();
const VALID_PASSWORD = "Test123456@";
const VALID_USER_NAME = "Captain America";
const EXPECTED_EMAIL = VALID_ACCOUNT + "@example.com";
const EXPECTED_SUCCESS_REGISTER_MESSAGE = "Đăng ký thành công";
const EXPECTED_SUCCESS_LOGIN_MESSAGE = "Đăng nhập thành công";


test("Verify valid register successfully", async ({ homePage, loginPage, commonDialog, registerPage }) => {
    // Step 1: Navigate to home page
    await homePage.goTo("https://demo1.cybersoft.edu.vn/");

    // Step 2: Navigate to register page
    await loginPage.getTopBarNavigation().navigateRegisterPage();

    // Step 3: Register with valid information
    await registerPage.register(VALID_ACCOUNT, VALID_PASSWORD, VALID_USER_NAME, EXPECTED_EMAIL);

    // Step 4: Verify success message is displayed
    const registerMsg = await commonDialog.getTextMessage();
    expect(registerMsg).toEqual(EXPECTED_SUCCESS_REGISTER_MESSAGE);

    // Step 5: Navigate to login page
    await homePage.getTopBarNavigation().navigateLoginPage();

    // Step 6: Perform login
    await loginPage.login(VALID_ACCOUNT, VALID_PASSWORD);

    // VP 1: Verify success message is displayed
    const loginMsg = await commonDialog.getTextMessage();
    expect(loginMsg).toEqual(EXPECTED_SUCCESS_LOGIN_MESSAGE);

    // VP 2: Verify logout link is displayed
    const isLogoutDisplayed = await loginPage.getTopBarNavigation().isLogoutLinkDisplayed();
    expect(isLogoutDisplayed).toBeTruthy();

    // VP 3: Verify user profile name is displayed correctly
    const profileName = await homePage.getTopBarNavigation().getProfileName();
    expect(profileName).toEqual(VALID_USER_NAME);
});
