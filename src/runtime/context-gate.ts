export type ContextPacket = {
  id: string;
  label: string;
  content: string;
};

export function gateContext(packets: ContextPacket[], allowedIds: string[]): ContextPacket[] {
  const allowed = new Set(allowedIds);
  return packets.filter((packet) => allowed.has(packet.id));
}
