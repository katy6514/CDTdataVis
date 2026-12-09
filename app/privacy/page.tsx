import type { Metadata } from "next";
import Navigation from "@/app/ui/journal/navigation";

export const metadata: Metadata = {
  title: "Privacy Policy – Saved Posts | katyhike.com",
};

const CONTACT_EMAIL = "hello@katywyman.dev";

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <div className="flex-grow bg-gray-50 dark:bg-gray-800 px-6 py-8 md:px-10">
        <main className="max-w-3xl mx-auto p-6 text-gray-800 dark:text-gray-50 space-y-4 leading-relaxed">
          <h1 className="text-3xl font-semibold">Privacy Policy for Saved Posts</h1>
          <p className="text-gray-500 dark:text-gray-300 !mt-1">Last updated: December 9, 2026</p>

          <p>
            Saved Posts is a personal project run by the owner of katyhike.com. It is
            a private app for organizing my own saved posts, recipes and Pinterest
            pins in one place. It is not a commercial service, it is not offered to
            the public, and nobody else can sign up for it or use it.
          </p>

          <h2 className="text-lg font-semibold !mt-8">What the app accesses</h2>
          <p>
            When I connect my own Pinterest account, Saved Posts uses the Pinterest
            API to read:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>my boards and board sections, including their names;</li>
            <li>
              the pins saved to those boards: images, titles, descriptions, the links
              the pins point to, and the dates they were saved.
            </li>
          </ul>
          <p>
            The app only reads data. It does not create, edit or delete pins or
            boards, and it does not post anything to Pinterest. It only accesses the
            Pinterest account I connect myself. It does not access any other
            person&apos;s account or data.
          </p>

          <h2 className="text-lg font-semibold !mt-8">How the data is used and stored</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              Pins and their images are copied into a database and media folder on
              my own computer, so I can browse, tag and search my collection,
              including pins whose original web pages no longer exist.
            </li>
            <li>
              The Pinterest access token is stored only on my computer. It is never
              published or shared.
            </li>
            <li>
              No data is sold, rented, shared with third parties, or used for
              advertising, analytics or tracking.
            </li>
            <li>The app uses no cookies and no tracking.</li>
          </ul>

          <h2 className="text-lg font-semibold !mt-8">Other people&apos;s content</h2>
          <p>
            Pins can include images and descriptions created by other people. These
            copies are kept for my personal reference only and are not republished
            or redistributed.
          </p>

          <h2 className="text-lg font-semibold !mt-8">Removing access and deleting data</h2>
          <p>
            Access can be revoked at any time from Pinterest&apos;s settings, under the
            apps connected to the account. Revoking access stops the app from
            reading anything further. All copied data lives only on my computer and
            can be deleted there at any time.
          </p>

          <h2 className="text-lg font-semibold !mt-8">Changes to this policy</h2>
          <p>
            If the app&apos;s use of data changes, this page will be updated and the date
            at the top will change.
          </p>

          <h2 className="text-lg font-semibold !mt-8">Contact</h2>
          <p>
            Questions about this policy can be sent to:{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="link">
              {CONTACT_EMAIL}
            </a>
          </p>
        </main>
      </div>
    </div>
  );
}
