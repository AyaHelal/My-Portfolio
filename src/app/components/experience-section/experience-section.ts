import { Component } from '@angular/core';
import { LucideBriefcaseBusiness, LucideMapPin } from '@lucide/angular';
import { experiences } from '../../data/portfolio.content';
import { AnimateOnScroll } from '../../shared/animate-on-scroll';

@Component({
  selector: 'app-experience-section',
  imports: [LucideBriefcaseBusiness, LucideMapPin, AnimateOnScroll],
  templateUrl: './experience-section.html',
  styleUrl: './experience-section.css',
})
export class ExperienceSection {
  readonly experiences = experiences;
}
