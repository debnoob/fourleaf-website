/* Mini illustrations shown above each service in the pinned services scene (order = SERVICES). */
export const HUB_VIZ = [
  <svg key="1" viewBox="0 0 120 80"><rect x="18" y="12" width="84" height="56" rx="7" fill="#1A2B22" stroke="#2A3D33" /><rect x="18" y="12" width="84" height="26" rx="7" fill="#1E9B4E" /><rect x="26" y="46" width="40" height="5" rx="2.5" fill="#E8F5ED" /><rect x="72" y="54" width="22" height="8" rx="4" fill="#1E9B4E" /></svg>,
  <svg key="2" viewBox="0 0 120 80"><path d="M0 52 Q30 38 60 54 T120 44" stroke="#2A3D33" strokeWidth="3" fill="none" /><path d="M0 26 L120 34" stroke="#22362b" strokeWidth="2" /><path d="M60 14a13 13 0 0 1 13 13c0 11-13 24-13 24s-13-13-13-24a13 13 0 0 1 13-13z" fill="#1E9B4E" /><circle cx="60" cy="27" r="4.5" fill="#0F1A14" /></svg>,
  <svg key="3" viewBox="0 0 120 80"><rect x="40" y="6" width="40" height="68" rx="7" fill="#1A2B22" stroke="#2A3D33" /><rect x="45" y="16" width="14" height="14" rx="2" fill="#1E9B4E" /><rect x="61" y="16" width="14" height="14" rx="2" fill="#2A3D33" /><rect x="45" y="32" width="14" height="14" rx="2" fill="#2A3D33" /><rect x="61" y="32" width="14" height="14" rx="2" fill="#E8F5ED" /><rect x="45" y="48" width="14" height="14" rx="2" fill="#1E9B4E" opacity=".6" /><rect x="61" y="48" width="14" height="14" rx="2" fill="#2A3D33" /><path d="M94 22c4-5 12-1 8 6l-8 8-8-8c-4-7 4-11 8-6z" fill="#1E9B4E" /></svg>,
  <svg key="4" viewBox="0 0 120 80"><circle cx="60" cy="30" r="14" fill="#1E9B4E" /><circle cx="60" cy="26" r="5" fill="#0F1A14" /><path d="M51 39c3-5 15-5 18 0" stroke="#0F1A14" strokeWidth="3" fill="none" /><circle cx="24" cy="54" r="8" fill="#2A3D33" /><circle cx="96" cy="54" r="8" fill="#2A3D33" /><circle cx="42" cy="64" r="7" fill="#2A3D33" /><circle cx="78" cy="64" r="7" fill="#2A3D33" /><path d="M48 40 L28 50 M72 40 L92 50 M54 44 L44 58 M66 44 L76 58" stroke="#1E9B4E" strokeWidth="1.6" opacity=".7" /></svg>,
  <svg key="5" viewBox="0 0 120 80"><rect x="12" y="10" width="96" height="60" rx="6" fill="#1A2B22" stroke="#2A3D33" /><circle cx="21" cy="18" r="2.2" fill="#1E9B4E" /><circle cx="28" cy="18" r="2.2" fill="#2A3D33" /><rect x="20" y="28" width="46" height="9" rx="2" fill="#E8F5ED" /><rect x="20" y="42" width="30" height="5" rx="2.5" fill="#1E9B4E" /><rect x="72" y="28" width="28" height="30" rx="4" fill="#1E9B4E" opacity=".7" /></svg>,
  <svg key="6" viewBox="0 0 120 80"><rect x="12" y="14" width="56" height="52" rx="6" fill="#1A2B22" stroke="#2A3D33" /><text x="22" y="48" fontSize="26" fill="#E8F5ED" fontFamily="serif" fontStyle="italic">Aa</text><circle cx="86" cy="22" r="9" fill="#1E9B4E" /><circle cx="104" cy="22" r="9" fill="#E8F5ED" /><circle cx="86" cy="44" r="9" fill="#2A3D33" /><circle cx="104" cy="44" r="9" fill="#167A3B" /><rect x="78" y="58" width="34" height="8" rx="4" fill="#1E9B4E" /></svg>,
];

export function HubMini({ index, n }: { index: number; n: string }) {
  return (
    <div className="hub-mini" aria-hidden="true">
      <span className="hm-n">{n}</span>
      {HUB_VIZ[index]}
    </div>
  );
}
