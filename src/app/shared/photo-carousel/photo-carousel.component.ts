import { Component, ElementRef, Input, OnDestroy, ViewChild } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

/**
 * Une slide garde toujours le même format quasi carré :
 * - `portraits` : deux photos verticales côte à côte
 * - `landscapes` : deux photos horizontales l'une au-dessus de l'autre
 */
export interface CarouselSlide {
  layout: 'portraits' | 'landscapes';
  photos: [string, string];
}

let nextId = 0;

@Component({
  selector: 'app-photo-carousel',
  templateUrl: './photo-carousel.component.html',
  styleUrls: ['./photo-carousel.component.scss'],
  standalone: true,
  imports: [NgOptimizedImage],
  host: {
    role: 'region',
    'aria-roledescription': 'carousel',
    '[attr.aria-label]': 'label',
  },
})
export class PhotoCarouselComponent implements OnDestroy {
  @Input({ required: true })
  public slides: CarouselSlide[] = [];

  /** Libellé du carousel pour les lecteurs d'écran (les images elles-mêmes sont décoratives). */
  @Input()
  public label: string = '';

  @ViewChild('track', { static: true })
  private track!: ElementRef<HTMLElement>;

  public readonly trackId = `photo-carousel-track-${nextId++}`;
  public current = 0;

  /** Vrai pendant un défilement déclenché par les boutons : `current` vaut alors la cible, pas la position. */
  private navigating = false;
  private scrollEndTimer?: ReturnType<typeof setTimeout>;

  public onScroll(): void {
    if (!this.navigating) {
      this.current = this.indexFromPosition();
    }
    // `scrollend` n'est pas supporté partout (Safari) : on détecte la fin du défilement par inactivité.
    clearTimeout(this.scrollEndTimer);
    this.scrollEndTimer = setTimeout(() => {
      this.navigating = false;
      this.current = this.indexFromPosition();
    }, 150);
  }

  public goTo(index: number): void {
    const count = this.slides.length;
    if (!count) {
      return;
    }
    const target = (index + count) % count;
    const wraps = Math.abs(target - this.current) > 1;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.navigating = true;
    this.current = target;

    const el = this.track.nativeElement;
    el.scrollTo({
      left: target * el.clientWidth * this.direction(),
      behavior: wraps || reducedMotion ? 'instant' : 'smooth',
    });
  }

  public dotLabel(index: number): string {
    return $localize`Afficher les photos ${index + 1}:INDEX: sur ${this.slides.length}:TOTAL:`;
  }

  public ngOnDestroy(): void {
    clearTimeout(this.scrollEndTimer);
  }

  private indexFromPosition(): number {
    const el = this.track.nativeElement;
    // En RTL, scrollLeft est négatif
    return Math.round(Math.abs(el.scrollLeft) / el.clientWidth);
  }

  private direction(): number {
    return getComputedStyle(this.track.nativeElement).direction === 'rtl' ? -1 : 1;
  }
}
