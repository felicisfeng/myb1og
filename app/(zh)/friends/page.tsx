import Link from "next/link";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Friends",
  description: "朋友们的个人网站与工作笔记。",
  path: "/friends",
});

const friends = [
  { name: "Jing Li's Blog", url: "https://www.stepbystep.ltd/" },
  { name: "Guanglai's Blog", url: "https://blog.guanglai.me/" },
];

export default function FriendsPage() {
  return (
    <div className="pb-12 pt-16 sm:pt-24">
      <header className="mb-16 max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-signal dark:text-signal-soft">Friends</p>
        <h1 className="mt-7 text-4xl font-normal leading-tight text-paper-ink sm:text-5xl dark:text-night-ink">通往朋友们网站的门牌。</h1>
      </header>
      <ul className="grid gap-px border border-paper-line bg-paper-line dark:border-night-line dark:bg-night-line sm:grid-cols-2">
        {friends.map((friend, index) => (
          <li key={friend.url} className="bg-paper dark:bg-night">
            <Link href={friend.url} target="_blank" rel="noreferrer" className="block min-h-36 p-7 transition-colors hover:bg-paper-muted dark:hover:bg-night-muted">
              <span className="text-xs text-paper-soft dark:text-night-soft">{String(index + 1).padStart(2, "0")}</span>
              <span className="mt-8 block text-xl text-paper-ink dark:text-night-ink">{friend.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
