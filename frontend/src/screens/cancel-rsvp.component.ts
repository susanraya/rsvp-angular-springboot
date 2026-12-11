// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Component, signal, computed } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<style>
  .rsvp-page :focus-visible { outline: 2px solid var(--ring); outline-offset: 3px; }
  @keyframes rsvpRise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
  @keyframes rsvpBreathe { from { opacity: .3; } to { opacity: .75; } }
  .rsvp-rise { animation: rsvpRise 350ms cubic-bezier(0.5, 0, 0.1, 1) both; }
  .rsvp-bar { animation: rsvpBreathe 1000ms cubic-bezier(0.5, 0, 0.1, 1) infinite alternate; }
  .rsvp-seat { transition: background-color 300ms cubic-bezier(0.5, 0, 0.1, 1), border-color 300ms cubic-bezier(0.5, 0, 0.1, 1); }
  .rsvp-page button { transition: opacity 300ms cubic-bezier(0.5, 0, 0.1, 1), background-color 300ms cubic-bezier(0.5, 0, 0.1, 1); }
  .rsvp-page button:hover:not(:disabled) { opacity: .86; }
  .rsvp-page button:disabled { opacity: .5; cursor: not-allowed; }
  @media (prefers-reduced-motion: reduce) { .rsvp-rise, .rsvp-bar, .rsvp-seat, .rsvp-page button { animation: none; transition: none; } }
</style>

