import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for the Dalailul Khairat app and website.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-5 sm:py-12">
      <p className="text-[10px] font-black uppercase tracking-[.18em] text-primary-dark">Legal</p>
      <h1 className="mt-2 font-serif text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight tracking-tight text-foreground">
        Privacy Policy
      </h1>
      <p className="mt-3 text-sm text-text-secondary">Last updated: December 15, 2026</p>

      <div className="mt-8 space-y-8 text-[15px] leading-7 text-text-secondary">
        <section>
          <h2 className="font-serif text-2xl font-semibold tracking-tight text-foreground">Overview</h2>
          <p className="mt-3">
            Dalailul Khairat (&quot;the app&quot;, &quot;the website&quot;) is a reading companion for the text of
            Dalailul Khairat. Your privacy is respected. This Privacy Policy explains what information is handled when
            you use the app or website.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold tracking-tight text-foreground">Information we collect</h2>
          <p className="mt-3">
            We do not collect, store, or transmit personal information to our servers. The app and website do not
            require an account, and we do not ask for your name, email address, location, or other personal details.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold tracking-tight text-foreground">Data stored on your device</h2>
          <p className="mt-3">
            To provide a helpful reading experience, the app and website save a small amount of data locally on your
            device only. This may include:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Your reading progress (the part and passage you last read).</li>
            <li>Bookmarks you choose to save.</li>
            <li>Daily reading completion status for parts you mark as complete.</li>
          </ul>
          <p className="mt-3">
            This data stays on your device (in your browser&apos;s local storage on the web, or local app storage on
            mobile). It is not sent to us and is not shared with third parties.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold tracking-tight text-foreground">Third-party services</h2>
          <p className="mt-3">
            The app and website do not use third-party analytics, advertising, or tracking services. The website may be
            hosted on a third-party platform (such as GitHub Pages), which may process standard technical information
            (such as IP address) in server logs as part of normal hosting operations.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold tracking-tight text-foreground">Children&apos;s privacy</h2>
          <p className="mt-3">
            The app and website do not knowingly collect personal information from anyone, including children.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold tracking-tight text-foreground">Changes to this policy</h2>
          <p className="mt-3">
            We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated
            &quot;Last updated&quot; date.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold tracking-tight text-foreground">Contact</h2>
          <p className="mt-3">
            If you have questions about this Privacy Policy, please contact us through the project repository at{" "}
            <a
              href="https://github.com/SahilHasnain/dalaiul-khairat-web"
              className="font-semibold text-primary-dark underline decoration-primary-border underline-offset-4 hover:text-foreground"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/SahilHasnain/dalaiul-khairat-web
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
