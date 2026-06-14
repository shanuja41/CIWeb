import { Component } from '@angular/core';
import { LucideAngularModule, CircleCheckBig } from 'lucide-angular';
import {
  trigger,
  transition,
  style,
  animate,
} from '@angular/animations';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
  animations: [
    trigger('slideLeft', [
      transition(':enter', [
        style({
          opacity: 0,
          transform: 'translateX(-80px)',
        }),
        animate(
          '900ms ease-out',
          style({
            opacity: 1,
            transform: 'translateX(0)',
          })
        ),
      ]),
    ]),

    trigger('slideRight', [
      transition(':enter', [
        style({
          opacity: 0,
          transform: 'translateX(80px)',
        }),
        animate(
          '900ms 200ms ease-out',
          style({
            opacity: 1,
            transform: 'translateX(0)',
          })
        ),
      ]),
    ]),

    trigger('fadeUp', [
      transition(':enter', [
        style({
          opacity: 0,
          transform: 'translateY(40px)',
        }),
        animate(
          '700ms ease-out',
          style({
            opacity: 1,
            transform: 'translateY(0)',
          })
        ),
      ]),
    ]),
  ],
})
export class About {
  readonly CircleCheckBig = CircleCheckBig;
}