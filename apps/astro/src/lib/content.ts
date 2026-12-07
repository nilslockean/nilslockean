import { getCollection, type CollectionEntry } from "astro:content";

export function sortByDate<T extends { id: string; data: { date: string } }>(entries: T[]): T[] {
  return entries.sort((a, b) => {
    const dateA = a.data.date;
    const dateB = b.data.date;
    return dateA < dateB ? 1 : dateA > dateB ? -1 : a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  });
}

export function formatDate(value: string, full = false): string {
  const date = new Date(`${value}T00:00:00Z`);
  const oneYearAgo = new Date();
  oneYearAgo.setUTCHours(0, 0, 0, 0);
  oneYearAgo.setUTCFullYear(oneYearAgo.getUTCFullYear() - 1);
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    year: "numeric",
    month: full ? "long" : "short",
    ...((full || date >= oneYearAgo) && { day: "numeric" }),
  }).format(date);
}

export function getSince(
  work: CollectionEntry<"work">[],
  organisationId: string,
): string | undefined {
  const dates = work
    .filter((entry) => entry.data.organisation === organisationId)
    .map((entry) => entry.data.date);
  return dates.sort()[0]?.slice(0, 4);
}

export async function getWork() {
  const [work, organisations] = await Promise.all([
    getCollection("work"),
    getCollection("organisations"),
  ]);
  const ids = new Set(organisations.map((organisation) => organisation.id));
  for (const entry of work) {
    if (entry.data.organisation && !ids.has(entry.data.organisation)) {
      throw new Error(
        `Work "${entry.id}" references missing organisation "${entry.data.organisation}"`,
      );
    }
  }
  return sortByDate(work);
}

export async function getWriting(): Promise<CollectionEntry<"writing">[]> {
  return sortByDate(await getCollection("writing"));
}
