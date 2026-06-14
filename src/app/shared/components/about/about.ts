import { Component } from '@angular/core';
import { LucideAngularModule, CircleCheckBig } from 'lucide-angular';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {
  readonly CircleCheckBig = CircleCheckBig;
}