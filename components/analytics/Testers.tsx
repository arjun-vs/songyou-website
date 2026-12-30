import { DAYS_NEEDED, daysWithEnough, TESTERS_NEEDED, type Tester, type TesterStatus } from "@/lib/testers";

const LABELS: Record<TesterStatus, string> = { new: "Signed up", added: "On the Play list", joined: "Joined", left: "Left" };

/** The closed test of Mimi Focus: who signed up, who joined, and how far Google's 14 days are. */
export default function Testers({ testers }: { testers: Tester[] }) {
  const count = (status: TesterStatus) => testers.filter((t) => t.status === status).length;
  const days = daysWithEnough(testers);
  const cards = [
    ["Signed up", String(testers.length)],
    ["Not on the Play list yet", String(count("new"))],
    ["Joined", `${count("joined")} / ${TESTERS_NEEDED}`],
    [`Days with ${TESTERS_NEEDED} testers`, `${days ?? 0} / ${DAYS_NEEDED}`],
  ];
  return (
    <section id="testers" className="mt-6 scroll-mt-6 rounded-2xl border border-line bg-surface p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-bold">Mimi Focus testers</h2>
        <a href="/api/admin/testers" className="rounded-full border border-line px-4 py-2 text-xs font-bold hover:text-lime">Email list for Play Console (CSV)</a>
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map(([label, value]) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="text-xs text-muted">{label}</dt>
            <dd className="text-3xl font-extrabold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      {testers.length > 0 && (
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="text-xs text-muted">
              <tr><th className="py-2 pr-4 font-normal">Tester</th><th className="py-2 pr-4 font-normal">Signed up</th><th className="py-2 pr-4 font-normal">Joined</th><th className="py-2 font-normal">Status</th></tr>
            </thead>
            <tbody className="divide-y divide-line border-t border-line">
              {testers.map((t) => (
                <tr key={t.id}>
                  <td className="py-3 pr-4"><span className="block">{t.email}</span>{t.name && <span className="text-xs text-muted">{t.name}</span>}</td>
                  <td className="py-3 pr-4 tabular-nums text-muted">{t.signedUp}</td>
                  <td className="py-3 pr-4 tabular-nums text-muted">{t.joined ? `${t.joined} (${t.days} days)` : ""}</td>
                  <td className="py-3">
                    <form action="/api/admin/testers" method="post" className="flex gap-2">
                      <input type="hidden" name="id" value={t.id} />
                      <select key={t.status} name="status" defaultValue={t.status} aria-label={`Status of ${t.email}`} className="rounded-lg border border-line bg-ink px-2 py-1.5">
                        {(Object.keys(LABELS) as TesterStatus[]).map((s) => <option key={s} value={s}>{LABELS[s]}</option>)}
                        <option value="delete">Delete for good</option>
                      </select>
                      <button className="rounded-lg border border-line px-3 py-1.5 font-bold hover:text-lime">Save</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="mt-4 text-xs text-muted">&quot;Joined&quot; is what testers told us or what you set here. Google counts on its own: the number in Play Console decides.</p>
    </section>
  );
}
