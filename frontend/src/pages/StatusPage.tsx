import { useEffect, useState } from "react";
import {
  Factory,
  Monitor,
  Server,
  GitBranch,
  Clock3,
  RefreshCw,
  Terminal,
} from "lucide-react";
import { environment } from "../config/environment";
import { InvalidResponse } from "../services/api";
import { getHealth } from "../services/healthService";
import type { Health } from "../types/health";

type Status = "Checking" | "Connected" | "Disconnected" | "Invalid response";
export default function StatusPage() {
  const [status, setStatus] = useState<Status>("Checking");
  const [last, setLast] = useState<Health>();
  async function refresh() {
    setStatus("Checking");
    try {
      setLast(await getHealth());
      setStatus("Connected");
    } catch (error) {
      setStatus(
        error instanceof InvalidResponse ? "Invalid response" : "Disconnected",
      );
    }
  }
  useEffect(() => {
    void refresh();
  }, []);
  const busy = status === "Checking";
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-9">
      <header className="flex items-center gap-3">
        <div className="logo">
          <Factory size={25} />
        </div>
        <h1 className="font-semibold tracking-tight text-xl sm:text-2xl">
          Smart Factory
        </h1>
        <span className="version">v{environment.version}</span>
      </header>
      <section>
        <div className="hero">
          <div className="relative z-10">
            <p className="eyebrow">Data Engineering Platform</p>
            <h2 className="font-semibold tracking-tight text-3xl sm:text-4xl">
              System status
            </h2>
            <p className="flex items-center gap-2 mt-4 text-sm muted">
              <Terminal size={16} />
              <span className="capitalize">{environment.mode}</span> environment
            </p>
          </div>
        </div>
        <dl>
          <div>
            <dt>
              <Monitor />
              Frontend
            </dt>
            <dd className="good badge">Running</dd>
          </div>
          <div>
            <dt>
              <Server />
              Backend
            </dt>
            <dd
              role="status"
              aria-live="polite"
              className={
                "badge " +
                (busy ? "pending" : status === "Connected" ? "good" : "bad")
              }
            >
              {status}
            </dd>
          </div>
          <div>
            <dt>
              <GitBranch />
              API version
            </dt>
            <dd>{status === "Connected" ? last?.version : "—"}</dd>
          </div>
          <div>
            <dt>
              <Clock3 />
              Last successful health check
            </dt>
            <dd>
              {last ? (
                <time dateTime={last.timestamp}>
                  {new Date(last.timestamp).toLocaleString("en-GB", {
                    timeZone: "UTC",
                  })}{" "}
                  UTC
                </time>
              ) : (
                "—"
              )}
            </dd>
          </div>
        </dl>
        <footer className="flex flex-wrap items-center justify-between gap-4">
          <code>{environment.prefix}/health</code>
          <button disabled={busy} onClick={refresh}>
            <RefreshCw
              size={16}
              className={busy ? "motion-safe:animate-spin" : ""}
            />
            Refresh connection
          </button>
        </footer>
      </section>
    </main>
  );
}
