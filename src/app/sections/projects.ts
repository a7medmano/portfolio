import { Component, inject } from '@angular/core';
import { ArText, ArAria, ArAlt } from '../directives/i18n.directives';
import { SplitHead } from '../directives/split-head';
import { Pshot } from '../directives/pshot';
import { PROJECTS } from '../data/projects.data';
import { ProjectDialogService } from '../services/project-dialog.service';

@Component({
  selector: 'section[app-projects]',
  imports: [SplitHead, ArText, ArAria, ArAlt, Pshot],
  templateUrl: './projects.html',
})
export class Projects {
  protected readonly projects = PROJECTS;
  protected readonly details = inject(ProjectDialogService);
}
