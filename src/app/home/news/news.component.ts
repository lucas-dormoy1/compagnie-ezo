import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatKnowMoreComponent } from '../../shared/mat-know-more/mat-know-more.component';
import {
  CarouselSlide,
  PhotoCarouselComponent,
} from '../../shared/photo-carousel/photo-carousel.component';

const photo = (id: string): string => `assets/home/${id}.JPG`;

@Component({
    selector: 'app-news',
    templateUrl: './news.component.html',
    styleUrls: ['./news.component.scss'],
    standalone: true,
    imports: [NgOptimizedImage, MatCardModule, MatKnowMoreComponent, PhotoCarouselComponent],
})
export class NewsComponent {
  public learnMoreAboutDuet: string = $localize`En savoir plus sur le duo`;
  public learnMoreAboutFilm: string = $localize`En savoir plus sur le film`;
  public playDocuTeaser = false;

  public tuningCarouselLabel: string = $localize`Photos de la performance Tuning in to the senses au Parcours de l'art à Avignon`;
  public tuningSlides: CarouselSlide[] = [
    { layout: 'landscapes', photos: [photo('00a96522-f339-49e8-98a6-1af301bd780c'), photo('6a79b96a-c4f5-460b-98d0-77aa647efae9')] },
    { layout: 'portraits', photos: [photo('3016f32a-9b09-48eb-a19f-845ff6affb2c'), photo('c5f60a98-c8d6-4fd0-8b28-96ad4225ddea')] },
    { layout: 'portraits', photos: [photo('215320e2-dc3c-47f3-be9b-9cff2a860feb'), photo('70fe6739-72e8-4e67-b87d-ba3cdd302649')] },
    { layout: 'landscapes', photos: [photo('47c47fa6-b462-4852-abec-8d6b14d04345'), photo('257d9fee-81d1-4b14-bb9e-090fa614bb7e')] },
    { layout: 'portraits', photos: [photo('5bd76f88-79c4-41b7-8798-b51c87736072'), photo('2b53dd97-738b-42db-962b-88c0277fa004')] },
    { layout: 'portraits', photos: [photo('99fad16a-e0bd-4e3c-9c8b-034a89bca80d'), photo('bef34829-b355-4349-9ede-90d04c4622d3')] },
  ];
}
