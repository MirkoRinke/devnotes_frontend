import { Component, Output, EventEmitter, ViewChild, ElementRef } from '@angular/core';

import { SvgIconsService } from '../../../../services/svg.icons.service';
import { RouterLink } from '@angular/router';

import { TranslatePipe } from '../../../../i18n/translate-pipe';

import { ClickOutsideDirective } from '../../../../directives/click-outside.directive';
import { EscapeCloseDirective } from '../../../../directives/escape-close.directive';
import { AutoFocusDirective } from '../../../../directives/auto-focus.directive';
import { RovingFocusDirective } from '../../../../directives/roving-focus.directive';

import type { PostMode } from '../../../../interfaces/post-mode';

@Component({
  selector: 'app-post-settings-dropdown',
  imports: [RouterLink, ClickOutsideDirective, EscapeCloseDirective, AutoFocusDirective, RovingFocusDirective, TranslatePipe],
  templateUrl: './post-settings-dropdown.html',
  styleUrl: './post-settings-dropdown.scss',
})
export class PostSettingsDropdown {
  @Output() readonly modeChange = new EventEmitter<PostMode>();
  @Output() readonly deletePost = new EventEmitter<void>();

  public isPostSettingsDropdownOpen = false;
  public isPostSettingsDropdownAnimating = false;

  constructor(public readonly svgIconsService: SvgIconsService) {}

  /**
   * Toggle Settings Dropdown
   */
  public toggleSettingsDropdown(): void {
    if (this.isPostSettingsDropdownOpen) {
      this.isPostSettingsDropdownAnimating = false;
    } else {
      this.isPostSettingsDropdownOpen = true;
      requestAnimationFrame(() => (this.isPostSettingsDropdownAnimating = true));
    }
  }

  /**
   * Handle animation end events
   *
   * @param event
   */
  public onAnimationEnd(event: AnimationEvent): void {
    if (event.animationName.endsWith('animated-out') && this.isPostSettingsDropdownOpen) {
      this.isPostSettingsDropdownOpen = false;
    }
  }

  /**
   * Switch mode and emit mode change event
   *
   * @param mode
   */
  public switchMode(mode: PostMode): void {
    this.modeChange.emit(mode);
  }

  /**
   * Emit delete post event
   */
  public onDeletePost(): void {
    this.deletePost.emit();
  }

  /**
   * Close settings dropdown
   */
  public closeSettingsDropdown(): void {
    this.isPostSettingsDropdownAnimating = false;
  }

  @ViewChild('triggerButton') private triggerButton?: ElementRef<HTMLButtonElement>;

  public focusTrigger(): void {
    this.triggerButton?.nativeElement.focus();
  }
}
