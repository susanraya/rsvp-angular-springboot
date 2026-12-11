// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.

import { Component, signal, effect } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { api } from "@/api/client";
import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<div class="min-h-screen w-full" [style.background-color]="brand.backgroundColor" [style.color]="brand.primaryColor" [style.font-family]="brand.fontBody">

  <style>
    .rise { animation: rise 350ms cubic-bezier(0.5, 0, 0.1, 1) both; }
    @keyframes rise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
    .spin { animation: spin 1000ms linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .tap { transition: transform 300ms cubic-bezier(0.5, 0, 0.1, 1), opacity 300ms cubic-bezier(0.5, 0, 0.1, 1); }
    .tap:active { transform: scale(0.98); }
    @media (prefers-reduced-motion: reduce) {
      .rise, .spin, .tap { animation: none !important; transition: none !important; }
    }
  </style>

  <header class="border-b" [style.border-color]="line()">
    <div class="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-[14px] px-[20px] py-[14px]">
      <div class="flex items-center gap-[10px]">
        <span class="inline-flex h-[28px] w-[28px] items-center justify-center rounded-full" [style.background-color]="brand.accentColor">
          <ui-icon name="Calendar" class="h-4 w-4" aria-hidden="true" [style.color]="onAccent()"></ui-icon>
        </span>
        <span class="text-[16px]" [style.font-family]="brand.fontHeading">rsvp angular springboot</span>
      </div>
      <button uiButton variant="ghost" size="sm" type="button" class="tap min-h-[44px] rounded-full px-[18px] text-[14px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        [style.color]="brand.primaryColor" [style.outline-color]="brand.accentColor" (click)="navigate('rsvp')">
        Open a public RSVP link
      </button>
    </div>
  </header>

  <main class="mx-auto max-w-[1120px] px-[20px] py-[28px]">

    <section class="grid gap-[28px] lg:grid-cols-[1fr_420px] lg:items-start">

      <div class="max-w-[520px]">
        <h1 class="text-[30px] leading-[1.2]" [style.font-family]="brand.fontHeading">
          Sign in and keep every seat counted
        </h1>
        <p class="mt-[14px] text-[16px] leading-[1.55]" [style.color]="muted()">
          Your events, your guest list, your public links. Guests reply without an account, and the server holds the
          line on capacity and on one seat per email address.
        </p>

        <div uiCard class="mt-[28px] rounded-[28px] border shadow-none" [style.background-color]="surface()" [style.border-color]="line()">
          <div uiCardContent class="p-[20px]">
            <h2 class="text-[15px]" [style.font-family]="brand.fontHeading">Fika &amp; Forage supper, Hackney</h2>
            <p class="mt-[4px] text-[13px]" [style.color]="muted()">Friday 19 December, 7:30pm</p>
            <p class="mt-[14px] text-[15px]" style="font-variant-numeric: tabular-nums;">
              <span class="font-semibold" [style.color]="brand.accentColor">18</span> of 24 seats taken
            </p>
            <div class="mt-[10px] flex flex-wrap gap-[4px]" aria-hidden="true">
              @for (taken of seats; track $index) {
                <span class="h-[10px] w-[10px] rounded-full border"
                  [style.background-color]="taken ? brand.accentColor : 'transparent'"
                  [style.border-color]="taken ? brand.accentColor : line()"></span>
              }
            </div>
            <p class="mt-[14px] text-[13px]" [style.color]="muted()">Six seats left. Counts update as guests reply.</p>
          </div>
        </div>
      </div>

      <div uiCard class="rounded-[28px] border shadow-none" [style.background-color]="surface()" [style.border-color]="line()">
        <div uiCardContent class="p-[28px]">

          @if (done()) {
            <div class="rise" role="status">
              <span class="inline-flex h-[28px] w-[28px] items-center justify-center rounded-full" [style.background-color]="brand.accentColor">
                <ui-icon name="Check" class="h-4 w-4" aria-hidden="true" [style.color]="onAccent()"></ui-icon>
              </span>
              <h2 class="mt-[14px] text-[26px] leading-[1.2]" [style.font-family]="brand.fontHeading">
                {{ done() === 'signup' ? 'Account created' : 'Welcome back' }}
              </h2>
              <p class="mt-[10px] text-[15px] leading-[1.55]" [style.color]="muted()">
                {{ done() === 'signup' ? 'We set up an account for' : 'Signed in as' }}
                <span class="font-semibold" [style.color]="brand.primaryColor">{{ accountEmail() }}</span>{{ done() === 'signup' ? '. You can sign in now.' : '.' }}
              </p>
              <button uiButton type="button" class="tap mt-[20px] h-[44px] w-full rounded-full text-[15px] font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                [style.background-color]="brand.accentColor" [style.color]="onAccent()" [style.outline-color]="brand.primaryColor"
                (click)="done() === 'signup' ? switchToSignIn() : navigate('events')">
                {{ done() === 'signup' ? 'Continue to sign in' : 'Go to my events' }}
              </button>
              <button uiButton variant="ghost" type="button" class="tap mt-[10px] h-[44px] w-full rounded-full text-[14px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                [style.color]="brand.primaryColor" [style.outline-color]="brand.accentColor" (click)="useAnother()">
                Use a different account
              </button>
            </div>
          } @else {
            <h2 class="text-[26px] leading-[1.2]" [style.font-family]="brand.fontHeading">
              {{ mode() === 'signup' ? 'Create your organiser account' : 'Sign in to your events' }}
            </h2>
            <p class="mt-[4px] text-[14px]" [style.color]="muted()">
              {{ mode() === 'signup' ? 'Free to use. No ticketing fees, ever.' : 'Only you can see the events you created.' }}
            </p>

            <div class="mt-[18px]">
              <ui-tabs [tabs]="tabs" [(value)]="mode"></ui-tabs>
            </div>

            @if (formError()) {
              <div class="rise mt-[18px] flex items-start gap-[10px] rounded-[20px] border p-[14px]" role="alert"
                [style.border-color]="brand.accentColor" [style.background-color]="tint()">
                <ui-icon name="AlertCircle" class="h-4 w-4 mt-[4px] shrink-0" aria-hidden="true" [style.color]="brand.accentColor"></ui-icon>
                <div>
                  <p class="text-[14px] leading-[1.5]" [style.color]="brand.primaryColor">{{ formError() }}</p>
                  @if (errorAction()) {
                    <button uiButton variant="ghost" size="sm" type="button" class="tap mt-[10px] min-h-[44px] rounded-full px-[14px] text-[14px] font-semibold underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                      [style.color]="brand.accentColor" [style.outline-color]="brand.accentColor" (click)="switchToSignIn()">
                      Sign in with this email instead
                    </button>
                  }
                </div>
              </div>
            }

            <form class="mt-[18px]" (ngSubmit)="submit()" novalidate>
              <div>
                <label uiLabel for="email" class="block text-[14px] font-semibold">Email address</label>
                <input uiInput id="email" name="email" type="email" autocomplete="email" [(ngModel)]="email"
                  [disabled]="submitting()"
                  class="mt-[10px] h-[44px] w-full rounded-full border px-[18px] text-[16px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  [style.background-color]="field()" [style.border-color]="emailError() ? brand.accentColor : line()"
                  [style.color]="brand.primaryColor" [style.outline-color]="brand.accentColor"
                  [attr.aria-invalid]="emailError() ? 'true' : null" [attr.aria-describedby]="emailError() ? 'email-error' : null" />
                @if (emailError()) {
                  <p id="email-error" class="rise mt-[10px] flex items-center gap-[4px] text-[13px]" [style.color]="brand.accentColor">
                    <ui-icon name="AlertCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>{{ emailError() }}
                  </p>
                }
              </div>

              <div class="mt-[18px]">
                <label uiLabel for="password" class="block text-[14px] font-semibold">Password</label>
                @if (mode() === 'signup') {
                  <p id="password-hint" class="mt-[4px] text-[13px]" [style.color]="muted()">At least 10 characters, including one number.</p>
                }
                <input uiInput id="password" name="password" [type]="reveal() ? 'text' : 'password'"
                  [autocomplete]="mode() === 'signup' ? 'new-password' : 'current-password'" [(ngModel)]="password"
                  [disabled]="submitting()"
                  class="mt-[10px] h-[44px] w-full rounded-full border px-[18px] text-[16px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  [style.background-color]="field()" [style.border-color]="passwordError() ? brand.accentColor : line()"
                  [style.color]="brand.primaryColor" [style.outline-color]="brand.accentColor"
                  [attr.aria-invalid]="passwordError() ? 'true' : null"
                  [attr.aria-describedby]="passwordError() ? 'password-error' : (mode() === 'signup' ? 'password-hint' : null)" />
                @if (passwordError()) {
                  <p id="password-error" class="rise mt-[10px] flex items-center gap-[4px] text-[13px]" [style.color]="brand.accentColor">
                    <ui-icon name="AlertCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>{{ passwordError() }}
                  </p>
                }
                <div class="mt-[10px] flex flex-wrap items-center justify-between gap-[10px]">
                  <button uiButton variant="ghost" size="sm" type="button" class="tap min-h-[44px] rounded-full px-[14px] text-[13px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    [style.color]="brand.primaryColor" [style.outline-color]="brand.accentColor" (click)="reveal.set(!reveal())">
                    {{ reveal() ? 'Hide password' : 'Show password' }}
                  </button>
                  @if (mode() === 'signin') {
                    <button uiButton variant="ghost" size="sm" type="button" class="tap min-h-[44px] rounded-full px-[14px] text-[13px] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                      [style.color]="brand.primaryColor" [style.outline-color]="brand.accentColor" (click)="navigate('password-reset')">
                      Forgotten your password?
                    </button>
                  }
                </div>
              </div>

              @if (mode() === 'signin') {
                <div class="mt-[18px] flex items-center gap-[10px]">
                  <input uiCheckbox type="checkbox" id="remember" name="remember" [(ngModel)]="remember"
                    class="h-[18px] w-[18px] rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    [style.accent-color]="brand.accentColor" [style.outline-color]="brand.accentColor" />
                  <label uiLabel for="remember" class="text-[14px]">Keep me signed in on this device</label>
                </div>
              } @else {
                <p class="mt-[18px] text-[13px] leading-[1.5]" [style.color]="muted()">
                  Your password is stored hashed. Guest names and emails are used only for the event they replied to.
                </p>
              }

              <button uiButton type="submit" [disabled]="submitting()"
                class="tap mt-[20px] flex h-[44px] w-full items-center justify-center gap-[10px] rounded-full text-[15px] font-semibold disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                [style.background-color]="brand.accentColor" [style.color]="onAccent()" [style.outline-color]="brand.primaryColor">
                @if (submitting()) {
                  <span class="spin h-4 w-4 rounded-full border-2 border-b-transparent" [style.border-color]="onAccent()" [style.border-bottom-color]="'transparent'" aria-hidden="true"></span>
                  <span>{{ mode() === 'signup' ? 'Creating account' : 'Signing in' }}</span>
                } @else {
                  <span>{{ mode() === 'signup' ? 'Create account' : 'Sign in' }}</span>
                }
              </button>
            </form>
          }
        </div>
      </div>
    </section>

    <hr uiSeparator class="my-[28px] border-0 border-t" [style.border-color]="line()" />

    <section aria-labelledby="why">
      <h2 id="why" class="text-[15px]" [style.font-family]="brand.fontHeading">What you get the moment you are in</h2>
      <ul class="mt-[18px] grid list-none gap-[18px] sm:grid-cols-3">
        @for (point of points; track point.title) {
          <li uiCard class="rounded-[28px] border shadow-none" [style.background-color]="surface()" [style.border-color]="line()">
            <div uiCardContent class="p-[20px]">
              <ui-icon [name]="point.icon" class="h-4 w-4" aria-hidden="true" [style.color]="brand.accentColor"></ui-icon>
              <h3 class="mt-[10px] text-[15px]" [style.font-family]="brand.fontHeading">{{ point.title }}</h3>
              <p class="mt-[4px] text-[14px] leading-[1.5]" [style.color]="muted()">{{ point.body }}</p>
            </div>
          </li>
        }
      </ul>
    </section>
  </main>

  <footer class="border-t" [style.border-color]="line()">
    <div class="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-[10px] px-[20px] py-[20px]">
      <p class="text-[13px]" [style.color]="muted()">rsvp angular springboot. Free to use on a phone or a laptop.</p>
      <button uiButton variant="ghost" size="sm" type="button" class="tap min-h-[44px] rounded-full px-[14px] text-[13px] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        [style.color]="brand.primaryColor" [style.outline-color]="brand.accentColor" (click)="navigate('cancel-rsvp')">
        Guest cancelling a seat
      </button>
    </div>
  </footer>
</div>
`;

@Component({
  selector: "app-sign-in-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  mode = signal("signin");
  email = signal("");
  password = signal("");
  remember = signal(true);
  reveal = signal(false);
  emailError = signal("");
  passwordError = signal("");
  formError = signal("");
  errorAction = signal(false);
  submitting = signal(false);
  done = signal("");
  accountEmail = signal("");

  tabs = [
    { value: "signin", label: "Sign in" },
    { value: "signup", label: "Create account" },
  ];

  registered = [
    "maya.okonkwo@bloomhall.events",
    "tomas.lindqvist@norrvind.se",
    "priya.raman@saffronsupper.co.uk",
  ];

  seats = [
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    false,
    false,
    false,
    false,
    false,
    false,
  ];

  points = [
    {
      icon: "Users",
      title: "Only your events",
      body: "The dashboard lists the events you created and no one else’s.",
    },
    {
      icon: "Check",
      title: "One seat per email",
      body: "A second reply from the same address for the same event is refused.",
    },
    {
      icon: "Calendar",
      title: "A link per event",
      body: "Share it anywhere. Guests reply with a name and an email, no account.",
    },
  ];

  timer = null;

  resetOnModeChange = effect(() => {
    this.mode();
    this.emailError.set("");
    this.passwordError.set("");
    this.formError.set("");
    this.errorAction.set(false);
  });

  surface() {
    return "color-mix(in srgb, white 72%, " + this.brand.backgroundColor + ")";
  }

  field() {
    return "color-mix(in srgb, white 88%, " + this.brand.backgroundColor + ")";
  }

  line() {
    return "color-mix(in srgb, " + this.brand.primaryColor + " 18%, transparent)";
  }

  muted() {
    return (
      "color-mix(in srgb, " + this.brand.primaryColor + " 74%, " + this.brand.backgroundColor + ")"
    );
  }

  tint() {
    return "color-mix(in srgb, " + this.brand.accentColor + " 9%, white)";
  }

  onAccent() {
    return "color-mix(in srgb, white 93%, " + this.brand.backgroundColor + ")";
  }

  switchToSignIn() {
    this.mode.set("signin");
    this.password.set("");
    this.done.set("");
    this.formError.set("");
    this.errorAction.set(false);
  }

  useAnother() {
    this.done.set("");
    this.email.set("");
    this.password.set("");
    this.reveal.set(false);
  }

  async submit() {
    if (this.submitting()) return;
    const address = this.email().trim();
    const secret = this.password();
    const signup = this.mode() === "signup";
    this.formError.set("");
    this.errorAction.set(false);

    let ok = true;
    if (!address) {
      this.emailError.set("Enter the email address you organise with.");
      ok = false;
    } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(address)) {
      this.emailError.set("That is not a working email. Try name@domain.com");
      ok = false;
    } else {
      this.emailError.set("");
    }

    if (signup) {
      if (secret.length < 10 || !/[0-9]/.test(secret)) {
        this.passwordError.set("Use at least 10 characters including one number.");
        ok = false;
      } else {
        this.passwordError.set("");
      }
    } else if (!secret) {
      this.passwordError.set("Enter your password.");
      ok = false;
    } else {
      this.passwordError.set("");
    }

    if (!ok) return;

    if (signup) {
      this.submitting.set(true);
      const { data, error } = await api.POST("/auth/signup", {
        body: { email: address, password: secret },
      });
      this.submitting.set(false);
      if (error) {
        const fieldErrors = error.fieldErrors || {};
        let handled = false;
        if (fieldErrors.email) {
          this.emailError.set(fieldErrors.email);
          handled = true;
        }
        if (fieldErrors.password) {
          this.passwordError.set(fieldErrors.password);
          handled = true;
        }
        if (error.code === "EMAIL_ALREADY_REGISTERED") {
          this.formError.set(error.message || "This email is already registered.");
          this.errorAction.set(true);
          handled = true;
        } else if (!handled) {
          this.formError.set(error.message || "One or more fields need correcting.");
        }
        return;
      }
      void data;
      this.accountEmail.set(address);
      this.done.set("signup");
      return;
    }

    this.submitting.set(true);
    this.timer = setTimeout(() => {
      this.submitting.set(false);
      const known = this.registered.indexOf(address.toLowerCase()) > -1;
      if (known && secret.length >= 10) {
        this.accountEmail.set(address);
        this.done.set("signin");
      } else {
        this.formError.set(
          "That email and password do not match an account. Check both and try again.",
        );
      }
    }, 700);
  }

  ngOnDestroy() {
    if (this.timer) clearTimeout(this.timer);
  }
}
