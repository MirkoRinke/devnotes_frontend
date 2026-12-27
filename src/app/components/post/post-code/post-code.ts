import { Component, Input, Output, OnChanges, SimpleChanges, ViewChild, ElementRef, EventEmitter } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import * as Prism from 'prismjs';
import { PrismLanguagePipe } from '../../../pipes/prism-language-pipe';

import { TranslatePipe } from '../../../i18n/translate-pipe';

import { SvgIconsService } from '../../../services/svg.icons.service';
import { getCssVariableValue } from '../../../utils/css-helper';

@Component({
  selector: 'app-post-code',
  imports: [PrismLanguagePipe, ReactiveFormsModule, TranslatePipe],
  templateUrl: './post-code.html',
  styleUrl: './post-code.scss',
})
export class PostCode implements OnChanges {
  @Input() control: FormControl | null = null;

  @Input() language: string | null = null;
  @Input() code: string | null = null;

  public isViewMode = true;
  private isFirstLoad = true;
  private returnFocusToCodeView = false;

  public isCopied = false;
  public copiedFailed = false;

  public isExpanded: boolean = false;

  private codeElement: ElementRef | null = null;
  private codeTextarea: ElementRef | null = null;

  private maxHeight: number | null = null;
  private minHeight: number = 0;

  @Output() readonly viewModeChange = new EventEmitter<void>();

  constructor(public readonly svgIconsService: SvgIconsService) {}

  /**
   * Detect changes in code or language and re-highlight if necessary
   *
   * @param changes
   */
  ngOnChanges(changes: SimpleChanges): void {
    if ((changes['code'] && !changes['code'].firstChange) || (changes['language'] && !changes['language'].firstChange)) {
      queueMicrotask(() => {
        this.highlight();
      });
    }
  }

  /**
   * Highlight code using Prism.js
   */
  private highlight(): void {
    if (this.codeElement?.nativeElement && this.code) {
      this.codeElement.nativeElement.textContent = this.code || '';
      Prism.highlightElement(this.codeElement.nativeElement);
    }
  }

  /**
   * Sets the reference to the code element and highlights it.
   *
   * @param content The ElementRef of the code element.
   *
   */
  @ViewChild('codeElement') set codeElementRef(content: ElementRef) {
    this.codeElement = content;
    if (content) {
      requestAnimationFrame(() => {
        if (this.control && this.isFirstLoad) {
          this.viewModeChange.emit();
          this.isFirstLoad = false;
        }
        if (this.returnFocusToCodeView) {
          this.returnFocusToCodeView = false;
          (content.nativeElement.closest('pre') as HTMLElement | null)?.focus({ preventScroll: true });
        }
        this.highlight();
      });
    }
  }

  /**
   * Sets the reference to the code textarea element and adjusts its height accordingly.
   *
   * @param content The ElementRef of the code textarea.
   */
  @ViewChild('codeTextarea') set content(content: ElementRef) {
    if (content) {
      this.codeTextarea = content;
      const style = getComputedStyle(content.nativeElement);
      this.maxHeight = getCssVariableValue(style, '--codeTextarea-max-height') || null;
      this.minHeight = getCssVariableValue(style, '--codeTextarea-min-height') || 0;
      this.adjustHeight();

      content.nativeElement.focus({
        preventScroll: true,
      });
    }
  }

  /**
   * Adjusts the height of the code textarea to fit its content.
   *
   * @returns
   */
  public adjustHeight(): void {
    const textarea = this.codeTextarea?.nativeElement as HTMLTextAreaElement;
    if (!textarea) return;

    textarea.style.height = 'auto';

    const maxHeight = this.isExpanded ? null : this.maxHeight;

    const border = textarea.offsetHeight - textarea.clientHeight;

    let target = textarea.scrollHeight + border;

    if (maxHeight) target = Math.min(target, maxHeight);
    target = Math.max(target, this.minHeight);

    textarea.style.height = Math.ceil(target) + 'px';
  }

  /**
   * Copy to the clipboard and show feedback on success or failure
   */
  public copyToClipboard(copy: string | null = ''): void {
    navigator.clipboard
      .writeText(copy || '')
      .then(() => {
        this.isCopied = true;
        setTimeout(() => (this.isCopied = false), 2000);
      })
      .catch((err) => {
        this.copiedFailed = true;
        setTimeout(() => (this.copiedFailed = false), 2000);
      });
  }

  /**
   * Toggle the expanded state of the code block
   */
  public toggleExpanded(): void {
    this.isExpanded = !this.isExpanded;
    this.adjustHeight();
  }

  /**
   * Sets the view mode of the component, which determines whether the code is displayed in a read-only format or an editable textarea.
   *
   * @param mode
   */
  public setViewMode(mode: boolean): void {
    this.isViewMode = mode;
    this.viewModeChange.emit();
  }

  /**
   * Cancels editing (triggered by Escape) and returns focus to the code view, since switching back to view mode destroys the textarea and would otherwise lose focus.
   */
  public cancelEdit(): void {
    this.returnFocusToCodeView = true;
    this.setViewMode(true);
  }
}