<div class="rsvp-page min-h-screen w-full"
     [style.--ring]="brand.accentColor"
     [style.background-color]="brand.backgroundColor"
     [style.color]="brand.primaryColor"
     [style.font-family]="brand.fontBody">
  <div class="mx-auto w-full max-w-[1000px] px-[20px] py-[28px]">

    <header class="max-w-[420px]">
      <h1 class="text-[30px] leading-[1.15]" [style.font-family]="brand.fontHeading">Cancel my RSVP</h1>
      <p class="mt-[10px] text-[16px] leading-[1.5]" [style.color]="muted">
        You opened the cancellation link from your confirmation email, sent 2 December 2026. Nothing changes until you confirm.
      </p>
    </header>

    <div class="mt-[28px] grid gap-[20px] lg:grid-cols-3">
      <main class="lg:col-span-2">

        @if (view() === 'loading') {
          <div uiCard class="rsvp-rise border p-[28px]" aria-busy="true"
               [style.border-radius]="'28px'" [style.background-color]="surface" [style.border-color]="hairline">
            <p class="text-[14px]" [style.color]="muted">Checking your cancellation link</p>
            <div class="mt-[18px] rsvp-bar h-[26px] w-[70%] rounded-full" [style.background-color]="wash"></div>
            <div class="mt-[18px] space-y-[14px]">
              @for (row of [1, 2, 3, 4]; track row) {
                <div class="rsvp-bar h-[16px] rounded-full" [style.background-color]="wash" [style.width]="row === 2 ? '85%' : '60%'"></div>
              }
            </div>
            <div class="mt-[28px] rsvp-bar h-[44px] w-[220px] rounded-full" [style.background-color]="wash"></div>
          </div>
        }

        @else if (view() === 'invalid') {
          <div uiCard class="rsvp-rise border p-[28px]" [style.border-radius]="'28px'" [style.background-color]="surface" [style.border-color]="hairline">
            <ui-icon name="AlertCircle" class="h-6 w-6" aria-hidden="true" [style.color]="brand.accentColor"></ui-icon>
            <h2 class="mt-[10px] text-[26px] leading-[1.2]" [style.font-family]="brand.fontHeading">This cancellation link is not valid</h2>
            <p class="mt-[10px] max-w-[420px] text-[16px] leading-[1.5]" [style.color]="muted">
              Nothing was cancelled. The link was probably copied only in part, or the organiser has deleted the event.
              Open the link straight from your confirmation email, or ask the organiser to check the guest list.
            </p>
            <div class="mt-[20px] flex flex-wrap gap-[10px]">
              <button uiButton type="button" class="min-h-[44px] rounded-full px-[20px] text-[15px]"
                      [style.background-color]="brand.primaryColor" [style.color]="'white'" [style.border-color]="brand.primaryColor"
                      (click)="navigate('rsvp')">Open the event page</button>
            </div>
          </div>
        }

        @else if (view() === 'already') {
          <div uiCard class="rsvp-rise border p-[28px]" [style.border-radius]="'28px'" [style.background-color]="surface" [style.border-color]="hairline">
            <ui-icon name="Clock" class="h-6 w-6" aria-hidden="true" [style.color]="brand.accentColor"></ui-icon>
            <h2 class="mt-[10px] text-[26px] leading-[1.2]" [style.font-family]="brand.fontHeading">This RSVP is no longer active</h2>
            <p class="mt-[10px] max-w-[420px] text-[16px] leading-[1.5]" [style.color]="muted">
              The RSVP for {{ rsvp.guest }} was cancelled on 8 December 2026, so the spot is already free.
              Nothing has changed and this link will not do anything else.
            </p>
            <div class="mt-[20px] flex flex-wrap gap-[10px]">
              <button uiButton type="button" class="min-h-[44px] rounded-full px-[20px] text-[15px]"
                      [style.background-color]="brand.primaryColor" [style.color]="'white'" [style.border-color]="brand.primaryColor"
                      (click)="navigate('rsvp')">See if a spot is free</button>
            </div>
          </div>
        }

        @else if (view() === 'cancelled') {
          <div uiCard class="rsvp-rise border p-[28px]" role="status" [style.border-radius]="'28px'" [style.background-color]="surface" [style.border-color]="hairline">
            <ui-icon name="CheckCircle" class="h-6 w-6" aria-hidden="true" [style.color]="brand.accentColor"></ui-icon>
            <h2 class="mt-[10px] text-[26px] leading-[1.2]" [style.font-family]="brand.fontHeading">Your RSVP is cancelled</h2>
            <p class="mt-[10px] max-w-[420px] text-[16px] leading-[1.5]" [style.color]="muted">
              {{ rsvp.guest }}, your spot for {{ rsvp.event }} on {{ rsvp.date }} is free again. Your name and email
              have been deleted from the guest list, so the organiser no longer sees them.
            </p>

            <div class="mt-[20px] border-t pt-[18px]" [style.border-color]="hairline">
              <p class="text-[15px]" style="font-variant-numeric: tabular-nums;">
                {{ spotsFilled() }} of {{ rsvp.max }} spots taken. There is no waitlist, so the next guest to RSVP takes yours.
              </p>
              <div class="mt-[10px] flex flex-wrap gap-[4px]" aria-hidden="true">
                @for (seat of seats(); track $index) {
                  <span class="rsvp-seat h-[14px] w-[14px] rounded-full border"
                        [style.background-color]="seat ? brand.accentColor : 'transparent'"
                        [style.border-color]="seat ? brand.accentColor : hairlineFirm"></span>
                }
              </div>
            </div>

            <div class="mt-[20px] flex flex-wrap gap-[10px]">
              <button uiButton type="button" class="min-h-[44px] rounded-full px-[20px] text-[15px]"
                      [style.background-color]="brand.primaryColor" [style.color]="'white'" [style.border-color]="brand.primaryColor"
                      (click)="navigate('rsvp')">Open the event page</button>
            </div>
          </div>
        }

        @else {
          <div uiCard class="rsvp-rise border p-[28px]" [style.border-radius]="'28px'" [style.background-color]="surface" [style.border-color]="hairline">

            @if (view() === 'error') {
              <div class="mb-[20px] flex gap-[10px] rounded-[20px] border p-[14px]" role="alert"
                   [style.border-color]="brand.accentColor" [style.background-color]="tint">
                <ui-icon name="AlertCircle" class="mt-[2px] h-4 w-4 shrink-0" aria-hidden="true" [style.color]="brand.accentColor"></ui-icon>
                <p class="text-[14px] leading-[1.5]" [style.color]="brand.primaryColor">
                  The server did not answer, so nothing was cancelled. You are still on the guest list for {{ rsvp.event }}. Try again in a moment.
                </p>
              </div>
            }

            <span class="inline-flex items-center gap-[4px] rounded-full border px-[14px] py-[4px] text-[13px]"
                  [style.border-color]="hairlineFirm" [style.background-color]="tint">
              <ui-icon name="Check" class="h-4 w-4" aria-hidden="true"></ui-icon> RSVP confirmed
            </span>

            <h2 class="mt-[10px] text-[26px] leading-[1.2]" [style.font-family]="brand.fontHeading">{{ rsvp.event }}</h2>

            <dl class="mt-[18px]">
              @for (row of details; track row.label) {
                <div class="flex flex-wrap items-baseline justify-between gap-[10px] border-b py-[10px] last:border-b-0"
                     [style.border-color]="hairline">
                  <dt class="text-[13px]" [style.color]="muted">{{ row.label }}</dt>
                  <dd class="text-[16px]" style="font-variant-numeric: tabular-nums;">{{ row.value }}</dd>
                </div>
              }
            </dl>

            <div class="mt-[18px]">
              <p class="text-[15px]" style="font-variant-numeric: tabular-nums;">{{ spotsFilled() }} of {{ rsvp.max }} spots taken</p>
              <div class="mt-[10px] flex flex-wrap gap-[4px]" aria-hidden="true">
                @for (seat of seats(); track $index) {
                  <span class="rsvp-seat h-[14px] w-[14px] rounded-full border"
                        [style.background-color]="seat ? brand.accentColor : 'transparent'"
                        [style.border-color]="seat ? brand.accentColor : hairlineFirm"></span>
                }
              </div>
            </div>

            @if (!asking()) {
              <p class="mt-[20px] max-w-[420px] text-[16px] leading-[1.5]" [style.color]="muted">
                Cancelling frees your spot straight away. There is no waitlist, so the next guest to RSVP takes it,
                and you can only come back if a spot is still free.
              </p>
              <div class="mt-[20px] flex flex-wrap gap-[10px]">
                <button uiButton type="button" class="min-h-[44px] rounded-full px-[20px] text-[15px]"
                        [style.background-color]="brand.accentColor" [style.color]="'white'" [style.border-color]="brand.accentColor"
                        (click)="ask()">Cancel my RSVP</button>
                <button uiButton type="button" variant="secondary" class="min-h-[44px] rounded-full px-[20px] text-[15px]"
                        [style.background-color]="'transparent'" [style.color]="brand.primaryColor" [style.border-color]="hairlineFirm"
                        (click)="navigate('rsvp')">Back to the event page</button>
              </div>
            } @else {
              <div class="rsvp-rise mt-[20px] rounded-[20px] border p-[18px]" [style.border-color]="brand.accentColor" [style.background-color]="tint">
                <h3 class="text-[16px] font-semibold">Give up your spot for {{ rsvp.event }}?</h3>
                <p class="mt-[4px] max-w-[420px] text-[15px] leading-[1.5]" [style.color]="muted">
                  This link works once. After you confirm, your name and email are deleted from the guest list and the spot is open to anyone.
                </p>
                <div class="mt-[18px] flex flex-wrap gap-[10px]">
                  <button uiButton type="button" class="min-h-[44px] rounded-full px-[20px] text-[15px]"
                          [disabled]="busy()"
                          [style.background-color]="brand.accentColor" [style.color]="'white'" [style.border-color]="brand.accentColor"
                          (click)="confirmCancel()">{{ busy() ? 'Cancelling your RSVP' : 'Yes, cancel my RSVP' }}</button>
                  <button uiButton type="button" variant="secondary" class="min-h-[44px] rounded-full px-[20px] text-[15px]"
                          [disabled]="busy()"
                          [style.background-color]="'transparent'" [style.color]="brand.primaryColor" [style.border-color]="hairlineFirm"
                          (click)="dismiss()">No, keep my RSVP</button>
                </div>
              </div>
            }
          </div>
        }
      </main>

      <aside class="lg:col-span-1">
        <div uiCard class="border p-[20px]" [style.border-radius]="'28px'" [style.background-color]="tint" [style.border-color]="hairline">
          <h2 class="text-[16px] font-semibold">What happens to your details</h2>
          <p class="mt-[10px] text-[14px] leading-[1.6]" [style.color]="muted">
            Your name and email are used for this one RSVP. They go to the organiser's guest list and to the provider
            that sent your confirmation email, nowhere else. Cancelling here deletes them from the list; so does the
            organiser removing you or deleting the event.
          </p>
          <hr uiSeparator class="my-[18px] border-0 border-t" [style.border-color]="hairline" />
          <h3 class="text-[16px] font-semibold">Changed your mind later?</h3>
          <p class="mt-[4px] text-[14px] leading-[1.6]" [style.color]="muted">
            Spots are first come, first served. If one is still free you can RSVP again with the same email.
          </p>
          <button uiButton type="button" variant="secondary" class="mt-[14px] min-h-[44px] w-full rounded-full px-[20px] text-[15px]"
                  [style.background-color]="'transparent'" [style.color]="brand.primaryColor" [style.border-color]="hairlineFirm"
                  (click)="navigate('rsvp')">Open the RSVP page</button>
        </div>
      </aside>
    </div>

    <section class="mt-[28px] border-t pt-[18px]" [style.border-color]="hairline">
      <p id="state-preview-label" class="text-[13px]" [style.color]="muted">Preview a state of this link</p>
      <div class="mt-[10px] flex flex-wrap gap-[10px]" role="group" aria-labelledby="state-preview-label">
        @for (s of states; track s.key) {
          <button uiButton type="button" variant="secondary" class="min-h-[44px] rounded-full px-[18px] text-[14px]"
                  [attr.aria-pressed]="view() === s.key"
                  [style.background-color]="view() === s.key ? brand.primaryColor : 'transparent'"
                  [style.color]="view() === s.key ? 'white' : brand.primaryColor"
                  [style.border-color]="view() === s.key ? brand.primaryColor : hairlineFirm"
                  (click)="preview(s.key)">{{ s.label }}</button>
        }
      </div>
    </section>
  </div>
