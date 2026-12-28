import { Component, Input, Output, EventEmitter, ViewChild, ElementRef, HostListener, inject, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';

import { SvgIconsService } from '../../../services/svg.icons.service';

import { TranslatePipe } from '../../../i18n/translate-pipe';

import { ApiService } from '../../../services/api.service';
import { AuthService } from '../../../services/auth.service';
import { ApiErrorHandlingService } from '../../../services/api-error-handling.service';
import { TranslationService } from '../../../i18n/translation.service';

import { BadgeMessageHandler } from '../../../utils/badge-message-handler';

import { ApiEndpointEnums } from '../../../enums/api-endpoint';

import type { PostInterface } from '../../../interfaces/post';
import type { PostParamsInterface } from '../../../interfaces/post-params';
import type { SplittedConfirmationTitleInterface } from '../../../interfaces/post-delete';
import type { BackendErrorResponseInterface, BusinessActionInterface, ParamsInterface } from '../../../interfaces/error-handling';
import { PostDeleteMessagesInterface } from '../../../interfaces/post-delete';

import { badgeMessagesInit } from '../../../interfaces/validation-messages';
import { Badge } from '../../badge/badge';

import { ClickOutsideDirective } from '../../../directives/click-outside.directive';
import { EscapeCloseDirective } from '../../../directives/escape-close.directive';
import { AutoFocusDirective } from '../../../directives/auto-focus.directive';

@Component({
  selector: 'app-post-delete',
  imports: [Badge, TranslatePipe, ClickOutsideDirective, EscapeCloseDirective, AutoFocusDirective],
  templateUrl: './post-delete.html',
  styleUrl: './post-delete.scss',
})
export class PostDelete implements OnDestroy {
  @Input() context: PostParamsInterface['context'] = null;
  @Input() endPoint: PostParamsInterface['endPoint'] = null;
  @Input() selectedEntity: PostParamsInterface['selectedEntity'] = null;
  @Input() selectedEntityValue: PostParamsInterface['selectedEntityValue'] = null;
  @Input() selectedPostType: PostParamsInterface['selectedPostType'] = null;

  @Input() post: PostInterface | null = null;

  @Output() readonly closeModal = new EventEmitter<void>();

  public fastDeleteEnabled = false;
  public fastDeleteTimeLimitMinutes = 15;
  public fastDeleteMaxComments = 0;

  public isDeleteConfirmed = false;
  public initialTitle: string | null = null;
  public confirmationTitle: string | null = null;
  public confirmationTitleMaxLength = 20;
  public inputConfirmationValue: string | null = null;

  public splittedConfirmationTitle: SplittedConfirmationTitleInterface[] = [];

  public messages: PostDeleteMessagesInterface = {
    delete: { ...badgeMessagesInit },
  };

  private msg = new BadgeMessageHandler<PostDeleteMessagesInterface>(this.messages, 'Post', inject(TranslationService), 3000);

  constructor(
    public readonly svgIconsService: SvgIconsService,
    private readonly apiService: ApiService,
    private readonly authService: AuthService,
    private readonly apiErrorHandlingService: ApiErrorHandlingService,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    this.checkFastDeletePossibility();
    this.createConfirmation();
  }

  ngOnDestroy(): void {
    this.msg.destroy();
  }

  /**
   * Checks if the post can be deleted quickly without confirmation based on its age and number of comments.
   * If the post is older than the defined time limit or has more comments than the defined maximum, fast delete is disabled and confirmation is required.
   * Otherwise, fast delete is enabled and the delete action can be performed immediately without confirmation.
   */
  private checkFastDeletePossibility(): void {
    if (this.post) {
      let overTime = false;
      let hasComments = false;

      if (this.post.created_at) {
        const createdAt = new Date(this.post.created_at);
        const now = new Date();
        const diffInMinutes = (now.getTime() - createdAt.getTime()) / (1000 * 60);
        overTime = diffInMinutes > this.fastDeleteTimeLimitMinutes;
      }

      if (this.post.comments_count) {
        hasComments = this.post.comments_count > this.fastDeleteMaxComments;
      }

      this.fastDeleteEnabled = !overTime && !hasComments;
      this.isDeleteConfirmed = this.fastDeleteEnabled;
    }
  }

  /**
   * Creates the confirmation title and splits it into individual characters with their initial status.
   */
  private createConfirmation(): void {
    if (this.post && this.post.title) {
      this.initialTitle = this.post.title.replace(/\s+/g, ' ').trim();
      this.confirmationTitle = this.initialTitle.substring(0, Math.min(this.confirmationTitleMaxLength, this.initialTitle.length));
      this.splittedConfirmationTitle = this.confirmationTitle.split('').map((value) => ({
        value,
        status: 'pending',
      }));
    }
  }

  /**
   * Handle input change for delete confirmation
   *
   * @param event
   */
  public onDeleteConfirmationInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.inputConfirmationValue = input.value;

    if (this.confirmationTitle) {
      this.updateSplittedConfirmationTitle();

      if (this.inputConfirmationValue === this.confirmationTitle) {
        this.isDeleteConfirmed = true;
      } else {
        this.isDeleteConfirmed = false;
      }
    }
  }

  /**
   * Updates the splittedConfirmationTitle array based on the current inputConfirmationValue and confirmationTitle.
   */
  private updateSplittedConfirmationTitle(): void {
    if (this.confirmationTitle) {
      this.splittedConfirmationTitle = this.confirmationTitle.split('').map((value, index) => {
        let status: SplittedConfirmationTitleInterface['status'] = 'pending';

        if (this.inputConfirmationValue && this.inputConfirmationValue[index]) {
          if (this.inputConfirmationValue[index] === value) {
            status = 'matched';
          } else if (this.inputConfirmationValue[index] !== value) {
            status = 'error';
          }
        }

        return { value, status };
      });
    }
  }

  /**
   * Focuses the confirmation input field when the fade-in animation ends, ensuring that the user can immediately start
   * typing the confirmation text without needing to click on the input field.
   *
   * @param event The animation event triggered when the fade-in animation ends.
   */
  @ViewChild('confirmationInput') private confirmationInput!: ElementRef;
  @HostListener('animationend', ['$event'])
  public onHostAnimationEnd(event: AnimationEvent): void {
    if (event.animationName.endsWith('fade-in') && this.confirmationInput) {
      this.confirmationInput.nativeElement.focus();
    }
  }

  /**
   * Handle post deletion
   *
   * @param post
   * @returns
   */
  public onDeletePost(post: PostInterface): void {
    if (this.authService.getCurrentUserId() !== post.user_id) {
      this.msg.setMessage('delete', 'error', 'NO_PERMISSION');
      return;
    }

    if (!this.isDeleteConfirmed) {
      if (this.inputConfirmationValue === null || this.inputConfirmationValue.length === 0) {
        this.msg.setMessage('delete', 'info', 'CONFIRMATION_TEXT_REQUIRED');
      } else {
        this.msg.setMessage('delete', 'error', 'CONFIRMATION_TEXT_MISMATCH');
      }
      return;
    }

    const url = `${ApiEndpointEnums.DELETE_POSTS}${post.id}`;

    const hasRequiredParams = !!(this.context && this.endPoint && this.selectedEntity && this.selectedEntityValue);

    this.apiService.delete(url).subscribe({
      next: () => {
        this.msg.setMessage('delete', 'success', 'DELETE_SUCCESS');
        setTimeout(() => {
          if (hasRequiredParams) {
            this.router.navigate(['/posts-list'], {
              queryParams: {
                context: this.context,
                endPoint: this.endPoint,
                selectedEntity: this.selectedEntity,
                selectedEntityValue: this.selectedEntityValue,
                selectedPostType: this.selectedPostType ?? null,
              },
              replaceUrl: true,
            });
          } else {
            this.router.navigate(['/']);
          }
        }, 1500);
      },
      error: (error) => {
        const errorResponse: BackendErrorResponseInterface = error.error;

        const businessAction: BusinessActionInterface | null = this.apiErrorHandlingService.handleApiError(errorResponse) || null;
        const params: ParamsInterface | null = businessAction?.messages?.params || null;

        if (businessAction) {
          this.msg.setMessage('delete', businessAction.messages.messageType, businessAction.messages.validatorKey, params);
        } else {
          this.msg.setMessage('delete', 'error', 'UNKNOWN_ERROR');
        }
      },
    });
  }

  /**
   * Close the delete confirmation modal
   */
  public onClose(): void {
    this.closeModal.emit();
  }
}
