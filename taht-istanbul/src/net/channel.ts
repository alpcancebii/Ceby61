import { rt } from './supa';

/** A broadcast pipe between the players of one room. */
export interface NetChannel {
  readonly self: string;
  send(event: string, payload: any): void;
  on(fn: (event: string, payload: any) => void): void;
  readonly ready: boolean;
  onState?: (up: boolean) => void;
  close(): void;
}

/** Supabase Realtime broadcast (public topic named by the room's uuid). Messages sent before joining are queued. */
export class RealtimeChannel implements NetChannel {
  private fns: ((e: string, p: any) => void)[] = [];
  private queue: [string, any][] = [];
  ready = false;
  onState?: (up: boolean) => void;
  constructor(readonly name: string, readonly self: string) {
    rt.sub(name, (ev, p) => {
      if (ev === 'joined') { this.ready = true; this.onState?.(true); const q = this.queue; this.queue = []; for (const [e, d] of q) this.send(e, d); }
      else if (ev === 'down' || ev === 'error') { this.ready = false; this.onState?.(false); }
      else if (ev === 'broadcast' && p) { for (const f of this.fns) f(p.event, p.payload); }
    });
  }
  send(event: string, payload: any) {
    if (!rt.bcast(this.name, event, payload)) { if (this.queue.length < 200) this.queue.push([event, payload]); }
  }
  on(fn: (e: string, p: any) => void) { this.fns.push(fn); }
  close() { rt.leave(this.name); this.fns = []; }
}

/** Same-device channel (two tabs) — used for the offline "online test" and automated tests. */
export class LocalChannel implements NetChannel {
  private bc: BroadcastChannel;
  private fns: ((e: string, p: any) => void)[] = [];
  readonly ready = true;
  constructor(name: string, readonly self: string) {
    this.bc = new BroadcastChannel('taht-net-' + name);
    this.bc.onmessage = (m) => { const d = m.data; if (d && d.from !== self) for (const f of this.fns) f(d.e, d.p); };
  }
  send(event: string, payload: any) { this.bc.postMessage({ from: this.self, e: event, p: payload }); }
  on(fn: (e: string, p: any) => void) { this.fns.push(fn); }
  close() { this.bc.close(); this.fns = []; }
}
