import { Directive, signal } from '@angular/core';
import { MAX_TILT_DEGREES, NO_TILT, Tilt, tiltFromPointer } from '../../../utils/tilt';

@Directive({
  selector: '[appTilt]',
  host: {
    '(pointermove)': 'follow($event)',
    '(pointerleave)': 'reset()',
    '[class.tilting]': 'tilting()',
    '[style.--tilt-x]': 'tilt().rotateX + "deg"',
    '[style.--tilt-y]': 'tilt().rotateY + "deg"',
    '[style.--glare-x]': 'tilt().glareX + "%"',
    '[style.--glare-y]': 'tilt().glareY + "%"',
  },
})
export class TiltDirective {
  protected readonly tilt = signal<Tilt>(NO_TILT);
  protected readonly tilting = signal(false);

  protected follow(event: PointerEvent): void {
    if (event.pointerType !== 'mouse') {
      return;
    }

    const bounds = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    this.tilt.set(tiltFromPointer(x, y, MAX_TILT_DEGREES));
    this.tilting.set(true);
  }

  protected reset(): void {
    this.tilt.set(NO_TILT);
    this.tilting.set(false);
  }
}
