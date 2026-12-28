export interface PostDeleteMessagesInterface {
  title: string;
  message: string;
  confirmationMessage: string;
  confirmationMessageWithLength: string;
  confirmationPlaceholder: string;
  confirmationMatched: string;
  confirmationMismatch: string;
  deleteButton: string;
  cancelButton: string;
  errorMessage: string;
  ariaLabel: {
    close: string;
    confirmationInput: string;
  };
}
