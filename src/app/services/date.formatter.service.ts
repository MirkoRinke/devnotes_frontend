import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DateFormatterService {
  private readonly dateOptions: Intl.DateTimeFormatOptions = {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  };

  private readonly timeOptions: Intl.DateTimeFormatOptions = {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  };

  private readonly dateTimeOptions: Intl.DateTimeFormatOptions = {
    ...this.dateOptions,
    ...this.timeOptions,
  };

  /**
   * Parses a date string or Date object into a Date instance.
   *
   * @param value
   * @returns
   */
  private parseDate(value: string | Date | undefined): Date | null {
    if (!value) {
      return null;
    }

    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  /**
   * Converts a date string or Date object to a locale string.
   *
   * @param dateString
   * @returns
   */
  toLocaleString(dateString: string | Date | undefined): string {
    return this.parseDate(dateString)?.toLocaleString(undefined, this.dateTimeOptions) ?? '';
  }

  /**
   * Converts a date string or Date object to a locale date string.
   *
   * @param dateString
   * @returns
   */
  toLocaleDateString(dateString: string | Date | undefined): string {
    return this.parseDate(dateString)?.toLocaleDateString(undefined, this.dateOptions) ?? '';
  }

  /**
   * Converts a date string or Date object to a locale time string.
   *
   * @param dateString
   * @returns
   */
  toLocaleTimeString(dateString: string | Date | undefined): string {
    return this.parseDate(dateString)?.toLocaleTimeString(undefined, this.timeOptions) ?? '';
  }
}
