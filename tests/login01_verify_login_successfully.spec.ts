import { test, expect } from "../fixtures/custom-fixtures";

const VALID_ACCOUNT = "85b91d34-29a4-4905-9e5b-9bed31372d6c";
const VALID_PASSWORD = "Test123456@";
const EXPECTED_USER_NAME = "John Johnson";
const EXPECTED_SUCCESS_LOGIN_MESSAGE = "Đăng nhập thành công";

test("Verify valid login successfully", async ({ homePage, loginPage, commonDialog }) => {
    // Step 1: Navigate to home page
    await homePage.goTo("https://demo1.cybersoft.edu.vn/");

    // Step 2: Navigate to login page
    await homePage.getTopBarNavigation().navigateLoginPage();

    // Step 3: Perform login
    await loginPage.login(VALID_ACCOUNT, VALID_PASSWORD);

    // VP 1: Verify success message is displayed
    const loginMsg = await commonDialog.getTextMessage();
    expect(loginMsg).toEqual(EXPECTED_SUCCESS_LOGIN_MESSAGE);

    // VP 2: Verify logout link is displayed
    const isLogoutDisplayed = await loginPage.getTopBarNavigation().isLogoutLinkDisplayed();
    expect(isLogoutDisplayed).toBeTruthy();

    // VP 3: Verify user profile name is displayed correctly
    const profileName = await homePage.getTopBarNavigation().getProfileName();
    expect(profileName).toEqual(EXPECTED_USER_NAME);
});

