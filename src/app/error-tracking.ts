import { appEnv } from "@/app/env";
import { initErrorTracking } from "@/lib/error-tracking";

export function startErrorTracking(): void {
  initErrorTracking({ dsn: appEnv.sentryDsn, environment: appEnv.sentryEnvironment });
}
