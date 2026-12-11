// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.

import { Component, signal, computed } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<div class="min-h-screen w-full" [style.background-color]="brand.backgroundColor" [style.color]="brand.primaryColor" [style.font-family]="brand.fontBody">
  <div class="mx-auto w-full max-w-[920px] px-[20px] py-[28px]">

    <div class="flex flex-wrap items-center justify-between gap-[10px] text-[13px]">
      <span class="tracking-wide">rsvp angular springboot</span>
      <span class="rounded-full border px-[14px] py-[4px]" [style.border-color]="line" [style.color]="muted">Public invitation link</span>
    </div>

    <header class="mt-[28px] max-w-[420px]">
      <h1 class="text-[30px] leading-[1.15]" [style.font-family]="brand.fontHeading">{{ ev.name }}</h1>
      <p class="mt-[10px] text-[16px] leading-[1.5]" [style.color]="muted">
        Hosted by {{ ev.host }}. Add your name below, no account needed.
      </p>
    </header>

    @if (page() === 'loading') {
      <div class="mt-[28px] grid gap-[28px] lg:grid-cols-2" aria-busy="true">
        <div class="rounded-[28px] border p-[20px]" [style.border-color]="line" [style.background-color]="surface">
          <div class="h-[14px] w-[120px] animate-pulse rounded-full" [style.background-color]="tickEmpty"></div>
          <div class="mt-[18px] space-y-[14px]">
            <div class="h-[14px] w-[80%] animate-pulse rounded-full" [style.background-color]="tickEmpty"></div>
            <div class="h-[14px] w-[65%] animate-pulse rounded-full" [style.background-color]="tickEmpty"></div>
            <div class="h-[14px] w-[72%] animate-pulse rounded-full" [style.background-color]="tickEmpty"></div>
          </div>
        </div>
        <div class="rounded-[28px] border p-[20px]" [style.border-color]="line" [style.background-color]="surface">
          <div class="h-[26px] w-[160px] animate-pulse rounded-full" [style.background-color]="tickEmpty"></div>
          <div class="mt-[20px] h-[44px] w-full animate-pulse rounded-full" [style.background-color]="tickEmpty"></div>
          <div class="mt-[14px] h-[44px] w-full animate-pulse rounded-full" [style.background-color]="tickEmpty"></div>
        </div>
      </div>
      <p class="mt-[14px] text-[13px]" [style.color]="muted">Fetching this event from the server.</p>
    }

    @else if (page() === 'unavailable') {
      <div class="mt-[28px] max-w-[420px] rounded-[28px] border p-[20px]" [style.border-color]="line" [style.background-color]="surface">
        <ui-empty
          title="This invitation is no longer live"
          description="The organiser deleted this event, so the link stopped accepting RSVPs. Ask whoever sent it to you for a new link.">
        </ui-empty>
      </div>
    }

    @else if (page() === 'error') {
      <div class="mt-[28px] max-w-[420px] rounded-[28px] border p-[20px]" [style.border-color]="line" [style.background-color]="surface">
        <h2 class="flex items-center gap-[10px] text-[16px] font-semibold">
          <ui-icon name="AlertCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>
          The event details did not load
        </h2>
        <p class="mt-[10px] text-[15px] leading-[1.5]" [style.color]="muted">
          The server dropped the connection before it sent the date and the number of spots left. Anything you typed is still on this page.
        </p>
        <button uiButton type="button" (click)="retry()"
          class="mt-[18px] min-h-[44px] rounded-full px-[20px] text-[15px] focus-visible:outline-2 focus-visible:outline-offset-2"
          [style.background-color]="brand.accentColor" [style.color]="brand.backgroundColor" [style.outline-color]="brand.primaryColor">
          Load the event again
        </button>
      </div>
    }

    @else {
      <div class="mt-[28px] grid gap-[28px] lg:grid-cols-2">

        <section class="rounded-[28px] border p-[20px]" [style.border-color]="line" [style.background-color]="surface">
          <h2 class="text-[16px] font-semibold">Event details</h2>

          <dl class="mt-[18px] space-y-[14px] text-[15px]">
            <div class="flex gap-[10px]">
              <ui-icon name="Calendar" class="mt-[4px] h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
              <div><dt class="text-[13px]" [style.color]="muted">Date</dt><dd class="leading-[1.5]">{{ ev.date }}</dd></div>
            </div>
            <div class="flex gap-[10px]">
              <ui-icon name="Clock" class="mt-[4px] h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
              <div><dt class="text-[13px]" [style.color]="muted">Time</dt><dd class="leading-[1.5]">{{ ev.time }}</dd></div>
            </div>
            <div class="flex gap-[10px]">
              <ui-icon name="Home" class="mt-[4px] h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
              <div><dt class="text-[13px]" [style.color]="muted">Place</dt><dd class="leading-[1.5]">{{ ev.place }}</dd></div>
            </div>
          </dl>

          <hr uiSeparator class="my-[20px]" [style.border-color]="line" />

          <h3 class="text-[13px]" [style.color]="muted">Spots</h3>
          <p class="mt-[4px] text-[16px]" style="font-variant-numeric: tabular-nums;">
            <strong>{{ confirmed() }}</strong> of {{ ev.maxGuests }} taken.
            @if (remaining() > 0) { <span>{{ remaining() }} still open.</span> }
            @else { <span [style.color]="brand.accentColor">None left.</span> }
          </p>

          <ul class="mt-[10px] flex flex-wrap gap-[4px]" aria-hidden="true">
            @for (s of seats(); track s.i) {
              <li class="h-[18px] w-[4px] rounded-full"
                  [style.background-color]="s.taken ? brand.primaryColor : tickEmpty"
                  [style.transition]="'background-color ' + motionMs + 'ms cubic-bezier(0.5, 0, 0.1, 1)'"></li>
            }
          </ul>

          <div class="mt-[20px] flex items-center gap-[10px]">
            <ul class="flex -space-x-[10px]">
              @for (g of going; track g.n) {
                <li><ui-avatar [name]="g.n" class="h-8 w-8"></ui-avatar></li>
              }
            </ul>
            <p class="text-[13px] leading-[1.4]" [style.color]="muted">
              {{ going[0].n }}, {{ going[1].n }} and {{ confirmed() - 2 }} others are going
            </p>
          </div>
        </section>

        <section aria-live="polite" class="rounded-[28px] border p-[20px]" [style.border-color]="lineStrong" [style.background-color]="surface">

          @if (result() === 'confirmed' || result() === 'queued') {
            <div [style.opacity]="entered() ? '1' : '0'"
                 [style.transform]="entered() ? 'none' : 'translateY(10px)'"
                 [style.transition]="'opacity ' + motionMs + 'ms cubic-bezier(0.5, 0, 0.1, 1), transform ' + motionMs + 'ms cubic-bezier(0.5, 0, 0.1, 1)'">
              <h2 class="text-[26px] leading-[1.2]" [style.font-family]="brand.fontHeading">You are on the guest list</h2>
              <p class="mt-[10px] text-[15px] leading-[1.5]">
                {{ savedName() }}, your spot for {{ ev.name }} on {{ ev.date }} is saved.
              </p>

              @if (result() === 'confirmed') {
                <p class="mt-[18px] flex gap-[10px] rounded-[28px] border px-[14px] py-[10px] text-[14px] leading-[1.5]" [style.border-color]="line">
                  <ui-icon name="CheckCircle" class="mt-[4px] h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
                  <span>Confirmation sent to <strong>{{ savedEmail() }}</strong>. It carries the address and your cancellation link.</span>
                </p>
              } @else {
                <p class="mt-[18px] flex gap-[10px] rounded-[28px] border px-[14px] py-[10px] text-[14px] leading-[1.5]" [style.border-color]="lineStrong" [style.background-color]="accentSoft">
                  <ui-icon name="Clock" class="mt-[4px] h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
                  <span>Email queued. Our email provider is not answering right now, so the confirmation to {{ savedEmail() }} will arrive late. Your spot is saved either way.</span>
                </p>
              }

              <button uiButton type="button" (click)="navigate('cancel-rsvp')"
                class="mt-[20px] min-h-[44px] rounded-full border px-[20px] text-[15px] focus-visible:outline-2 focus-visible:outline-offset-2"
                [style.border-color]="lineStrong" [style.color]="brand.primaryColor" [style.background-color]="'transparent'" [style.outline-color]="brand.accentColor">
                Cancel my RSVP
              </button>
              <p class="mt-[10px] text-[13px] leading-[1.5]" [style.color]="muted">You can also cancel from the link in your email.</p>
            </div>
          }

          @else if (isFull()) {
            <h2 class="text-[26px] leading-[1.2]" [style.font-family]="brand.fontHeading">This event is full</h2>
            <p class="mt-[10px] text-[15px] leading-[1.5]" [style.color]="muted">
              All {{ ev.maxGuests }} spots for {{ ev.name }} are taken and there is no waitlist, so no RSVP can be recorded now.
            </p>
            <p class="mt-[14px] flex gap-[10px] rounded-[28px] border px-[14px] py-[10px] text-[14px] leading-[1.5]" [style.border-color]="line">
              <ui-icon name="Users" class="mt-[4px] h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
              <span>If a guest cancels, the spot opens again first come. Keep this link and try later.</span>
            </p>
          }

          @else {
            <h2 class="text-[26px] leading-[1.2]" [style.font-family]="brand.fontHeading">Save your spot</h2>
            <p class="mt-[4px] text-[14px]" [style.color]="muted">
              @if (remaining() === 1) { One spot left. } @else { {{ remaining() }} spots left. }
            </p>

            <form class="mt-[20px]" (ngSubmit)="submit()" novalidate>
              <div>
                <label uiLabel for="guest-name" class="text-[14px] font-semibold">Your name</label>
                <p id="name-help" class="mt-[4px] text-[13px]" [style.color]="muted">How it should read on the guest list.</p>
                <input uiInput id="guest-name" type="text" autocomplete="name"
                  class="mt-[10px] min-h-[44px] w-full rounded-full border bg-transparent px-[18px] text-[16px] focus-visible:outline-2 focus-visible:outline-offset-2"
                  [style.border-color]="nameError() ? brand.accentColor : lineStrong"
                  [style.color]="brand.primaryColor" [style.outline-color]="brand.accentColor"
                  [ngModel]="guestName()" (ngModelChange)="setName($event)" [ngModelOptions]="{standalone: true}"
                  [attr.aria-invalid]="nameError() ? 'true' : null"
                  [attr.aria-describedby]="nameError() ? 'name-error' : 'name-help'" />
                @if (nameError()) {
                  <p id="name-error" class="mt-[4px] flex items-center gap-[4px] text-[13px]" [style.color]="brand.accentColor">
                    <ui-icon name="AlertCircle" class="h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>{{ nameError() }}
                  </p>
                }
              </div>

              <div class="mt-[18px]">
                <label uiLabel for="guest-email" class="text-[14px] font-semibold">Email address</label>
                <p id="email-help" class="mt-[4px] text-[13px]" [style.color]="muted">One RSVP per email. Your confirmation and cancellation link go here.</p>
                <input uiInput id="guest-email" type="email" autocomplete="email" inputmode="email"
                  class="mt-[10px] min-h-[44px] w-full rounded-full border bg-transparent px-[18px] text-[16px] focus-visible:outline-2 focus-visible:outline-offset-2"
                  [style.border-color]="emailError() ? brand.accentColor : lineStrong"
                  [style.color]="brand.primaryColor" [style.outline-color]="brand.accentColor"
                  [ngModel]="guestEmail()" (ngModelChange)="setEmail($event)" [ngModelOptions]="{standalone: true}"
                  [attr.aria-invalid]="emailError() ? 'true' : null"
                  [attr.aria-describedby]="emailError() ? 'email-error' : 'email-help'" />
                @if (emailError()) {
                  <p id="email-error" class="mt-[4px] flex items-start gap-[4px] text-[13px] leading-[1.5]" [style.color]="brand.accentColor">
                    <ui-icon name="AlertCircle" class="mt-[4px] h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>{{ emailError() }}
                  </p>
                }
              </div>

              <button uiButton type="submit" [disabled]="result() === 'submitting'"
                class="mt-[20px] flex min-h-[44px] w-full items-center justify-center gap-[10px] rounded-full px-[20px] text-[16px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                [style.background-color]="brand.accentColor" [style.color]="brand.backgroundColor"
                [style.outline-color]="brand.primaryColor"
                [style.transition]="'opacity ' + motionMs + 'ms cubic-bezier(0.5, 0, 0.1, 1)'">
                @if (result() === 'submitting') {
                  <ui-icon name="Clock" class="h-4 w-4" aria-hidden="true"></ui-icon> Saving your spot
                } @else {
                  <ui-icon name="Check" class="h-4 w-4" aria-hidden="true"></ui-icon> Confirm my RSVP
                }
              </button>
            </form>
          }
        </section>
      </div>
    }

    <hr uiSeparator class="mt-[28px]" [style.border-color]="line" />

    <div class="mt-[18px] flex flex-wrap items-end gap-[18px]">
      <div>
        <label uiLabel for="preview-state" class="text-[13px] font-semibold">Preview this link as</label>
        <select uiSelect id="preview-state"
          class="mt-[4px] min-h-[44px] rounded-full border bg-transparent px-[18px] text-[14px] focus-visible:outline-2 focus-visible:outline-offset-2"
          [style.border-color]="lineStrong" [style.color]="brand.primaryColor" [style.outline-color]="brand.accentColor"
          [ngModel]="scenario()" (ngModelChange)="setScenario($event)" [ngModelOptions]="{standalone: true}">
          @for (s of scenarios; track s.v) { <option [value]="s.v">{{ s.l }}</option> }
        </select>
      </div>
      <p class="max-w-[420px] text-[13px] leading-[1.5]" [style.color]="muted">
        Each option is a real answer the server can give this link: open, full, already answered or deleted.
      </p>
    </div>
  </div>