</div>
`;

@Component({
  selector: "app-cancel-rsvp-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  rsvp = {
    event: 'Winter wreath workshop',
    date: 'Saturday 20 December 2026',
    place: 'De Bloemenwerf, Prinsengracht 412, Amsterdam',
    guest: 'Marieke de Vries',
    email: 'marieke.devries@kpnmail.nl',
    max: 20,
    confirmed: 18
  };

  details = [
    { label: 'Date', value: 'Saturday 20 December 2026' },
    { label: 'Place', value: 'De Bloemenwerf, Prinsengracht 412, Amsterdam' },
    { label: 'Guest', value: 'Marieke de Vries' },
    { label: 'Email', value: 'marieke.devries@kpnmail.nl' },
    { label: 'RSVP received', value: '2 December 2026' }
  ];

  states = [
    { key: 'confirm', label: 'Link works' },
    { key: 'loading', label: 'Checking link' },
    { key: 'cancelled', label: 'Cancelled' },
    { key: 'already', label: 'Already cancelled' },
    { key: 'invalid', label: 'Link not valid' },
    { key: 'error', label: 'Server unreachable' }
  ];

  view = signal('confirm');
  asking = signal(false);
  busy = signal(false);
  pending = null;

  spotsFilled = computed(() => this.view() === 'cancelled' ? this.rsvp.confirmed - 1 : this.rsvp.confirmed);

  seats = computed(() => {
    const taken = this.spotsFilled();
    const out = [];
    for (let i = 0; i < this.rsvp.max; i++) out.push(i < taken);
    return out;
  });

  get hairline() {
    return 'color-mix(in srgb, ' + this.brand.primaryColor + ' 15%, transparent)';
  }
  get hairlineFirm() {
    return 'color-mix(in srgb, ' + this.brand.primaryColor + ' 35%, transparent)';
  }
  get muted() {
    return 'color-mix(in srgb, ' + this.brand.primaryColor + ' 70%, ' + this.brand.backgroundColor + ')';
  }
  get surface() {
    return 'color-mix(in srgb, white 58%, ' + this.brand.backgroundColor + ')';
  }
  get tint() {
    return 'color-mix(in srgb, white 32%, ' + this.brand.backgroundColor + ')';
  }
  get wash() {
    return 'color-mix(in srgb, ' + this.brand.primaryColor + ' 12%, transparent)';
  }

  ask() {
    this.asking.set(true);
  }

  dismiss() {
    this.asking.set(false);
    this.busy.set(false);
  }

  confirmCancel() {
    if (this.busy()) return;
    this.busy.set(true);
    this.pending = setTimeout(() => {
      this.busy.set(false);
      this.asking.set(false);
      this.view.set('cancelled');
      this.pending = null;
    }, 600);
  }

  preview(key) {
    if (this.pending) {
      clearTimeout(this.pending);
      this.pending = null;
    }
    this.busy.set(false);
    this.asking.set(false);
    this.view.set(key);
  }
}
