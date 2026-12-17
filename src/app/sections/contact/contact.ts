import { Component, signal } from '@angular/core';
import { email, socialLinks } from '../../content/contact';
import { profile } from '../../content/profile';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-contact',
  imports: [Icon],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  readonly email = email;
  readonly socialLinks = socialLinks;
  readonly profile = profile;

  // Signal to track whether email was successfully copied to clipboard (triggers toast)
  readonly copied = signal(false);

  // Copy email address to system clipboard and show confirmation toast for 2 seconds
  copyEmail(): void {
    navigator.clipboard.writeText(this.email.text).then(() => {
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    });
  }
}
