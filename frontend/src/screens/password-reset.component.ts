// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.

import { Component, signal, computed, effect } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<style>
  @keyframes bloomIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
  .bloom { animation: bloomIn 350ms cubic-bezier(0.5, 0, 0.1, 1) both; }
  .pr-focus:focus-visible { outline-width: 2px; outline-style: solid; outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) { .bloom { animation: none; } }
</style>

<section class="min-h-full px-[20px] py-[28px]"
  [style.background-color]="brand.backgroundColor"
  [style.color]="brand.primaryColor"
  [style.font-family]="brand.fontBody">

  <div class="mx-auto w-full max-w-[880px]">

    <header class="max-w-[520px]">
      <h1 class="text-[30px] leading-[1.15]" [style.font-family]="brand.fontHeading">Reset your password</h1>
      <p class="mt-[10px] text-[16px] leading-[1.5]" [style.color]="muted">
        Send a one-time link to your organiser email, or set a new password if you already opened one.
        A link lasts 60 minutes and works once.
      </p>
    </header>

    <div class="my-[28px] flex items-center gap-[10px]" aria-hidden="true">
      <span class="h-px flex-1" [style.background-color]="hairline"></span>
      <span class="h-[10px] w-[10px] rotate-45 rounded-[4px] border" [style.border-color]="brand.accentColor"></span>
      <span class="h-px flex-1" [style.background-color]="hairline"></span>
    </div>

    <div class="grid items-start gap-[28px] md:grid-cols-[420px_1fr]">

      <div class="w-full max-w-[420px] rounded-[28px] border p-[20px] sm:p-[28px]"
        [style.background-color]="surface" [style.border-color]="hairline">

        <ui-tabs [tabs]="tabs" [(value)]="tab"></ui-tabs>

        <div class="mt-[20px]" role="region" aria-label="Password reset steps">

          @if (tab() === 'request') {
            @if (reqState() !== 'sent') {
              <form class="bloom" (ngSubmit)="sendLink()">
                <h2 class="text-[16px] font-semibold" [style.font-family]="brand.fontHeading">Email me a reset link</h2>
                <p class="mt-[4px] text-[13px] leading-[1.5]" [style.color]="muted">
                  We send the link only if this address has an organiser account, so the reply looks the same either way.
                </p>

                <div class="mt-[18px]">
                  <label uiLabel for="reset-email" class="text-[14px] font-medium">Email address</label>
                  <p id="reset-email-help" class="mt-[4px] text-[13px]" [style.color]="muted">Carried over from the sign-in page. Change it if you used another inbox.</p>
                  <input uiInput id="reset-email" name="email" type="email" autocomplete="email"
                    class="pr-focus mt-[10px] w-full rounded-full border px-[18px] py-[10px] text-[16px]"
                    [style.background-color]="inputBg" [style.border-color]="hairline"
                    [style.color]="brand.primaryColor" [style.outline-color]="brand.accentColor"
                    [(ngModel)]="email"
                    [attr.aria-invalid]="emailError() ? 'true' : null"
                    [attr.aria-describedby]="emailError() ? 'reset-email-error' : 'reset-email-help'">
                  @if (emailError()) {
                    <p id="reset-email-error" class="bloom mt-[10px] flex items-start gap-[4px] text-[13px] leading-[1.5]" [style.color]="brand.accentColor">
                      <ui-icon name="AlertCircle" class="mt-[4px] h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
                      <span>{{ emailError() }}</span>
                    </p>
                  }
                </div>

                <button uiButton type="submit" [disabled]="reqState() === 'sending'"
                  class="pr-focus mt-[20px] min-h-[44px] w-full rounded-full px-[18px] text-[15px] font-semibold transition-opacity duration-300 disabled:opacity-60"
                  [style.background-color]="brand.accentColor" [style.color]="onAccent" [style.outline-color]="brand.primaryColor">
                  {{ reqState() === 'sending' ? 'Sending the link' : 'Send the reset link' }}
                </button>
              </form>
            } @else {
              <div class="bloom" aria-live="polite">
                <span class="flex h-[28px] w-[28px] items-center justify-center rounded-full border" [style.border-color]="brand.accentColor" [style.color]="brand.accentColor">
                  <ui-icon name="CheckCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>
                </span>
                <h2 class="mt-[14px] text-[16px] font-semibold" [style.font-family]="brand.fontHeading">Check your inbox</h2>
                <p class="mt-[10px] text-[15px] leading-[1.5]" [style.color]="muted">
                  If an account exists for <span class="font-semibold" [style.color]="brand.primaryColor">{{ email() }}</span>,
                  a reset link is on its way. It stops working at
                  <span style="font-variant-numeric: tabular-nums" class="font-semibold" [style.color]="brand.primaryColor">{{ expiresAt() }}</span> today.
                </p>
                <p class="mt-[10px] text-[13px] leading-[1.5]" [style.color]="muted">
                  Nothing after a few minutes? Look in spam for mail from the rsvp angular springboot mailer.
                </p>

                @if (resendError()) {
                  <p class="bloom mt-[14px] flex items-start gap-[10px] rounded-[28px] border p-[14px] text-[13px] leading-[1.5]"
                    [style.border-color]="brand.accentColor" [style.color]="brand.primaryColor" aria-live="assertive">
                    <ui-icon name="Clock" class="mt-[4px] h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
                    <span style="font-variant-numeric: tabular-nums">{{ resendError() }}</span>
                  </p>
                }

                <div class="mt-[20px] flex flex-wrap gap-[10px]">
                  <button uiButton type="button" (click)="resend()"
                    class="pr-focus min-h-[44px] rounded-full border px-[18px] text-[15px] font-semibold"
                    [style.border-color]="brand.primaryColor" [style.color]="brand.primaryColor" [style.outline-color]="brand.accentColor">
                    Resend the link
                  </button>
                  <button uiButton type="button" (click)="editEmail()"
                    class="pr-focus min-h-[44px] rounded-full px-[18px] text-[15px] underline underline-offset-4"
                    [style.color]="muted" [style.outline-color]="brand.accentColor">
                    Use a different email
                  </button>
                </div>
              </div>
            }
          }

          @if (tab() === 'reset') {
            @switch (linkState()) {
              @case ('checking') {
                <div class="bloom" aria-live="polite">
                  <p class="text-[13px]" [style.color]="muted">Checking your link</p>
                  <div class="mt-[14px] animate-pulse">
                    <div class="h-[14px] w-[180px] rounded-full" [style.background-color]="hairline"></div>
                    <div class="mt-[18px] h-[44px] w-full rounded-full" [style.background-color]="hairline"></div>
                    <div class="mt-[14px] h-[44px] w-full rounded-full" [style.background-color]="hairline"></div>
                    <div class="mt-[20px] h-[44px] w-full rounded-full" [style.background-color]="hairline"></div>
                  </div>
                </div>
              }
              @case ('valid') {
                <form class="bloom" (ngSubmit)="savePassword()">
                  <p class="flex items-center gap-[10px] text-[13px]">
                    <span uiBadge variant="success" class="inline-flex items-center gap-[4px] rounded-full px-[10px] py-[4px]">
                      <ui-icon name="Check" class="h-4 w-4" aria-hidden="true"></ui-icon> Link valid
                    </span>
                    <span style="font-variant-numeric: tabular-nums" [style.color]="muted">Expires {{ linkExpiry }}</span>
                  </p>

                  <h2 class="mt-[14px] text-[16px] font-semibold" [style.font-family]="brand.fontHeading">Set a new password</h2>
                  <p class="mt-[4px] text-[13px] leading-[1.5]" [style.color]="muted">For the organiser account {{ linkAccount }}.</p>

                  <div class="mt-[18px]">
                    <label uiLabel for="new-pw" class="text-[14px] font-medium">New password</label>
                    <p id="new-pw-help" class="mt-[4px] text-[13px]" [style.color]="muted">At least 10 characters, with at least one number.</p>
                    <input uiInput id="new-pw" name="newPassword" type="password" autocomplete="new-password"
                      class="pr-focus mt-[10px] w-full rounded-full border px-[18px] py-[10px] text-[16px]"
                      [style.background-color]="inputBg" [style.border-color]="hairline"
                      [style.color]="brand.primaryColor" [style.outline-color]="brand.accentColor"
                      [(ngModel)]="pw"
                      [attr.aria-invalid]="pwError() ? 'true' : null"
                      [attr.aria-describedby]="pwError() ? 'new-pw-error' : 'new-pw-help'">
                    @if (pwError()) {
                      <p id="new-pw-error" class="bloom mt-[10px] flex items-start gap-[4px] text-[13px]" [style.color]="brand.accentColor">
                        <ui-icon name="AlertCircle" class="mt-[4px] h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
                        <span>{{ pwError() }}</span>
                      </p>
                    }
                    <ul class="mt-[10px] space-y-[4px] text-[13px]">
                      <li class="flex items-center gap-[4px]" [style.color]="rules().len ? brand.primaryColor : muted">
                        <ui-icon [name]="rules().len ? 'Check' : 'X'" class="h-4 w-4" aria-hidden="true"></ui-icon>
                        <span>{{ rules().len ? '10 characters or more' : 'Needs 10 characters or more' }}</span>
                      </li>
                      <li class="flex items-center gap-[4px]" [style.color]="rules().num ? brand.primaryColor : muted">
                        <ui-icon [name]="rules().num ? 'Check' : 'X'" class="h-4 w-4" aria-hidden="true"></ui-icon>
                        <span>{{ rules().num ? 'Has a number' : 'Needs a number' }}</span>
                      </li>
                    </ul>
                  </div>

                  <div class="mt-[18px]">
                    <label uiLabel for="confirm-pw" class="text-[14px] font-medium">Confirm new password</label>
                    <input uiInput id="confirm-pw" name="confirmPassword" type="password" autocomplete="new-password"
                      class="pr-focus mt-[10px] w-full rounded-full border px-[18px] py-[10px] text-[16px]"
                      [style.background-color]="inputBg" [style.border-color]="hairline"
                      [style.color]="brand.primaryColor" [style.outline-color]="brand.accentColor"
                      [(ngModel)]="pw2"
                      [attr.aria-invalid]="pw2Error() ? 'true' : null"
                      [attr.aria-describedby]="pw2Error() ? 'confirm-pw-error' : null">
                    @if (pw2Error()) {
                      <p id="confirm-pw-error" class="bloom mt-[10px] flex items-start gap-[4px] text-[13px]" [style.color]="brand.accentColor">
                        <ui-icon name="AlertCircle" class="mt-[4px] h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
                        <span>{{ pw2Error() }}</span>
                      </p>
                    }
                  </div>

                  <button uiButton type="submit" [disabled]="saving()"
                    class="pr-focus mt-[20px] min-h-[44px] w-full rounded-full px-[18px] text-[15px] font-semibold transition-opacity duration-300 disabled:opacity-60"
                    [style.background-color]="brand.accentColor" [style.color]="onAccent" [style.outline-color]="brand.primaryColor">
                    {{ saving() ? 'Saving your password' : 'Save new password' }}
                  </button>

                  <button uiButton type="button" (click)="linkState.set('expired')"
                    class="pr-focus mt-[10px] min-h-[44px] w-full rounded-full px-[18px] text-[14px] underline underline-offset-4"
                    [style.color]="muted" [style.outline-color]="brand.accentColor">
                    This link is not working
                  </button>
                </form>
              }
              @case ('expired') {
                <div class="bloom" aria-live="polite">
                  <span class="flex h-[28px] w-[28px] items-center justify-center rounded-full border" [style.border-color]="brand.accentColor" [style.color]="brand.accentColor">
                    <ui-icon name="AlertCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>
                  </span>
                  <h2 class="mt-[14px] text-[16px] font-semibold" [style.font-family]="brand.fontHeading">This link is no longer valid</h2>
                  <p class="mt-[10px] text-[15px] leading-[1.5]" [style.color]="muted">
                    It was requested at <span style="font-variant-numeric: tabular-nums">14:21 on 11 Dec 2026</span> and has either passed its 60 minutes or been used already.
                    Links work once so nobody else can reuse them. Your password has not changed.
                  </p>
                  <button uiButton type="button" (click)="requestNew()"
                    class="pr-focus mt-[20px] min-h-[44px] w-full rounded-full px-[18px] text-[15px] font-semibold"
                    [style.background-color]="brand.accentColor" [style.color]="onAccent" [style.outline-color]="brand.primaryColor">
                    Email me a new link
                  </button>
                </div>
              }
              @case ('done') {
                <div class="bloom" aria-live="polite">
                  <span class="flex h-[28px] w-[28px] items-center justify-center rounded-full border" [style.border-color]="brand.accentColor" [style.color]="brand.accentColor">
                    <ui-icon name="CheckCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>
                  </span>
                  <h2 class="mt-[14px] text-[16px] font-semibold" [style.font-family]="brand.fontHeading">Password updated</h2>
                  <p class="mt-[10px] text-[15px] leading-[1.5]" [style.color]="muted">
                    Sign in with the new password for {{ linkAccount }}. We also ended
                    <span style="font-variant-numeric: tabular-nums">2</span> other sessions, on a laptop in Valencia and a phone from yesterday.
                  </p>
                  <button uiButton type="button" (click)="navigate('sign-in')"
                    class="pr-focus mt-[20px] min-h-[44px] w-full rounded-full px-[18px] text-[15px] font-semibold"
                    [style.background-color]="brand.accentColor" [style.color]="onAccent" [style.outline-color]="brand.primaryColor">
                    Go to sign in
                  </button>
                </div>
              }
            }
          }
        </div>
      </div>

      <aside class="w-full max-w-[420px]">
        <h2 class="text-[16px] font-semibold" [style.font-family]="brand.fontHeading">How resets work here</h2>
        <ul class="mt-[14px]">
          @for (note of notes; track note.title) {
            <li class="border-t py-[14px] first:border-t-0 first:pt-[4px]" [style.border-color]="hairline">
              <p class="text-[15px] font-semibold">{{ note.title }}</p>
              <p class="mt-[4px] text-[14px] leading-[1.5]" [style.color]="muted">{{ note.body }}</p>
            </li>
          }
        </ul>

        <div class="mt-[18px] rounded-[28px] border p-[18px]" [style.border-color]="hairline">
          <p class="flex items-center gap-[10px] text-[14px] font-semibold">
            <ui-icon name="Clock" class="h-4 w-4" aria-hidden="true"></ui-icon>
            Recent reset activity
          </p>
          <p class="mt-[10px] text-[14px] leading-[1.5]" style="font-variant-numeric: tabular-nums" [style.color]="muted">
            2 requests in the last 24 hours. Latest: 11 Dec 2026, 14:21.
          </p>
        </div>

        <button uiButton type="button" (click)="navigate('sign-in')"
          class="pr-focus mt-[18px] min-h-[44px] rounded-full px-[18px] text-[15px] underline underline-offset-4"
          [style.color]="brand.primaryColor" [style.outline-color]="brand.accentColor">
          Remembered it? Sign in
        </button>
      </aside>
    </div>
  </div>
