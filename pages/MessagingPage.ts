
import { type Page, type Locator } from '@playwright/test';

export class MessagingPage {
  readonly page: Page;
  readonly messageInput: Locator;
  readonly sendButton: Locator;
  readonly messageList: Locator;

  constructor(page: Page) {
    this.page = page;

    this.messageInput = page.locator('#messageInput');
    this.sendButton = page.locator('#sendBtn');
    this.messageList = page.locator('#messageList');
  }

  async navigate() {
    await this.page.goto('/dummy-messaging-app.html');
  }

  async sendMessage(message: string) {
    await this.messageInput.fill(message);
    await this.sendButton.click();
  }
}
