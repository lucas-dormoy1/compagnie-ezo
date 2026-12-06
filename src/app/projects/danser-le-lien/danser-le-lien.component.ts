import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { SupportersComponent } from '../../shared/supporters/supporters.component';

@Component({
    selector: 'app-danser-le-lien',
    templateUrl: './danser-le-lien.component.html',
    styleUrls: ['./danser-le-lien.component.scss'],
    standalone: true,
    imports: [NgOptimizedImage, SupportersComponent],
})
export class DanserLeLienComponent {
  public playTeaser = false;
}
