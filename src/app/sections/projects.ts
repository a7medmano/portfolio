import { Tx } from '../directives/tx';
import { Component, inject } from '@angular/core';
import { SplitHead } from '../directives/split-head';
import { Pshot } from '../directives/pshot';
import { PROJECTS } from '../data/projects.data';
import { LangService } from '../services/lang.service';
import { ProjectDialogService } from '../services/project-dialog.service';

@Component({
  selector: 'section[app-projects]',
  imports: [SplitHead, Pshot, Tx],
  templateUrl: './projects.html',
})
export class Projects {
  protected readonly projects = PROJECTS;
  protected readonly details = inject(ProjectDialogService);
  protected readonly lang = inject(LangService);
}
