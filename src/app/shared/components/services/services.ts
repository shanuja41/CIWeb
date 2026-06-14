import { Component } from '@angular/core';
import {
  LucideAngularModule,
  Code2,
  Cloud,
  ShieldCheck,
  ChartNoAxesCombined,
  Settings,
  Smartphone
} from 'lucide-angular';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class Services {
  readonly Code2 = Code2;
  readonly Cloud = Cloud;
  readonly ShieldCheck = ShieldCheck;
  readonly ChartNoAxesCombined = ChartNoAxesCombined;
  readonly Settings = Settings;
  readonly Smartphone = Smartphone;
}