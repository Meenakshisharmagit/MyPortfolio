
import { Component } from '@angular/core';

import { Navbar } from './components/navbar/navbar';
import { Home } from './components/home/home';
import { Footer } from './components/footer/footer';
import { About } from './components/about/about';
import { Skills } from './components/skills/skills';
import { Experience } from './components/experience/experience';
import { Projects } from './components/projects/projects';
import { Education } from './components/education/education';
import { Certifications } from './components/certifications/certifications';
import { Contact } from './components/contact/contact';

@Component({
  selector: 'app-root',
  standalone: true,

  imports: [
    Navbar,
    Home,
    About,
    Skills,
    Experience,
    Projects,
    Education,
    Certifications,
    Contact,
     Footer
  ],

  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