</div>
`;

@Component({
  selector: "app-rsvp-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  ev = {
    name: "Winter Wreath Workshop",
    date: "Saturday 19 December 2026",
    time: "6:30 pm to 9:00 pm",
    place: "Estufa Fria Glasshouse, Rua das Flores 14, Porto",
    host: "Marta Quintela",
    maxGuests: 24,
  };

  going = [
    { n: "Mariana A." },
    { n: "Tomás F." },
    { n: "Inês C." },
    { n: "Rui P." },
    { n: "Sofia M." },
  ];

  taken = [
    "mariana.alves@correio.pt",
    "tomas.ferreira@sapo.pt",
    "ines.carvalho@gmail.com",
    "rui.pinheiro@outlook.pt",
    "sofia.matos@correio.pt",
  ];

  scenarios = [
    { v: "open", l: "Open, 3 spots left" },
    { v: "last", l: "One spot left" },
    { v: "full", l: "Event is full" },
    { v: "duplicate", l: "Email already RSVP’d" },
    { v: "emailDown", l: "Confirmation email delayed" },
    { v: "unavailable", l: "Event was deleted" },
    { v: "loadError", l: "Details failed to load" },
    { v: "loading", l: "Loading the details" },
  ];

  scenario = signal("open");
  reloading = signal(false);
  guestName = signal("");
  guestEmail = signal("");
  nameError = signal("");
  emailError = signal("");
  result = signal("idle");
  added = signal(0);
  entered = signal(false);
  savedName = signal("");
  savedEmail = signal("");

  page = computed(() => {
    if (this.reloading() || this.scenario() === "loading") return "loading";
    if (this.scenario() === "unavailable") return "unavailable";
    if (this.scenario() === "loadError") return "error";
    return "ready";
  });

  confirmed = computed(() => {
    const s = this.scenario();
    const base = s === "full" ? 24 : s === "last" ? 23 : 21;
    return base + this.added();
  });

  remaining = computed(() => Math.max(0, this.ev.maxGuests - this.confirmed()));
  isFull = computed(() => this.remaining() === 0);

  seats = computed(() => {
    const c = this.confirmed();
    const out = [];
    for (let i = 0; i < this.ev.maxGuests; i++) out.push({ i: i, taken: i < c });
    return out;
  });

  get muted() {
    return (
      "color-mix(in srgb, " + this.brand.primaryColor + " 74%, " + this.brand.backgroundColor + ")"
    );
  }
  get line() {
    return "color-mix(in srgb, " + this.brand.primaryColor + " 16%, transparent)";
  }
  get lineStrong() {
    return "color-mix(in srgb, " + this.brand.primaryColor + " 32%, transparent)";
  }
  get surface() {
    return "color-mix(in srgb, white 58%, " + this.brand.backgroundColor + ")";
  }
  get tickEmpty() {
    return "color-mix(in srgb, " + this.brand.primaryColor + " 20%, transparent)";
  }
  get accentSoft() {
    return "color-mix(in srgb, " + this.brand.accentColor + " 10%, transparent)";
  }

  get motionMs() {
    const m =
      typeof window !== "undefined" && window.matchMedia
        ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
        : false;
    return m ? 0 : 350;
  }

  setName(v) {
    this.guestName.set(v);
    if (this.nameError()) this.nameError.set("");
  }

  setEmail(v) {
    this.guestEmail.set(v);
    if (this.emailError()) this.emailError.set("");
  }

  setScenario(v) {
    this.scenario.set(v);
    this.added.set(0);
    this.result.set("idle");
    this.entered.set(false);
    this.nameError.set("");
    this.emailError.set("");
    if (v === "duplicate") {
      this.guestName.set("Mariana Alves");
      this.guestEmail.set("mariana.alves@correio.pt");
      this.emailError.set(
        "This email already has an RSVP for " +
          this.ev.name +
          ". Check your inbox for the confirmation.",
      );
    }
  }

  retry() {
    this.reloading.set(true);
    setTimeout(() => {
      this.scenario.set("open");
      this.reloading.set(false);
    }, 900);
  }

  submit() {
    if (this.result() === "submitting" || this.isFull()) return;
    const name = this.guestName().trim();
    const email = this.guestEmail().trim();
    let ne = "";
    let ee = "";

    if (!name) ne = "Enter the name you want on the guest list.";
    if (!email) ee = "Enter an email so we can send your confirmation.";
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email))
      ee = "That address is missing an @ or a domain. Try mariana@exemplo.pt.";
    else if (this.taken.indexOf(email.toLowerCase()) !== -1)
      ee =
        "This email already has an RSVP for " +
        this.ev.name +
        ". Check your inbox for the confirmation.";

    this.nameError.set(ne);
    this.emailError.set(ee);
    if (ne || ee) return;

    this.result.set("submitting");
    setTimeout(() => {
      if (this.remaining() === 0) {
        this.result.set("idle");
        return;
      }
      this.savedName.set(name.split(" ")[0]);
      this.savedEmail.set(email);
      this.taken.push(email.toLowerCase());
      this.added.set(1);
      this.result.set(this.scenario() === "emailDown" ? "queued" : "confirmed");
      setTimeout(() => this.entered.set(true), 30);
    }, 800);
  }
}
