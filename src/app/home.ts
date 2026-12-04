import { Component, afterNextRender, inject } from '@angular/core';
import { About } from './sections/about';
import { Assistant } from './sections/assistant';
import { Band } from './sections/band';
import { Contact } from './sections/contact';
import { Cta } from './sections/cta';
import { Experience } from './sections/experience';
import { Footer } from './sections/footer';
import { Header } from './sections/header';
import { Hero } from './sections/hero';
import { ProjectDialog } from './sections/project-dialog';
import { Projects } from './sections/projects';
import { Services } from './sections/services';
import { Stack } from './sections/stack';
import { Testimonials } from './sections/testimonials';
import { ChromeService } from './fx/chrome.service';
import { GsapService } from './fx/gsap.service';
import { MotionService } from './fx/motion.service';
import { initAbout3d } from './three/about3d';
import { initFigure3d } from './three/figure3d';

/** The one page. Section order and markup match the original site exactly. */
@Component({
  selector: 'app-home',
  imports: [
    Header,
    Hero,
    Services,
    Band,
    Experience,
    Projects,
    Testimonials,
    Cta,
    About,
    Stack,
    Contact,
    Footer,
    ProjectDialog,
    Assistant,
  ],
  templateUrl: './home.html',
})
export class Home {
  private readonly chrome = inject(ChromeService);
  private readonly motion = inject(MotionService);
  private readonly gsap = inject(GsapService);

  constructor() {
    afterNextRender(() => {
      this.chrome.init();
      this.motion.init();
      void this.gsap.init();
      initFigure3d();
      initAbout3d();
    });
  }
}
