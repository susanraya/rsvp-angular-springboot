import { TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";
import { vi } from "vitest";

import { api } from "@/api/client";

import Screen from "./sign-in.component";

function setInputValue(
  fixture: ReturnType<typeof TestBed.createComponent>,
  id: string,
  value: string,
) {
  const input: HTMLInputElement = fixture.nativeElement.querySelector(`#${id}`);
  input.value = value;
  input.dispatchEvent(new Event("input"));
}

function submitForm(fixture: ReturnType<typeof TestBed.createComponent>) {
  const form: HTMLFormElement = fixture.nativeElement.querySelector("form");
  form.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
}

async function setupSignUpForm() {
  TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });
  const fixture = TestBed.createComponent(Screen);
  fixture.detectChanges();
  await fixture.whenStable();
  fixture.componentInstance.mode.set("signup");
  fixture.detectChanges();
  await fixture.whenStable();
  return fixture;
}

describe("Sign-up form on sign-in screen", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("[AC-001] creates the account and directs the organiser to sign in on success", async () => {
    const email = `organiser-${crypto.randomUUID()}@example.com`;
    const password = `Password${Math.floor(Math.random() * 1000000)}`;
    const postSpy = vi.spyOn(api, "POST").mockResolvedValue({
      data: { organiserId: crypto.randomUUID(), email },
      error: undefined,
      response: new Response(),
    } as never);

    const fixture = await setupSignUpForm();
    setInputValue(fixture, "email", email);
    setInputValue(fixture, "password", password);
    fixture.detectChanges();

    submitForm(fixture);
    await fixture.whenStable();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(postSpy).toHaveBeenCalledWith("/auth/signup", { body: { email, password } });
    expect(fixture.nativeElement.textContent).toContain("Account created");
    expect(fixture.nativeElement.textContent).toContain(email);
    expect(fixture.nativeElement.textContent).toContain("You can sign in now.");
  });

  it("[AC-002] shows the duplicate-email message and does not create a second account", async () => {
    const email = `organiser-${crypto.randomUUID()}@example.com`;
    const password = `Password${Math.floor(Math.random() * 1000000)}`;
    vi.spyOn(api, "POST").mockResolvedValue({
      data: undefined,
      error: {
        code: "EMAIL_ALREADY_REGISTERED",
        message: "This email is already registered",
        fieldErrors: {},
      },
      response: new Response(),
    } as never);

    const fixture = await setupSignUpForm();
    setInputValue(fixture, "email", email);
    setInputValue(fixture, "password", password);
    fixture.detectChanges();

    submitForm(fixture);
    await fixture.whenStable();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain("This email is already registered");
    expect(fixture.nativeElement.textContent).not.toContain("Account created");
  });

  it("[AC-003] shows which field needs correcting for an invalid email reported by the server", async () => {
    const email = `organiser-${crypto.randomUUID()}@example.com`;
    const password = `Password${Math.floor(Math.random() * 1000000)}`;
    vi.spyOn(api, "POST").mockResolvedValue({
      data: undefined,
      error: {
        code: "VALIDATION_FAILED",
        message: "One or more fields need correcting",
        fieldErrors: { email: "Email must be a valid address" },
      },
      response: new Response(),
    } as never);

    const fixture = await setupSignUpForm();
    setInputValue(fixture, "email", email);
    setInputValue(fixture, "password", password);
    fixture.detectChanges();

    submitForm(fixture);
    await fixture.whenStable();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain("Email must be a valid address");
    expect(fixture.nativeElement.textContent).not.toContain("Account created");
  });

  it("[AC-003] does not call the API when the password does not meet the client-side requirement", async () => {
    const postSpy = vi.spyOn(api, "POST");
    const fixture = await setupSignUpForm();
    setInputValue(fixture, "email", `organiser-${crypto.randomUUID()}@example.com`);
    setInputValue(fixture, "password", "short1");
    fixture.detectChanges();

    submitForm(fixture);
    await fixture.whenStable();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(postSpy).not.toHaveBeenCalled();
    expect(fixture.nativeElement.textContent).toContain(
      "Use at least 10 characters including one number.",
    );
  });
});
