// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Component, signal, computed } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<style>
  .scr :focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; }
  .scr .hero :focus-visible { outline-color: var(--ring-alt); }
  .evt { transition: background-color 300ms cubic-bezier(0.5,0,0.1,1), border-color 300ms cubic-bezier(0.5,0,0.1,1); }
  .evt:hover { background-color: var(--hv); }
  .pop { animation: popIn 300ms cubic-bezier(0.5,0,0.1,1) both; }
  @keyframes popIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
  .bar { transition: width 350ms cubic-bezier(0.5,0,0.1,1); }
  @media (prefers-reduced-motion: reduce) {
    .scr *, .scr *::before, .scr *::after { animation-duration: 1ms !important; transition-duration: 1ms !important; }
  }
</style>

<div class="scr min-h-screen pb-[28px]" [style]="rootStyle">
  <div class="mx-auto flex w-full max-w-5xl flex-col gap-[28px] px-[18px] pt-[28px]">

    <section class="hero rounded-[28px] p-[28px]" [style]="heroStyle">
      <div class="flex flex-wrap items-start justify-between gap-[18px]">
        <div class="max-w-[420px]">
          <p class="text-[13px]" style="opacity:.75">Signed in as susan.raya&#64;quorq.ai</p>
          <h1 class="mt-[4px] text-[30px] leading-tight" [style.font-family]="brand.fontHeading">My events</h1>
          <p class="mt-[10px] text-[15px] leading-relaxed" style="opacity:.82">{{ heroLine() }}</p>
        </div>
        <div class="flex flex-wrap items-center gap-[10px]">
          <button uiButton type="button" class="min-h-[44px] rounded-full px-[20px] text-[14px] font-semibold" [style]="ctaStyle" (click)="openCreate()">
            <ui-icon name="Plus" class="h-4 w-4" aria-hidden="true"></ui-icon>
            Create event
          </button>
          <button uiButton variant="ghost" type="button" class="min-h-[44px] rounded-full border px-[20px] text-[14px]" [style]="onDarkStyle" (click)="openSignOut()">
            Sign out
          </button>
        </div>
      </div>

      <dl class="mt-[20px] grid grid-cols-2 gap-[14px] sm:grid-cols-4" style="font-variant-numeric: tabular-nums">
        @for (s of heroStats(); track s.label) {
          <div class="rounded-[28px] border px-[20px] py-[14px]" [style]="statStyle">
            <dt class="text-[13px]" style="opacity:.75">{{ s.label }}</dt>
            <dd class="mt-[4px] text-[26px] leading-none" [style.font-family]="brand.fontHeading">{{ s.value }}</dd>
          </div>
        }
      </dl>

      <p class="mt-[18px] flex flex-wrap items-center gap-[10px] text-[13px]" style="opacity:.75">
        <ui-icon name="Clock" class="h-4 w-4" aria-hidden="true"></ui-icon>
        <span>Your session ends after 30 minutes without activity. {{ sessionLeft() }} minutes left.</span>
        <button uiButton variant="ghost" size="sm" type="button" class="min-h-[44px] rounded-full border px-[14px] text-[13px]" [style]="onDarkStyle" (click)="keepSession()">Stay signed in</button>
      </p>
    </section>

    @if (signOutOpen()) {
      <div class="pop rounded-[28px] border p-[20px]" [style]="panelStyle" role="alertdialog" aria-label="Confirm sign out" tabindex="-1" (keydown.escape)="signOutOpen.set(false)">
        <div class="flex flex-wrap items-center justify-between gap-[14px]">
          <p class="max-w-[420px] text-[15px]">Sign out of rsvp angular springboot? Your events stay on the server. You will need your email and password to get back in.</p>
          <span class="flex gap-[10px]">
            <button uiButton variant="secondary" type="button" class="min-h-[44px] rounded-full px-[20px] text-[14px]" (click)="signOutOpen.set(false)">Stay here</button>
            <button uiButton type="button" class="min-h-[44px] rounded-full px-[20px] text-[14px] font-semibold" [style]="ctaStyle" (click)="navigate('sign-in')">Sign out</button>
          </span>
        </div>
      </div>
    }

    @if (notice()) {
      <p class="pop flex items-center justify-between gap-[14px] rounded-full border px-[20px] py-[10px] text-[14px]" [style]="panelStyle" aria-live="polite">
        <span class="flex items-center gap-[10px]">
          <ui-icon name="CheckCircle" class="h-4 w-4" [style.color]="brand.accentColor" aria-hidden="true"></ui-icon>
          {{ notice() }}
        </span>
        <button uiButton variant="ghost" size="sm" type="button" class="min-h-[44px] rounded-full" aria-label="Dismiss this message" (click)="notice.set(null)">
          <ui-icon name="X" class="h-4 w-4" aria-hidden="true"></ui-icon>
        </button>
      </p>
    }

    <div class="flex flex-wrap items-center justify-between gap-[14px] rounded-full border px-[20px] py-[10px] text-[13px]" [style]="panelStyle">
      <span class="flex items-center gap-[10px]">
        @if (loading()) {
          <ui-icon name="Clock" class="h-4 w-4" aria-hidden="true"></ui-icon> Reading the latest counts from the server
        } @else if (stale()) {
          <ui-icon name="AlertCircle" class="h-4 w-4" aria-hidden="true"></ui-icon> Counts were read {{ updatedAt() }}. New RSVPs may not be shown yet.
        } @else {
          <ui-icon name="CheckCircle" class="h-4 w-4" aria-hidden="true"></ui-icon> Counts are current as of {{ updatedAt() }}.
        }
      </span>
      <button uiButton variant="secondary" size="sm" type="button" class="min-h-[44px] rounded-full px-[14px] text-[13px]" [disabled]="loading()" (click)="refresh()">
        {{ loading() ? 'Refreshing' : 'Refresh counts' }}
      </button>
    </div>

    @if (formOpen()) {
      <div uiCard class="pop rounded-[28px] border p-[28px]" [style]="panelStyle">
        <div uiCardHeader class="p-0">
          <h2 uiCardTitle class="text-[26px] leading-tight" [style.font-family]="brand.fontHeading">{{ editingId() ? 'Edit event' : 'Create an event' }}</h2>
          <p uiCardDescription class="mt-[4px] max-w-[420px] text-[14px]" [style.color]="muted">
            {{ editingId() ? 'The public link stays the same, so invites already sent keep working.' : 'We make a public RSVP link as soon as you save. Guests never need an account.' }}
          </p>
        </div>

        <div uiCardContent class="mt-[20px] grid gap-[18px] p-0 sm:grid-cols-2">
          <div class="flex flex-col gap-[4px]">
            <label uiLabel for="f-name" class="text-[13px]">Event name</label>
            <input uiInput id="f-name" class="min-h-[44px] rounded-full border px-[20px] text-[16px]" [style]="fieldStyle" [(ngModel)]="fName" name="name" [attr.aria-invalid]="errors().name ? 'true' : null" />
            @if (errors().name) {
              <span class="flex items-center gap-[4px] text-[13px]" [style.color]="brand.accentColor">
                <ui-icon name="AlertCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>{{ errors().name }}
              </span>
            }
          </div>

          <div class="flex flex-col gap-[4px]">
            <label uiLabel for="f-date" class="text-[13px]">Date</label>
            <input uiInput id="f-date" type="date" class="min-h-[44px] rounded-full border px-[20px] text-[16px]" [style]="fieldStyle" [(ngModel)]="fDate" name="event_date" [attr.aria-invalid]="errors().date ? 'true' : null" />
            @if (errors().date) {
              <span class="flex items-center gap-[4px] text-[13px]" [style.color]="brand.accentColor">
                <ui-icon name="AlertCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>{{ errors().date }}
              </span>
            }
          </div>

          <div class="flex flex-col gap-[4px]">
            <label uiLabel for="f-place" class="text-[13px]">Place</label>
            <input uiInput id="f-place" class="min-h-[44px] rounded-full border px-[20px] text-[16px]" [style]="fieldStyle" [(ngModel)]="fPlace" name="place" [attr.aria-invalid]="errors().place ? 'true' : null" />
            @if (errors().place) {
              <span class="flex items-center gap-[4px] text-[13px]" [style.color]="brand.accentColor">
                <ui-icon name="AlertCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>{{ errors().place }}
              </span>
            }
          </div>

          <div class="flex flex-col gap-[4px]">
            <label uiLabel for="f-max" class="text-[13px]">Maximum guests</label>
            <input uiInput id="f-max" type="number" min="1" class="min-h-[44px] rounded-full border px-[20px] text-[16px]" style="font-variant-numeric: tabular-nums" [style.background-color]="surface" [style.border-color]="line" [style.color]="brand.primaryColor" [(ngModel)]="fMax" name="max_guests" [attr.aria-invalid]="errors().max ? 'true' : null" />
            @if (errors().max) {
              <span class="flex items-center gap-[4px] text-[13px]" [style.color]="brand.accentColor">
                <ui-icon name="AlertCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>{{ errors().max }}
              </span>
            }
          </div>
        </div>

        @if (capacityWarning()) {
          <p class="pop mt-[18px] flex items-start gap-[10px] rounded-[28px] border px-[20px] py-[14px] text-[14px]" [style]="warnStyle" role="status">
            <ui-icon name="AlertCircle" class="mt-[4px] h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
            <span>{{ capacityWarning() }}</span>
          </p>
        }

        <div uiCardFooter class="mt-[20px] flex flex-wrap items-center gap-[10px] p-0">
          <button uiButton type="button" class="min-h-[44px] rounded-full px-[20px] text-[14px] font-semibold" [style]="ctaStyle" (click)="save()">
            {{ editingId() ? 'Save changes' : 'Create event' }}
          </button>
          <button uiButton variant="ghost" type="button" class="min-h-[44px] rounded-full border px-[20px] text-[14px]" [style.border-color]="line" (click)="closeForm()">Cancel</button>
        </div>
      </div>
    }

    <section class="flex flex-col gap-[18px]">
      <div class="flex flex-wrap items-end justify-between gap-[18px]">
        <h2 class="text-[26px] leading-tight" [style.font-family]="brand.fontHeading">Your events</h2>
        <div class="flex w-full max-w-[420px] flex-col gap-[4px]">
          <label uiLabel for="q" class="text-[13px]" [style.color]="muted">Find an event by name or place</label>
          <input uiInput id="q" type="search" class="min-h-[44px] rounded-full border px-[20px] text-[16px]" [style]="fieldStyle" [(ngModel)]="query" name="q" />
        </div>
      </div>

      <ui-tabs [tabs]="tabs()" [(value)]="tab"></ui-tabs>

      @if (loading()) {
        <ul class="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
          @for (s of [1,2,3]; track s) {
            <li class="animate-pulse rounded-[28px] border p-[20px]" [style]="cardStyle">
              <div class="h-[14px] w-1/3 rounded-full" [style.background-color]="track"></div>
              <div class="mt-[14px] h-[18px] w-3/4 rounded-full" [style.background-color]="track"></div>
              <div class="mt-[10px] h-[14px] w-1/2 rounded-full" [style.background-color]="track"></div>
              <div class="mt-[20px] h-[10px] w-full rounded-full" [style.background-color]="track"></div>
              <div class="mt-[20px] h-[44px] w-full rounded-full" [style.background-color]="track"></div>
            </li>
          }
        </ul>
      } @else if (events().length === 0) {
        <ui-empty title="No events yet" description="Create your first event and we will make a public RSVP link you can paste into an invite.">
          <button uiButton type="button" class="min-h-[44px] rounded-full px-[20px] text-[14px] font-semibold" [style]="ctaStyle" (click)="openCreate()">Create event</button>
        </ui-empty>
      } @else if (visible().length === 0) {
        <ui-empty title="Nothing matches that" description="No event in this list matches your search or the filter you picked. Try another word, or show every event.">
          <button uiButton variant="secondary" type="button" class="min-h-[44px] rounded-full px-[20px] text-[14px]" (click)="clearFilters()">Show all events</button>
        </ui-empty>
      } @else {
        <ul class="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
          @for (e of visible(); track e.id) {
            <li class="evt pop flex flex-col gap-[14px] rounded-[28px] border p-[20px]" [style]="cardStyle">
              <div class="flex items-center justify-between gap-[10px]">
                <span uiBadge class="flex items-center gap-[4px] rounded-full border px-[14px] py-[4px] text-[13px]" [style]="badgeStyle(e)">
                  <ui-icon [name]="statusIcon(e)" class="h-4 w-4" aria-hidden="true"></ui-icon>
                  {{ statusLabel(e) }}
                </span>
                <span class="text-[13px]" style="font-variant-numeric: tabular-nums" [style.color]="muted">{{ fmt(e.event_date) }}</span>
              </div>

              <div>
                <h3 class="text-[16px] font-semibold" [style.font-family]="brand.fontHeading">{{ e.name }}</h3>
                <p class="mt-[4px] text-[13px]" [style.color]="muted">{{ e.place }}</p>
              </div>

              <div>
                <p class="flex items-baseline gap-[4px]" style="font-variant-numeric: tabular-nums">
                  <span class="text-[26px] leading-none" [style.font-family]="brand.fontHeading">{{ e.confirmed }}</span>
                  <span class="text-[14px]" [style.color]="muted">of {{ e.max_guests }} guests confirmed</span>
                </p>
                <div class="mt-[10px] h-[10px] w-full overflow-hidden rounded-full" [style.background-color]="track" aria-hidden="true">
                  <div class="bar h-full rounded-full" [style.width.%]="pct(e)" [style.background-color]="barColor(e)"></div>
                </div>
              </div>

              <div class="flex items-center justify-between gap-[10px] rounded-full border px-[14px] py-[4px]" [style.border-color]="line">
                <span class="truncate text-[13px]" [style.color]="muted">/e/{{ e.public_token }}</span>
                <button uiButton variant="ghost" size="sm" type="button" class="min-h-[44px] shrink-0 rounded-full px-[14px] text-[13px]" [attr.aria-label]="'Copy the public RSVP link for ' + e.name" (click)="copyLink(e)">
                  @if (copiedId() === e.id) {
                    <ui-icon name="Check" class="h-4 w-4" aria-hidden="true"></ui-icon> Copied
                  } @else {
                    <ui-icon name="Upload" class="h-4 w-4" aria-hidden="true"></ui-icon> Copy link
                  }
                </button>
              </div>

              @if (confirmDeleteId() === e.id) {
                <div class="pop rounded-[28px] border px-[14px] py-[14px]" [style]="warnStyle" role="alertdialog" [attr.aria-label]="'Confirm deleting ' + e.name" tabindex="-1" (keydown.escape)="confirmDeleteId.set(null)">
                  <p class="text-[13px]">Delete this event? Its guest list and public link go with it, and the link stops accepting RSVPs.</p>
                  <div class="mt-[10px] flex flex-wrap gap-[10px]">
                    <button uiButton variant="secondary" size="sm" type="button" class="min-h-[44px] rounded-full px-[14px] text-[13px]" (click)="confirmDeleteId.set(null)">Keep event</button>
                    <button uiButton size="sm" type="button" class="min-h-[44px] rounded-full px-[14px] text-[13px] font-semibold" [style]="ctaStyle" (click)="remove(e)">Delete event</button>
                  </div>
                </div>
              } @else {
                <div class="mt-auto flex flex-wrap items-center gap-[10px] pt-[4px]">
                  <button uiButton variant="secondary" size="sm" type="button" class="min-h-[44px] rounded-full px-[14px] text-[13px]" (click)="navigate('event-guests')">
                    Guest list
                    <ui-icon name="ChevronRight" class="h-4 w-4" aria-hidden="true"></ui-icon>
                  </button>
                  <button uiButton variant="ghost" size="sm" type="button" class="min-h-[44px] rounded-full px-[14px] text-[13px]" (click)="openEdit(e)">
                    <ui-icon name="Edit" class="h-4 w-4" aria-hidden="true"></ui-icon> Edit
                  </button>
                  <button uiButton variant="ghost" size="sm" type="button" class="ml-auto min-h-[44px] rounded-full px-[14px]" [attr.aria-label]="'Delete ' + e.name" (click)="confirmDeleteId.set(e.id)">
                    <ui-icon name="Trash" class="h-4 w-4" aria-hidden="true"></ui-icon>
                  </button>
                </div>
              }
            </li>
          }
        </ul>
      }

      <p class="max-w-[420px] text-[13px]" [style.color]="muted">
        Guest names and emails are kept only for the event they RSVP'd to. Deleting an event removes its guest list from the server.
      </p>
    </section>
  </div>
