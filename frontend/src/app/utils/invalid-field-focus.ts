import { ElementRef, Injector, afterNextRender, inject } from '@angular/core';

export function injectInvalidFieldFocus(): () => void {
  const host = inject<ElementRef<HTMLElement>>(ElementRef);
  const injector = inject(Injector);
  return () => {
    afterNextRender(() => host.nativeElement.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(), { injector });
  };
}
