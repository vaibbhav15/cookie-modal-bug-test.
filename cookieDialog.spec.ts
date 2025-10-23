import { expect } from '@wdio/globals'
import homePage from '../helpers/homepage';

describe('Cookie Settings Modal', () => {
    it('should open when the button is clicked', async () => {
        const homepage = new homePage();
        await homepage.navigateToHomePage();

        const cookieButton = await homepage.cookieSettingsButton;

        await cookieButton.scrollIntoView();
        await cookieButton.click();
        await homepage.cookieModal.waitForDisplayed({ timeout: 5000 });
        await expect(homepage.cookieModal).toBeDisplayed();
    });
});
