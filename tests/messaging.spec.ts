
import { test, expect } from '@playwright/test';
import { MessagingPage } from '../pages/MessagingPage.js';
import { messageTestData } from '../test-data/messages.js';

test.describe('Messaging Application Tests', () => {

  // Test 1: Verify successful message submission
  test('user can send a message successfully', async ({ page }) => {

    await page.route('**/api/send-message', async route => {

      const request = route.request();

      expect(request.method()).toBe('POST');
      expect(request.headers()['content-type']).toContain('application/json');
      expect(request.postDataJSON()).toEqual({
        message: messageTestData.validMessage,
      });

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          message: messageTestData.validMessage,
        }),
      });
    });

    const messagingPage = new MessagingPage(page);

    await messagingPage.navigate();
    await messagingPage.sendMessage(messageTestData.validMessage);

    await expect(messagingPage.messageList)
      .toContainText(messageTestData.validMessage);

    await expect(messagingPage.messageInput).toHaveValue('');
  });


  // Test 2: Verify empty message is not submitted
  test('user cannot send an empty message', async ({ page }) => {

    let apiCalled = false;

    await page.route('**/api/send-message', async route => {
      apiCalled = true;
      await route.continue();
    });

    const messagingPage = new MessagingPage(page);

    await messagingPage.navigate();

    await expect(messagingPage.sendButton).toBeEnabled();

    await messagingPage.sendMessage(messageTestData.emptyMessage);

    expect(apiCalled).toBe(false);

    await expect(messagingPage.messageList).toBeEmpty();
  });


  // Test 3: Verify behavior when API returns HTTP 500
  test('application handles API failure', async ({ page }) => {

    await page.route('**/api/send-message', async route => {

      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({
          success: false,
          message: 'Internal Server Error',
        }),
      });
    });

    const messagingPage = new MessagingPage(page);

    await messagingPage.navigate();
    await messagingPage.sendMessage(messageTestData.validMessage);

    await expect(messagingPage.messageList).toBeEmpty();

    await expect(messagingPage.messageInput)
      .toHaveValue(messageTestData.validMessage);
  });


  // Test 4: Verify multiple messages can be sent
  test('user can send multiple messages successfully', async ({ page }) => {

    await page.route('**/api/send-message', async route => {

      const requestBody = route.request().postDataJSON() as { message: string };

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          message: requestBody.message,
        }),
      });
    });

    const messagingPage = new MessagingPage(page);

    await messagingPage.navigate();

    for (const message of messageTestData.multipleMessages) {
      await messagingPage.sendMessage(message);
    }

    await expect(messagingPage.messageList.locator('li'))
      .toHaveCount(messageTestData.multipleMessages.length);

    for (const message of messageTestData.multipleMessages) {
      await expect(messagingPage.messageList).toContainText(message);
    }
  });

  // Test 5: Verify special characters in messages
test('user can send messages with special characters', async ({ page }) => {

  await page.route('**/api/send-message', async route => {

    const requestBody = route.request().postDataJSON() as {
      message: string;
    };

    expect(requestBody.message).toBe(
      messageTestData.specialCharacterMessage
    );

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        success: true,
        message: requestBody.message,
      }),
    });
  });

  const messagingPage = new MessagingPage(page);

  await messagingPage.navigate();

  await messagingPage.sendMessage(
    messageTestData.specialCharacterMessage
  );

  await expect(messagingPage.messageList)
    .toContainText(messageTestData.specialCharacterMessage);

  await expect(messagingPage.messageInput).toHaveValue('');
});
});
