import { Component } from '@angular/core';
import { Navbar } from '../../shared/components/navbar/navbar';
import { Hero } from '../../shared/components/hero/hero';
import { Services } from '../../shared/components/services/services';
import { About } from '../../shared/components/about/about';
import { Stats } from '../../shared/components/stats/stats';
import { Cta } from '../../shared/components/cta/cta';
import { Footer } from '../../shared/components/footer/footer';
import { Portfolio } from '../../shared/components/portfolio/portfolio';
import { Features } from '../../shared/components/features/features';
import { Contact } from '../../shared/components/contact/contact';

@Component({
  selector: 'app-home',
  imports: [
    Navbar,
    Hero,
    Services,
    About,
    Stats,
    Cta,
     Portfolio,
    Features,
    Footer,
    Contact
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {}