import { Component } from '@angular/core';
import {
  LucideAngularModule,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Linkedin,
  ArrowRight
} from 'lucide-angular';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  readonly Phone = Phone;
  readonly Mail = Mail;
  readonly Facebook = Facebook;
  readonly Instagram = Instagram;
  readonly Linkedin = Linkedin;
  readonly ArrowRight = ArrowRight;
}