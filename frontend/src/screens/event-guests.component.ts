// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.

import { Component, signal, computed } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<style>
  .gl-row { animation: gl-in 300ms cubic-bezier(0.5, 0, 0.1, 1) both; }
  @keyframes gl-in { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
  .gl-panel { animation: gl-in 350ms cubic-bezier(0.5, 0, 0.1, 1) both; }
  .gl-focus:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; border-radius: 9999px; }
  .gl-soft { transition: background-color 300ms cubic-bezier(0.5, 0, 0.1, 1); }
  @media (prefers-reduced-motion: reduce) {
    .gl-row, .gl-panel, .gl-soft { animation: none !important; transition: none !important; }
  }
</style>

<div class="min-h-full" [style.background-color]="brand.backgroundColor" [style.color]="brand.primaryColor" [style.font-family]="brand.fontBody" (keydown.escape)="confirmId.set(null)">
  <div class="mx-auto w-full max-w-[1120px] px-[20px] py-[28px]">

    <header class="flex flex-wrap items-end justify-between gap-[18px]">
      <div class="min-w-0">
        <button uiButton variant="ghost" size="sm" class="gl-focus rounded-full" (click)="navigate('events')">
          <ui-icon name="ArrowLeft" class="h-4 w-4" aria-hidden="true"></ui-icon>
          My events
        </button>
        <h1 class="mt-[10px] text-[30px] leading-tight" [style.font-family]="brand.fontHeading">Winter supper club</h1>
        <p class="mt-[4px] text-[15px]" [style.color]="muted">Guest list for 19 December 2026 at Het Oud Pakhuis, Ghent</p>
      </div>
      @if (view() === 'ready') {
        <button uiButton class="gl-focus rounded-full min-h-[44px] px-[20px]" [style.background-color]="brand.accentColor" [style.color]="'white'" (click)="exportCsv()">
          <ui-icon name="Download" class="h-4 w-4" aria-hidden="true"></ui-icon>
          Export CSV
        </button>
      }
    </header>

    @if (flash()) {
      <div class="gl-panel mt-[18px] flex items-start gap-[10px] rounded-[20px] border px-[18px] py-[14px] text-[14px]" role="status" [style.border-color]="line" [style.background-color]="surface">
        <ui-icon name="CheckCircle" class="h-4 w-4 shrink-0 mt-[4px]" [style.color]="brand.accentColor" aria-hidden="true"></ui-icon>
        <p class="flex-1 leading-relaxed">{{ flash() }}</p>
        <button uiButton variant="ghost" size="sm" class="gl-focus rounded-full" aria-label="Dismiss this message" (click)="flash.set(null)">
          <ui-icon name="X" class="h-4 w-4" aria-hidden="true"></ui-icon>
        </button>
      </div>
    }

    @switch (view()) {

      @case ('denied') {
        <div uiCard class="gl-panel mt-[28px] rounded-[28px] border" [style.border-color]="line" [style.background-color]="surface">
          <div uiCardHeader class="px-[28px] pt-[28px]">
            <h2 uiCardTitle class="text-[16px] font-semibold" [style.font-family]="brand.fontHeading">This guest list belongs to another organiser</h2>
            <p uiCardDescription class="text-[14px] leading-relaxed" [style.color]="muted">
              You are signed in as susan.raya&#64;quorq.ai. Only the organiser who created this event can open its guest list or remove a guest. Ask them to send you the CSV export.
            </p>
          </div>
          <div uiCardFooter class="px-[28px] pb-[28px] pt-[18px]">
            <button uiButton variant="secondary" class="gl-focus rounded-full min-h-[44px]" (click)="navigate('events')">Back to my events</button>
          </div>
        </div>
      }

      @case ('error') {
        <div uiCard class="gl-panel mt-[28px] rounded-[28px] border" [style.border-color]="line" [style.background-color]="surface">
          <div uiCardContent class="flex flex-wrap items-start gap-[14px] px-[28px] py-[28px]">
            <ui-icon name="AlertCircle" class="h-4 w-4 shrink-0 mt-[4px]" [style.color]="brand.accentColor" aria-hidden="true"></ui-icon>
            <div class="min-w-[220px] flex-1">
              <h2 class="text-[16px] font-semibold" [style.font-family]="brand.fontHeading">The guest list did not load</h2>
              <p class="mt-[4px] text-[14px] leading-relaxed" [style.color]="muted">The server closed the connection while fetching RSVPs for Winter supper club. Nothing was lost: every confirmed guest is still saved.</p>
            </div>
            <button uiButton variant="secondary" class="gl-focus rounded-full min-h-[44px]" (click)="retry()">Try again</button>
          </div>
        </div>
      }

      @default {
        <div class="mt-[28px] grid gap-[18px] lg:grid-cols-3">

          <section uiCard class="rounded-[28px] border lg:col-span-2" [style.border-color]="line" [style.background-color]="surface" aria-labelledby="gl-list-title">
            <div uiCardHeader class="px-[28px] pt-[28px]">
              <h2 uiCardTitle id="gl-list-title" class="text-[16px] font-semibold" [style.font-family]="brand.fontHeading">Confirmed guests</h2>
              <p uiCardDescription class="text-[14px]" [style.color]="muted" [style.font-variant-numeric]="'tabular-nums'">
                @if (query()) { Showing {{ filtered().length }} of {{ guests().length }} guests }
                @else { {{ guests().length }} confirmed, {{ spotsLeft() }} spots left of {{ maxGuests }} }
              </p>
            </div>

            <div uiCardContent class="px-[28px] pb-[28px] pt-[18px]">
              @if (view() === 'loading') {
                <div class="space-y-[14px]" aria-busy="true" aria-live="polite">
                  <p class="text-[13px]" [style.color]="muted">Loading the guest list for Winter supper club</p>
                  @for (s of skeletons; track s) {
                    <div class="flex items-center gap-[14px]">
                      <div class="gl-soft h-[14px] w-1/3 animate-pulse rounded-full" [style.background-color]="line"></div>
                      <div class="gl-soft h-[14px] flex-1 animate-pulse rounded-full" [style.background-color]="line"></div>
                      <div class="gl-soft h-[14px] w-[72px] animate-pulse rounded-full" [style.background-color]="line"></div>
                    </div>
                  }
                </div>
              } @else if (guests().length === 0) {
                <ui-empty title="No RSVPs yet" description="Guests appear here the moment they respond. Share the public link for Winter supper club and the first name lands in this list.">
                  <button uiButton class="gl-focus rounded-full min-h-[44px]" [style.background-color]="brand.accentColor" [style.color]="'white'" (click)="navigate('rsvp')">Open the public RSVP page</button>
                </ui-empty>
              } @else {
                <div class="mb-[18px] max-w-[420px]">
                  <label uiLabel for="gl-search" class="text-[14px]">Find a guest</label>
                  <div class="mt-[4px] flex items-center gap-[10px] rounded-full border px-[18px]" [style.border-color]="line">
                    <ui-icon name="Search" class="h-4 w-4 shrink-0" aria-hidden="true" [style.color]="muted"></ui-icon>
                    <input uiInput id="gl-search" type="search" name="query" [(ngModel)]="query" placeholder="Name or email" class="gl-focus min-h-[44px] w-full border-0 bg-transparent px-0 text-[15px]" />
                  </div>
                </div>

                @if (filtered().length === 0) {
                  <ui-empty title="No guest matches that search" [description]="'Nothing in this list contains ' + query() + '. Check the spelling, or clear the search to see all ' + guests().length + ' confirmed guests.'">
                    <button uiButton variant="secondary" class="gl-focus rounded-full min-h-[44px]" (click)="query.set('')">Clear search</button>
                  </ui-empty>
                } @else {
                  <table uiTable class="w-full text-[15px]" [style.font-variant-numeric]="'tabular-nums'">
                    <thead uiTHead>
                      <tr uiTR>
                        <th uiTH scope="col" class="text-[13px] font-semibold">Guest</th>
                        <th uiTH scope="col" class="hidden text-[13px] font-semibold md:table-cell">RSVP'd</th>
                        <th uiTH scope="col" class="hidden text-[13px] font-semibold sm:table-cell">Status</th>
                        <th uiTH scope="col" class="text-right text-[13px] font-semibold"><span class="sr-only">Actions</span></th>
                      </tr>
                    </thead>
                    <tbody uiTBody>
                      @for (g of filtered(); track g.id) {
                        <tr uiTR class="gl-row gl-soft align-top" [style.background-color]="confirmId() === g.id ? softAccent : 'transparent'">
                          <td uiTD class="py-[14px]">
                            <div class="flex items-center gap-[10px]">
                              <ui-avatar [name]="g.guest_name" class="h-8 w-8 shrink-0"></ui-avatar>
                              <div class="min-w-0">
                                <p class="truncate font-medium">{{ g.guest_name }}</p>
                                <p class="truncate text-[13px]" [style.color]="muted">{{ g.guest_email }}</p>
                                <p class="mt-[4px] text-[13px] md:hidden" [style.color]="muted">RSVP'd {{ g.rsvped }}</p>
                              </div>
                            </div>
                          </td>
                          <td uiTD class="hidden py-[14px] text-[14px] md:table-cell" [style.color]="muted">{{ g.rsvped }}</td>
                          <td uiTD class="hidden py-[14px] sm:table-cell">
                            <span uiBadge variant="success" class="rounded-full text-[13px]">Confirmed</span>
                          </td>
                          <td uiTD class="py-[14px] text-right">
                            @if (confirmId() === g.id) {
                              <div class="gl-panel inline-flex flex-wrap items-center justify-end gap-[10px]">
                                <span class="text-[13px]" [style.color]="muted">Delete their name and email?</span>
                                <button uiButton size="sm" class="gl-focus rounded-full min-h-[44px] px-[18px]" [style.background-color]="brand.accentColor" [style.color]="'white'" [attr.aria-label]="'Confirm removing ' + g.guest_name" (click)="removeGuest(g.id)">
                                  <ui-icon name="Check" class="h-4 w-4" aria-hidden="true"></ui-icon>
                                  Remove
                                </button>
                                <button uiButton variant="ghost" size="sm" class="gl-focus rounded-full min-h-[44px]" [attr.aria-label]="'Keep ' + g.guest_name + ' on the guest list'" (click)="confirmId.set(null)">Keep</button>
                              </div>
                            } @else {
                              <button uiButton variant="secondary" size="sm" class="gl-focus rounded-full min-h-[44px] px-[18px]" [attr.aria-label]="'Remove ' + g.guest_name + ' from the guest list'" (click)="confirmId.set(g.id)">
                                <ui-icon name="Trash" class="h-4 w-4" aria-hidden="true"></ui-icon>
                                <span class="hidden sm:inline">Remove</span>
                              </button>
                            }
                          </td>
                        </tr>
                      }
                    </tbody>
                  </table>
                }
              }
            </div>
          </section>

          <aside uiCard class="rounded-[28px] border" [style.border-color]="line" [style.background-color]="surface" aria-labelledby="gl-capacity-title">
            <div uiCardHeader class="px-[28px] pt-[28px]">
              <h2 uiCardTitle id="gl-capacity-title" class="text-[16px] font-semibold" [style.font-family]="brand.fontHeading">Seats taken</h2>
            </div>
            <div uiCardContent class="px-[28px] pb-[28px] pt-[14px]">
              <div [style.font-variant-numeric]="'tabular-nums'">
                <ui-stat label="Confirmed guests" [value]="countLabel()" [hint]="spotsLabel()"></ui-stat>
              </div>

              <ul class="mt-[18px] flex flex-wrap gap-[4px]" aria-hidden="true">
                @for (s of seats(); track s.i) {
                  <li class="gl-soft h-[10px] w-[20px] rounded-full border" [style.border-color]="line" [style.background-color]="s.taken ? brand.accentColor : 'transparent'"></li>
                }
              </ul>

              <hr uiSeparator class="my-[18px]" [style.border-color]="line" />

              <p class="text-[13px]" [style.color]="muted" [style.font-variant-numeric]="'tabular-nums'">Counts as of {{ checkedAt() }} today.</p>
              <button uiButton variant="ghost" size="sm" class="gl-focus mt-[4px] rounded-full min-h-[44px]" (click)="refreshCounts()">
                <ui-icon name="Clock" class="h-4 w-4" aria-hidden="true"></ui-icon>
                Refresh counts
              </button>

              <hr uiSeparator class="my-[18px]" [style.border-color]="line" />

              <h3 class="text-[14px] font-semibold" [style.font-family]="brand.fontHeading">How guest details are handled</h3>
              <p class="mt-[4px] text-[13px] leading-relaxed" [style.color]="muted">
                Names and emails are kept for this event only. Removing a guest, deleting the event, or a guest cancelling their own RSVP erases their details from rsvp angular springboot.
              </p>
            </div>
          </aside>
        </div>
      }
    }

    <section class="mt-[28px] rounded-[20px] border px-[18px] py-[14px]" [style.border-color]="line" aria-labelledby="gl-preview-title">
      <h2 id="gl-preview-title" class="text-[13px] font-semibold" [style.color]="muted">Preview a state</h2>
      <div class="mt-[10px] flex flex-wrap gap-[10px]">
        @for (p of previews; track p.key) {
          <button uiButton variant="ghost" size="sm" class="gl-focus rounded-full border min-h-[44px] px-[18px] text-[13px]" [style.border-color]="line" [style.background-color]="isPreview(p.key) ? softAccent : 'transparent'" [attr.aria-pressed]="isPreview(p.key)" (click)="preview(p.key)">{{ p.label }}</button>
        }
      </div>
    </section>

  </div>
