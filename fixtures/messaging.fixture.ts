
import { test as base, expect } from '@playwright/test';
import { MessagingPage } from '../pages/MessagingPage.js';

type MessagingFixtures = {
  messagingPage: MessagingPage;
};

export const test = base.extend<MessagingFixtures>({
  messagingPage: async ({ page }, use) => {
    const messagingPage = new MessagingPage(page);

    // Automatically navigate to the messaging application
    await messagingPage.navigate();

    // Make the page object available to the test
    await use(messagingPage);
  },
});

export { expect };
