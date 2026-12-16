import { Component, Input, Output, EventEmitter } from '@angular/core';

import type { PostResourceModalInterface, PostResourceType } from '../../../../interfaces/post-resource-modal';

import { TranslatePipe } from '../../../../i18n/translate-pipe';

import { ApiService } from '../../../../services/api.service';
import { AuthService } from '../../../../services/auth.service';
import { LocalConsentService } from '../../../../services/local-consent.service';
import { SvgIconsService } from '../../../../services/svg.icons.service';

import { ClickOutsideDirective } from '../../../../directives/click-outside.directive';
import { EscapeCloseDirective } from '../../../../directives/escape-close.directive';
import { AutoFocusDirective } from '../../../../directives/auto-focus.directive';
import { RovingFocusDirective } from '../../../../directives/roving-focus.directive';

import { ApiEndpointEnums } from '../../../../enums/api-endpoint';
@Component({
  selector: 'app-post-resource-modal',
  imports: [ClickOutsideDirective, EscapeCloseDirective, AutoFocusDirective, RovingFocusDirective, TranslatePipe],
  templateUrl: './post-resource-modal.html',
  styleUrl: './post-resource-modal.scss',
})
export class PostResourceModal {
  @Input() modalData!: PostResourceModalInterface;

  @Output() readonly closeModal = new EventEmitter<void>();
  @Output() readonly externalContentEnabled = new EventEmitter<PostResourceType>();

  private isProcessing = false;

  constructor(
    public readonly svgIconsService: SvgIconsService,
    private readonly apiService: ApiService,
    private readonly authService: AuthService,
    private readonly localConsentService: LocalConsentService,
  ) {}

  public enableExternalContent(type: PostResourceType, hours: number): void {
    if (!this.authService.isLoggedIn()) {
      this.handleGuestConsent(type, hours);
      return;
    }

    /**
     * Prevent multiple requests if the user clicks the button multiple times or if the type is null (which means no external content type is selected).
     */
    if (this.isProcessing || type === null) {
      return;
    }

    this.isProcessing = true;

    const url = `${ApiEndpointEnums.USER_PROFILES}${this.authService.getCurrentUserId()}${ApiEndpointEnums.ENABLE_TEMPORARY_EXTERNALS_SUFFIX}`;

    const data = {
      type: type,
      hours: hours,
    };

    this.apiService.post(url, data).subscribe({
      next: (response) => {
        this.isProcessing = false;
        this.externalContentEnabled.emit(type);
      },
      error: (error) => {
        this.isProcessing = false;
      },
    });
  }

  /**
   * Closes the modal by emitting the closeModal event.
   */
  public onClose(): void {
    this.closeModal.emit();
  }

  /**
   * Handles the consent for guest users by saving their preference in local storage and emitting an event to enable external content.
   *
   * @param type
   * @param hours
   * @returns
   */
  private handleGuestConsent(type: PostResourceType, hours: number): void {
    if (type === null) return;
    const capitalizedType = type.charAt(0).toUpperCase() + type.slice(1);
    const localStorageName = `X-Show-External-${capitalizedType}`;

    const data = {
      type: type,
    };

    this.localConsentService.saveLocalConsent(localStorageName, hours, data);

    this.externalContentEnabled.emit(type);
  }

  /**
   * Checks if the current user is the owner of the post to determine if they should have permissions to enable external content or remove links.
   *
   * @returns
   */
  public isOwner(): boolean {
    return this.authService.getCurrentUserId() === this.modalData.postOwnerId;
  }
}
