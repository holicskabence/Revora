import { Component, input, output, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ACCEPTED_IMAGE_TYPES, ImageFileError, MAX_IMAGE_MEGABYTES, imageFileError, readAsDataUrl } from '../../../utils/image-file';
import { ButtonComponent } from '../button/button.component';

let nextUploadId = 0;

type ImageUploadError = ImageFileError | 'read';

@Component({
  selector: 'app-image-upload',
  imports: [TranslatePipe, ButtonComponent],
  template: `
    <ng-content />
    <div class="controls">
      <div class="buttons">
        <button appButton type="button" size="sm" [attr.aria-describedby]="messageId" (click)="fileInput.click()">
          {{ uploadLabel() }}
        </button>
        @if (imageUrl()) {
          <button appButton type="button" size="sm" variant="ghost" (click)="remove()">{{ 'imageUpload.remove' | translate }}</button>
        }
      </div>
      @if (error(); as code) {
        <p class="message error" role="alert" [id]="messageId">
          {{ 'imageUpload.errors.' + code | translate: { megabytes: maxMegabytes } }}
        </p>
      } @else {
        <p class="message" [id]="messageId">{{ 'imageUpload.hint' | translate: { megabytes: maxMegabytes } }}</p>
      }
      <input
        #fileInput
        class="visually-hidden"
        type="file"
        tabindex="-1"
        aria-hidden="true"
        [accept]="acceptedTypes"
        (change)="select(fileInput)"
      />
    </div>
  `,
  styleUrl: './image-upload.component.css',
})
export class ImageUploadComponent {
  readonly uploadLabel = input.required<string>();
  readonly imageUrl = input<string | null>(null);
  readonly imageChange = output<string | null>();

  protected readonly messageId = `image-upload-${nextUploadId++}-message`;
  protected readonly acceptedTypes = ACCEPTED_IMAGE_TYPES.join(',');
  protected readonly maxMegabytes = MAX_IMAGE_MEGABYTES;
  protected readonly error = signal<ImageUploadError | null>(null);

  protected async select(fileInput: HTMLInputElement): Promise<void> {
    const file = fileInput.files?.item(0);
    fileInput.value = '';
    if (!file) {
      return;
    }
    const error = imageFileError(file);
    this.error.set(error);
    if (error) {
      return;
    }
    try {
      this.imageChange.emit(await readAsDataUrl(file));
    } catch {
      this.error.set('read');
    }
  }

  protected remove(): void {
    this.error.set(null);
    this.imageChange.emit(null);
  }
}
