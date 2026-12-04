import { RenderMode, ServerRoute } from '@angular/ssr';

/** The single page is prerendered at build time; nothing runs on a server at request time. */
export const serverRoutes: ServerRoute[] = [{ path: '**', renderMode: RenderMode.Prerender }];
