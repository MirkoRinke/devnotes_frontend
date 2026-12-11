import { Component, Input, Output, EventEmitter } from '@angular/core';

import type { PostInterface } from '../../../../interfaces/post';

import { LocalDatePipe } from '../../../../pipes/local-date-pipe';
import { TranslatePipe } from '../../../../i18n/translate-pipe';

import { ClickOutsideDirective } from '../../../../directives/click-outside.directive';
import { EscapeCloseDirective } from '../../../../directives/escape-close.directive';
import { AutoFocusDirective } from '../../../../directives/auto-focus.directive';
import { RovingFocusDirective } from '../../../../directives/roving-focus.directive';

import { DateFormatterService } from '../../../../services/date.formatter.service';
import { SvgIconsService } from '../../../../services/svg.icons.service';

@Component({
  selector: 'app-post-version-dropdown',
  imports: [LocalDatePipe, ClickOutsideDirective, EscapeCloseDirective, AutoFocusDirective, RovingFocusDirective, TranslatePipe],
  templateUrl: './post-version-dropdown.html',
  styleUrl: './post-version-dropdown.scss',
})
export class PostVersionDropdown {
  @Input() post: PostInterface | null = null;

  @Output() readonly versionSelected = new EventEmitter<number>();

  public showDropdownValues = false;
  public showDropdownAnimation = false;

  public postVersionsValues: Array<{ label: string; value: number }> = [];

  constructor(
    private readonly dateFormatterService: DateFormatterService,
    public readonly svgIconsService: SvgIconsService,
  ) {}

  ngOnInit(): void {
    if (this.post) {
      this.createPostVersionsValues(this.post);
    }
  }

  /**
   * Toggle post version dropdown
   */
  public togglePostVersionDropdown(): void {
    if (this.postVersionsValues.length <= 1) {
      return;
    }

    if (this.showDropdownValues) {
      this.showDropdownAnimation = false;
    } else {
      this.showDropdownValues = true;
      requestAnimationFrame(() => (this.showDropdownAnimation = true));
    }
  }

  /**
   * Handle animation end events
   *
   * @param event
   */
  public onAnimationEnd(event: AnimationEvent): void {
    if (event.animationName.endsWith('animated-out')) {
      this.showDropdownValues = false;
    }
  }

  /**
   * Create post versions values for selector
   */
  private createPostVersionsValues(post: PostInterface): void {
    this.postVersionsValues = [{ label: this.dateFormatterService.toLocaleString(post.updated_at), value: -1 }];
    if (post.history && post.history.length > 0) {
      post.history.forEach((version, index) => {
        const label = `${this.dateFormatterService.toLocaleString(version.updated_at)}`;
        this.postVersionsValues.push({ label, value: index });
      });
    }
  }

  /**
   * Select post version
   * @param value
   */
  public selectPostVersion(value: number): void {
    this.versionSelected.emit(value);
  }
}
