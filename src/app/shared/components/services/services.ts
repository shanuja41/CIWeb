import {
  Component,
  HostListener,
  Inject,
  PLATFORM_ID,
  AfterViewInit,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

import {
  LucideAngularModule,
  Code2,
  Cloud,
  ShieldCheck,
  ChartNoAxesCombined,
  Settings,
  Smartphone,
} from 'lucide-angular';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services implements AfterViewInit {
  readonly Code2 = Code2;
  readonly Cloud = Cloud;
  readonly ShieldCheck = ShieldCheck;
  readonly ChartNoAxesCombined = ChartNoAxesCombined;
  readonly Settings = Settings;
  readonly Smartphone = Smartphone;

  isVisible = false;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  @HostListener('window:scroll')
  onWindowScroll() {
    if (!isPlatformBrowser(this.platformId)) return;

    const section = document.getElementById('services');

    if (section && section.getBoundingClientRect().top < window.innerHeight - 150) {
      this.isVisible = true;
    }
  }

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => this.onWindowScroll());
    }
  }
}