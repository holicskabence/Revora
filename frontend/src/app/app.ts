import { Component, DOCUMENT, Injector, afterNextRender, computed, effect, inject, signal, untracked } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Event, NavigationCancel, NavigationEnd, NavigationError, Router, RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { filter, map, take } from 'rxjs';
import { SplashComponent } from './components/layout/splash/splash.component';

const INTRO_ATTRIBUTE = 'data-intro';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SplashComponent],
  templateUrl: './app.html',
})
export class App {
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  private readonly translate = inject(TranslateService);
  private readonly firstNavigationDone = toSignal(
    inject(Router).events.pipe(
      filter(isNavigationDone),
      take(1),
      map(() => true),
    ),
    { initialValue: false },
  );
  protected readonly introPlayed = signal(false);
  protected readonly appShown = signal(false);
  private readonly appReady = computed(() => this.introPlayed() && this.firstNavigationDone() && !this.translate.isLoading());

  constructor() {
    effect(() => {
      if (this.appReady() && !untracked(this.appShown)) {
        untracked(() => this.showApp());
      }
    });
  }

  private showApp(): void {
    if (!this.document.startViewTransition) {
      this.appShown.set(true);
      return;
    }

    const root = this.document.documentElement;
    root.setAttribute(INTRO_ATTRIBUTE, '');
    const transition = this.document.startViewTransition(() => this.renderApp());
    transition.finished.finally(() => root.removeAttribute(INTRO_ATTRIBUTE));
  }

  private renderApp(): Promise<void> {
    return new Promise(resolve => {
      this.appShown.set(true);
      afterNextRender(() => resolve(), { injector: this.injector });
    });
  }
}

function isNavigationDone(event: Event): boolean {
  return event instanceof NavigationEnd || event instanceof NavigationCancel || event instanceof NavigationError;
}