</div>
`;

@Component({
  selector: "app-event-guests-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  maxGuests = 12;
  skeletons = [1, 2, 3, 4, 5];

  previews = [
    { key: "ready", label: "Guest list" },
    { key: "empty", label: "No RSVPs yet" },
    { key: "loading", label: "Loading" },
    { key: "error", label: "Load failed" },
    { key: "denied", label: "Not your event" },
  ];

  seed = [
    {
      id: "r-1181",
      guest_name: "Marieke Vandenberghe",
      guest_email: "marieke.vandenberghe@telenet.be",
      rsvped: "8 Dec, 09:14",
    },
    {
      id: "r-1179",
      guest_name: "Tomas Ferreira",
      guest_email: "t.ferreira@outlook.pt",
      rsvped: "8 Dec, 08:02",
    },
    {
      id: "r-1174",
      guest_name: "Noor el Amrani",
      guest_email: "noor.elamrani@gmail.com",
      rsvped: "7 Dec, 21:40",
    },
    {
      id: "r-1170",
      guest_name: "Jonas Peeters",
      guest_email: "jonas.peeters@kuleuven.be",
      rsvped: "7 Dec, 17:25",
    },
    {
      id: "r-1166",
      guest_name: "Saoirse Byrne",
      guest_email: "saoirse.byrne@eircom.net",
      rsvped: "6 Dec, 12:58",
    },
    {
      id: "r-1161",
      guest_name: "Lukas Brandt",
      guest_email: "lukas.brandt@posteo.de",
      rsvped: "5 Dec, 19:11",
    },
    {
      id: "r-1155",
      guest_name: "Amandine Clerc",
      guest_email: "amandine.clerc@laposte.net",
      rsvped: "4 Dec, 10:33",
    },
    {
      id: "r-1148",
      guest_name: "Ravi Chandrasekar",
      guest_email: "ravi.chandrasekar@protonmail.com",
      rsvped: "3 Dec, 15:47",
    },
  ];

  guests = signal(this.seed);
  view = signal("ready");
  query = signal("");
  confirmId = signal(null);
  flash = signal(null);
  checkedAt = signal("14:32");

  filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    const list = this.guests();
    if (!q) return list;
    return list.filter(
      (g) => g.guest_name.toLowerCase().includes(q) || g.guest_email.toLowerCase().includes(q),
    );
  });

  spotsLeft = computed(() => Math.max(0, this.maxGuests - this.guests().length));
  countLabel = computed(() => this.guests().length + " of " + this.maxGuests);
  spotsLabel = computed(() => {
    const left = this.spotsLeft();
    if (left === 0) return "Full, no further RSVPs accepted";
    if (left === 1) return "1 spot left";
    return left + " spots left";
  });

  seats = computed(() => {
    const taken = this.guests().length;
    const out = [];
    for (let i = 0; i < this.maxGuests; i++) out.push({ i: i, taken: i < taken });
    return out;
  });

  get surface() {
    return "color-mix(in srgb, white 62%, " + this.brand.backgroundColor + ")";
  }
  get line() {
    return "color-mix(in srgb, " + this.brand.primaryColor + " 20%, transparent)";
  }
  get muted() {
    return "color-mix(in srgb, " + this.brand.primaryColor + " 80%, transparent)";
  }
  get softAccent() {
    return "color-mix(in srgb, " + this.brand.accentColor + " 10%, transparent)";
  }

  isPreview(key) {
    if (key === "empty") return this.view() === "ready" && this.guests().length === 0;
    if (key === "ready") return this.view() === "ready" && this.guests().length > 0;
    return this.view() === key;
  }

  preview(key) {
    this.confirmId.set(null);
    this.flash.set(null);
    this.query.set("");
    if (key === "empty") {
      this.guests.set([]);
      this.view.set("ready");
      return;
    }
    if (key === "ready") this.guests.set(this.seed);
    this.view.set(key);
  }

  removeGuest(id) {
    const guest = this.guests().find((g) => g.id === id);
    this.guests.set(this.guests().filter((g) => g.id !== id));
    this.confirmId.set(null);
    if (guest) {
      this.flash.set(
        guest.guest_name +
          " was removed. Their name and email are deleted from this list, and the spot is open again first come.",
      );
    }
  }

  exportCsv() {
    const rows = this.guests().length;
    if (rows === 0) {
      this.flash.set(
        "guests-winter-supper-club.csv downloaded with the header row only. No guest has RSVP’d yet.",
      );
      return;
    }
    this.flash.set(
      "guests-winter-supper-club.csv downloaded with " +
        rows +
        " guests: name and email, one row each.",
    );
  }

  refreshCounts() {
    this.checkedAt.set("15:07");
    this.flash.set(
      "Counts refreshed. " +
        this.guests().length +
        " of " +
        this.maxGuests +
        " spots confirmed for Winter supper club.",
    );
  }

  retry() {
    this.view.set("ready");
    this.guests.set(this.seed);
    this.flash.set("Guest list loaded. " + this.seed.length + " confirmed guests.");
  }
}