</section>
`;

@Component({
  selector: "app-password-reset-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  tabs = [
    { value: "request", label: "Email me a link" },
    { value: "reset", label: "Set a new password" },
  ];
  tab = signal("request");

  email = signal("lucia.ferraro@casacamelia.example");
  emailError = signal("");
  reqState = signal("idle");
  expiresAt = signal("");
  resendError = signal("");

  linkAccount = "lucia.ferraro@casacamelia.example";
  linkExpiry = "16:42 today";
  linkState = signal("checking");

  pw = signal("");
  pw2 = signal("");
  pwError = signal("");
  pw2Error = signal("");
  saving = signal(false);

  rules = computed(() => ({
    len: this.pw().length >= 10,
    num: /[0-9]/.test(this.pw()),
  }));

  notes = [
    {
      title: "One link, 60 minutes",
      body: "Opening the newest link invalidates the one before it, so only the latest email counts.",
    },
    {
      title: "Other devices sign out",
      body: "Saving a new password ends every other organiser session, including any left open at a venue.",
    },
    {
      title: "Guests are untouched",
      body: "Guests RSVP without an account, so a reset never affects a guest list or an existing RSVP.",
    },
  ];

  linkCheck = effect(() => {
    if (this.tab() === "reset" && this.linkState() === "checking") {
      setTimeout(() => this.linkState.set("valid"), 800);
    }
  });

  get muted() {
    return (
      "color-mix(in srgb, " + this.brand.primaryColor + " 72%, " + this.brand.backgroundColor + ")"
    );
  }
  get hairline() {
    return (
      "color-mix(in srgb, " + this.brand.primaryColor + " 20%, " + this.brand.backgroundColor + ")"
    );
  }
  get surface() {
    return "color-mix(in srgb, " + this.brand.backgroundColor + " 58%, white)";
  }
  get inputBg() {
    return "color-mix(in srgb, " + this.brand.backgroundColor + " 22%, white)";
  }
  get onAccent() {
    return "color-mix(in srgb, " + this.brand.backgroundColor + " 16%, white)";
  }

  clock(mins) {
    const d = new Date(Date.now() + mins * 60000);
    const pad = (n) => (n < 10 ? "0" + n : "" + n);
    return pad(d.getHours()) + ":" + pad(d.getMinutes());
  }

  sendLink() {
    const value = this.email().trim();
    if (!value) {
      this.emailError.set("Enter the email you signed up with.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      this.emailError.set("That is not a full email address. Check for a missing @ or domain.");
      return;
    }
    this.emailError.set("");
    this.resendError.set("");
    this.reqState.set("sending");
    setTimeout(() => {
      this.expiresAt.set(this.clock(60));
      this.reqState.set("sent");
    }, 700);
  }

  resend() {
    this.resendError.set(
      "A link went to this address 2 minutes ago. We allow one every 5 minutes, so the next can go out at " +
        this.clock(3) +
        ".",
    );
  }

  editEmail() {
    this.reqState.set("idle");
    this.resendError.set("");
  }

  savePassword() {
    const p = this.pw();
    const c = this.pw2();
    let ok = true;

    if (!p) {
      this.pwError.set("Enter a new password.");
      ok = false;
    } else if (p.length < 10 || !/[0-9]/.test(p)) {
      this.pwError.set("Use at least 10 characters and include a number.");
      ok = false;
    } else {
      this.pwError.set("");
    }

    if (!c) {
      this.pw2Error.set("Type the new password a second time.");
      ok = false;
    } else if (c !== p) {
      this.pw2Error.set("The two passwords do not match.");
      ok = false;
    } else {
      this.pw2Error.set("");
    }

    if (!ok) return;

    this.saving.set(true);
    setTimeout(() => {
      this.saving.set(false);
      this.pw.set("");
      this.pw2.set("");
      this.linkState.set("done");
    }, 800);
  }

  requestNew() {
    this.tab.set("request");
    this.reqState.set("idle");
    this.resendError.set("");
    this.linkState.set("valid");
  }
}
