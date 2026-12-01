import { Component, Output, EventEmitter } from '@angular/core';

import { SvgIconsService } from '../../../../services/svg.icons.service';
import { RouterLink } from '@angular/router';

import { ClickOutsideDirective } from '../../../../directives/click-outside.directive';
import { EscapeCloseDirective } from '../../../../directives/escape-close.directive';
import { AutoFocusDirective } from '../../../../directives/auto-focus.directive';
import { RovingFocusDirective } from '../../../../directives/roving-focus.directive';

import type { PostMode } from '../../../../interfaces/post-mode';

@Component({
  selector: 'app-post-settings-dropdown',
  imports: [RouterLink, ClickOutsideDirective, EscapeCloseDirective, AutoFocusDirective, RovingFocusDirective],
  templateUrl: './post-settings-dropdown.html',
  styleUrl: './post-settings-dropdown.scss',
})
export class PostSettingsDropdown {
  @Output() modeChange = new EventEmitter<PostMode>();
  @Output() deletePost = new EventEmitter<void>();

  isPostSettingsDropdownOpen = false;
  isPostSettingsDropdownAnimating = false;

  constructor(public svgIconsService: SvgIconsService) {}

  /**
   * Toggle Settings Dropdown
   */
  toggleSettingsDropdown() {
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
  onAnimationEnd(event: AnimationEvent) {
    if (event.animationName.endsWith('animated-out') && this.isPostSettingsDropdownOpen) {
      this.isPostSettingsDropdownOpen = false;
    }
  }

  /**
   * Switch mode and emit mode change event
   *
   * @param mode
   */
  switchMode(mode: PostMode) {
    this.modeChange.emit(mode);
  }

  /**
   * Emit delete post event
   */
  onDeletePost() {
    this.deletePost.emit();
  }

  /**
   * Close settings dropdown
   */
  closeSettingsDropdown() {
    this.isPostSettingsDropdownAnimating = false;
  }
}