</div>
`;

@Component({
  selector: "app-events-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  today = "2026-12-11";
  months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  events = signal([
    {
      id: "ev-4412",
      name: "Winter Supper Club",
      event_date: "2026-12-18",
      place: "The Clove Rooms, Leeds",
      max_guests: 40,
      confirmed: 38,
      public_token: "wsc-18dec",
    },
    {
      id: "ev-4388",
      name: "Wreath Making, Saturday Morning",
      event_date: "2026-12-20",
      place: "Rosewood Studio, Harrogate",
      max_guests: 12,
      confirmed: 12,
      public_token: "wreath-20dec",
    },
    {
      id: "ev-4357",
      name: "Carols and Mulled Wine",
      event_date: "2026-12-23",
      place: "St Anne's Hall, Otley",
      max_guests: 80,
      confirmed: 51,
      public_token: "carols-23dec",
    },
    {
      id: "ev-4301",
      name: "New Year Table Styling",
      event_date: "2027-01-09",
      place: "Granary Wharf Studio, Leeds",
      max_guests: 24,
      confirmed: 7,
      public_token: "table-09jan",
    },
    {
      id: "ev-4290",
      name: "Supplier Tasting Morning",
      event_date: "2027-01-22",
      place: "Kirkgate Market Hall, Leeds",
      max_guests: 30,
      confirmed: 0,
      public_token: "tasting-22jan",
    },
    {
      id: "ev-4155",
      name: "Autumn Dahlia Walk",
      event_date: "2026-11-08",
      place: "Temple Newsam Gardens, Leeds",
      max_guests: 25,
      confirmed: 25,
      public_token: "dahlia-08nov",
    },
    {
      id: "ev-4098",
      name: "Open Evening at Beck House",
      event_date: "2026-10-30",
      place: "Beck House, Ilkley",
      max_guests: 60,
      confirmed: 44,
      public_token: "beck-30oct",
    },
  ]);

  query = signal("");
  tab = signal("all");
  formOpen = signal(false);
  editingId = signal(null);
  fName = signal("");
  fDate = signal("");
  fPlace = signal("");
  fMax = signal("");
  errors = signal({});
  notice = signal(null);
  confirmDeleteId = signal(null);
  copiedId = signal(null);
  loading = signal(false);
  stale = signal(true);
  updatedAt = signal("3 minutes ago");
  signOutOpen = signal(false);
  sessionLeft = signal(26);
  seq = signal(4500);

  get line() {
    return (
      "color-mix(in srgb, " + this.brand.primaryColor + " 22%, " + this.brand.backgroundColor + ")"
    );
  }
  get muted() {
    return (
      "color-mix(in srgb, " + this.brand.primaryColor + " 72%, " + this.brand.backgroundColor + ")"
    );
  }
  get surface() {
    return (
      "color-mix(in srgb, " + this.brand.primaryColor + " 5%, " + this.brand.backgroundColor + ")"
    );
  }
  get track() {
    return (
      "color-mix(in srgb, " + this.brand.primaryColor + " 16%, " + this.brand.backgroundColor + ")"
    );
  }
  get hover() {
    return (
      "color-mix(in srgb, " + this.brand.primaryColor + " 10%, " + this.brand.backgroundColor + ")"
    );
  }

  get rootStyle() {
    return (
      "--ring:" +
      this.brand.accentColor +
      ";--ring-alt:" +
      this.brand.backgroundColor +
      ";--hv:" +
      this.hover +
      ";background-color:" +
      this.brand.backgroundColor +
      ";color:" +
      this.brand.primaryColor +
      ";font-family:" +
      this.brand.fontBody +
      ";"
    );
  }
  get heroStyle() {
    return (
      "background-color:" + this.brand.primaryColor + ";color:" + this.brand.backgroundColor + ";"
    );
  }
  get ctaStyle() {
    return (
      "background-color:" +
      this.brand.accentColor +
      ";color:" +
      this.brand.backgroundColor +
      ";border-color:" +
      this.brand.accentColor +
      ";"
    );
  }
  get onDarkStyle() {
    return (
      "border-color:color-mix(in srgb, " +
      this.brand.backgroundColor +
      " 45%, transparent);color:" +
      this.brand.backgroundColor +
      ";background-color:transparent;"
    );
  }
  get statStyle() {
    return "border-color:color-mix(in srgb, " + this.brand.backgroundColor + " 30%, transparent);";
  }
  get panelStyle() {
    return (
      "background-color:" +
      this.surface +
      ";border-color:" +
      this.line +
      ";color:" +
      this.brand.primaryColor +
      ";"
    );
  }
  get cardStyle() {
    return "background-color:transparent;border-color:" + this.line + ";";
  }
  get fieldStyle() {
    return (
      "background-color:" +
      this.surface +
      ";border-color:" +
      this.line +
      ";color:" +
      this.brand.primaryColor +
      ";"
    );
  }
  get warnStyle() {
    return (
      "background-color:color-mix(in srgb, " +
      this.brand.accentColor +
      " 10%, " +
      this.brand.backgroundColor +
      ");border-color:color-mix(in srgb, " +
      this.brand.accentColor +
      " 40%, " +
      this.brand.backgroundColor +
      ");color:" +
      this.brand.primaryColor +
      ";"
    );
  }

  statusKey(e) {
    if (e.event_date < this.today) return "past";
    return e.confirmed >= e.max_guests ? "full" : "open";
  }
  statusLabel(e) {
    const k = this.statusKey(e);
    return k === "past" ? "Past" : k === "full" ? "Full" : "Taking RSVPs";
  }
  statusIcon(e) {
    const k = this.statusKey(e);
    return k === "past" ? "Clock" : k === "full" ? "Users" : "Check";
  }
  badgeStyle(e) {
    const k = this.statusKey(e);
    if (k === "full")
      return (
        "background-color:" +
        this.brand.accentColor +
        ";border-color:" +
        this.brand.accentColor +
        ";color:" +
        this.brand.backgroundColor +
        ";"
      );
    if (k === "past")
      return (
        "background-color:transparent;border-color:" + this.line + ";color:" + this.muted + ";"
      );
    return (
      "background-color:transparent;border-color:" +
      this.brand.accentColor +
      ";color:" +
      this.brand.accentColor +
      ";"
    );
  }
  barColor(e) {
    return this.statusKey(e) === "past" ? this.muted : this.brand.accentColor;
  }
  pct(e) {
    return e.max_guests ? Math.min(100, Math.round((e.confirmed / e.max_guests) * 100)) : 0;
  }
  fmt(iso) {
    const p = iso.split("-");
    return Number(p[2]) + " " + this.months[Number(p[1]) - 1] + " " + p[0];
  }

  upcoming = computed(() => this.events().filter((e) => e.event_date >= this.today));

  heroStats = computed(() => {
    const up = this.upcoming();
    const confirmed = up.reduce((n, e) => n + e.confirmed, 0);
    const open = up.reduce((n, e) => n + Math.max(0, e.max_guests - e.confirmed), 0);
    const full = up.filter((e) => e.confirmed >= e.max_guests).length;
    return [
      { label: "Events coming up", value: up.length },
      { label: "Guests confirmed", value: confirmed },
      { label: "Spots still open", value: open },
      { label: "Events now full", value: full },
    ];
  });

  heroLine = computed(() => {
    const n = this.events().length;
    if (n === 0) return "Nothing on the calendar yet. Create an event and share its link.";
    const up = this.upcoming().length;
    return (
      up +
      (up === 1 ? " event still to come, " : " events still to come, ") +
      this.upcoming().reduce((s, e) => s + e.confirmed, 0) +
      " guests confirmed. Only you can see this list."
    );
  });

  tabs = computed(() => {
    const all = this.events();
    const n = (k) => all.filter((e) => this.statusKey(e) === k).length;
    return [
      { value: "all", key: "all", label: "All (" + all.length + ")" },
      { value: "open", key: "open", label: "Taking RSVPs (" + n("open") + ")" },
      { value: "full", key: "full", label: "Full (" + n("full") + ")" },
      { value: "past", key: "past", label: "Past (" + n("past") + ")" },
    ];
  });

  visible = computed(() => {
    const q = this.query().trim().toLowerCase();
    const t = this.tab();
    return this.events()
      .filter((e) => t === "all" || this.statusKey(e) === t)
      .filter((e) => !q || (e.name + " " + e.place).toLowerCase().includes(q))
      .slice()
      .sort((a, b) => {
        const pa = this.statusKey(a) === "past" ? 1 : 0;
        const pb = this.statusKey(b) === "past" ? 1 : 0;
        if (pa !== pb) return pa - pb;
        return pa
          ? b.event_date.localeCompare(a.event_date)
          : a.event_date.localeCompare(b.event_date);
      });
  });

  capacityWarning = computed(() => {
    const id = this.editingId();
    if (!id) return null;
    const e = this.events().find((x) => x.id === id);
    const max = Number(this.fMax());
    if (!e || !max || max >= e.confirmed) return null;
    return (
      "This event already has " +
      e.confirmed +
      " confirmed guests. Those guests keep their spots, but no further RSVPs are accepted until the count falls below " +
      max +
      "."
    );
  });

  clearFilters() {
    this.query.set("");
    this.tab.set("all");
  }

  openCreate() {
    this.editingId.set(null);
    this.fName.set("");
    this.fDate.set("");
    this.fPlace.set("");
    this.fMax.set("");
    this.errors.set({});
    this.formOpen.set(true);
  }

  openEdit(e) {
    this.editingId.set(e.id);
    this.fName.set(e.name);
    this.fDate.set(e.event_date);
    this.fPlace.set(e.place);
    this.fMax.set(String(e.max_guests));
    this.errors.set({});
    this.formOpen.set(true);
  }

  closeForm() {
    this.formOpen.set(false);
    this.editingId.set(null);
    this.errors.set({});
  }

  save() {
    const name = this.fName().trim();
    const date = this.fDate();
    const place = this.fPlace().trim();
    const raw = String(this.fMax()).trim();
    const max = Number(raw);
    const errs = {};
    if (!name) errs.name = "Give the event a name your guests will recognise.";
    if (!date) errs.date = "Pick the date the event takes place.";
    if (!place) errs.place = "Add where guests should turn up.";
    if (!raw || isNaN(max) || max < 1) errs.max = "Maximum guests must be a number of 1 or more.";
    this.errors.set(errs);
    if (Object.keys(errs).length) return;

    const id = this.editingId();
    if (id) {
      this.events.update((list) =>
        list.map((e) =>
          e.id === id ? { ...e, name: name, event_date: date, place: place, max_guests: max } : e,
        ),
      );
      this.notice.set("Saved changes to " + name + ". The public link is unchanged.");
    } else {
      const n = this.seq() + 1;
      this.seq.set(n);
      const slug = name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
        .slice(0, 16);
      const token =
        slug + "-" + date.slice(8, 10) + this.months[Number(date.slice(5, 7)) - 1].toLowerCase();
      this.events.update((list) => [
        {
          id: "ev-" + n,
          name: name,
          event_date: date,
          place: place,
          max_guests: max,
          confirmed: 0,
          public_token: token,
        },
        ...list,
      ]);
      this.tab.set("all");
      this.query.set("");
      this.notice.set("Created " + name + ". Share /e/" + token + " to start collecting RSVPs.");
    }
    this.closeForm();
  }

  remove(e) {
    this.events.update((list) => list.filter((x) => x.id !== e.id));
    this.confirmDeleteId.set(null);
    this.notice.set(
      "Deleted " + e.name + ". Its guest list and public link are gone from the server.",
    );
  }

  copyLink(e) {
    const link = "https://rsvp.example/e/" + e.public_token;
    try {
      if (navigator && navigator.clipboard) navigator.clipboard.writeText(link);
    } catch (err) {
      // clipboard refused: the link stays visible on the card so it can be copied by hand
    }
    this.copiedId.set(e.id);
    this.notice.set("Public link for " + e.name + " copied. Paste it into your invite.");
  }

  refresh() {
    if (this.loading()) return;
    this.loading.set(true);
    setTimeout(() => {
      this.events.update((list) =>
        list.map((e) =>
          e.id === "ev-4357" ? { ...e, confirmed: Math.min(e.max_guests, e.confirmed + 2) } : e,
        ),
      );
      this.loading.set(false);
      this.stale.set(false);
      this.updatedAt.set("just now");
      this.notice.set("Counts refreshed. Carols and Mulled Wine picked up 2 RSVPs.");
    }, 700);
  }

  keepSession() {
    this.sessionLeft.set(30);
    this.notice.set("Session extended. You have 30 minutes before you are signed out.");
  }

  openSignOut() {
    this.confirmDeleteId.set(null);
    this.signOutOpen.set(true);
  }
}
