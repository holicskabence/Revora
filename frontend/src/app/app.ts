import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Event, NavigationCancel, NavigationEnd, NavigationError, Router, RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { filter, map, take } from 'rxjs';
import { SplashComponent } from './components/layout/splash/splash.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SplashComponent],
  templateUrl: './app.html',
})
export class App {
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
  protected readonly ready = computed(() => this.introPlayed() && this.firstNavigationDone() && !this.translate.isLoading());
}

function isNavigationDone(event: Event): boolean {
  return event instanceof NavigationEnd || event instanceof NavigationCancel || event instanceof NavigationError;
}
