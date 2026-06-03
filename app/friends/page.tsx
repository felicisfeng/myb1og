import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Friends",
  description: "A small page for friends and neighboring sites.",
};

const friends = [
  { name: "A quiet link", url: "https://example.com", note: "Replace this with a friend, a journal, or a neighboring mind." },
  { name: "Another window", url: "https://example.com", note: "Keep the list small; let every link have a reason." },
];

export default function FriendsPage() {
  return (
    <div className="pb-12 pt-20 sm:pt-28">
      <header className="mb-20 max-w-2xl">
        <p className="mb-6 text-sm tracking-[0.18em] text-paper-soft dark:text-night-soft">FRIENDS</p>
        <h1 className="text-4xl font-normal leading-tight text-paper-ink sm:text-5xl dark:text-night-ink">
          通往别处的安静门牌。
        </h1>
      </header>
      <div className="space-y-10">
        {friends.map((friend, index) => (
          <a
            key={`${friend.name}-${index}`}
            href={friend.url}
            className="block border-t border-paper-line pt-8 transition-colors duration-300 ease-quiet hover:border-paper-ink dark:border-night-line dark:hover:border-night-ink"
          >
            <span className="text-sm text-paper-soft dark:text-night-soft">{String(index + 1).padStart(2, "0")}</span>
            <h2 className="mt-4 text-2xl font-normal text-paper-ink dark:text-night-ink">{friend.name}</h2>
            <p className="mt-3 max-w-measure leading-8 text-paper-soft dark:text-night-soft">{friend.note}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
