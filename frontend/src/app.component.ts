import { Component } from "@angular/core";
import { RouterLink, RouterLinkActive, RouterOutlet, type Routes } from "@angular/router";

import SignInScreen from "@/screens/sign-in.component";
import PasswordResetScreen from "@/screens/password-reset.component";
import EventsScreen from "@/screens/events.component";
import EventGuestsScreen from "@/screens/event-guests.component";
import RsvpScreen from "@/screens/rsvp.component";
import CancelRsvpScreen from "@/screens/cancel-rsvp.component";

/** The app's menu, drawn around every screen except the ones routed outside it. */
@Component({
  selector: "app-shell",
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <div class="flex min-h-screen">
      <aside
        class="w-56 shrink-0 border-r p-4"
        style="background-color: var(--brand-surface); border-color: var(--brand-border)"
      >
        <p class="mb-4 px-3 text-sm font-semibold" style="font-family: var(--brand-font-heading)">
          rsvp angular springboot
        </p>
        <nav aria-label="App menu" class="flex flex-col gap-1">
          <a
            routerLink="/password-reset"
            routerLinkActive
            #link0="routerLinkActive"
            [class]="linkClass(link0.isActive)"
          >
            Password reset
          </a>
          <a
            routerLink="/events"
            routerLinkActive
            #link1="routerLinkActive"
            [class]="linkClass(link1.isActive)"
          >
            My events
          </a>
          <a
            routerLink="/event-guests"
            routerLinkActive
            #link2="routerLinkActive"
            [class]="linkClass(link2.isActive)"
          >
            Event guest list
          </a>
          <a
            routerLink="/rsvp"
            routerLinkActive
            #link3="routerLinkActive"
            [class]="linkClass(link3.isActive)"
          >
            Public RSVP
          </a>
          <a
            routerLink="/cancel-rsvp"
            routerLinkActive
            #link4="routerLinkActive"
            [class]="linkClass(link4.isActive)"
          >
            Cancel my RSVP
          </a>
        </nav>
      </aside>
      <main class="flex-1 overflow-auto">
        <router-outlet />
      </main>
    </div>
  `,
})
export class AppShellComponent {
  protected linkClass(active: boolean): string {
    return [
      "flex items-center gap-2 rounded-[var(--brand-radius)] px-3 py-2 text-sm font-medium transition-colors",
      active ? "bg-[var(--brand-hover)] text-[var(--brand-fg)]" : "text-[var(--brand-fg-muted)]",
    ].join(" ");
  }
}

// Screens shown before sign-in, or hidden from the menu, are routed outside it.
export const routes: Routes = [
  { path: "sign-in", component: SignInScreen },
  {
    path: "",
    component: AppShellComponent,
    children: [
      { path: "password-reset", component: PasswordResetScreen },
      { path: "events", component: EventsScreen },
      { path: "event-guests", component: EventGuestsScreen },
      { path: "rsvp", component: RsvpScreen },
      { path: "cancel-rsvp", component: CancelRsvpScreen },
    ],
  },
  { path: "**", redirectTo: "/sign-in" },
];

@Component({
  selector: "app-root",
  imports: [RouterOutlet],
  template: `<router-outlet />`,
})
export class AppComponent {}
