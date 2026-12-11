/** El rubí de Maru. */
export default function Gema({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 90" aria-hidden>
      <polygon points="20,8 80,8 98,32 50,88 2,32" fill="#E8457A" />
      <polygon points="20,8 80,8 70,32 30,32" fill="#FF8FB1" />
      <polygon points="2,32 98,32 50,88" fill="#C8174F" />
      <polygon points="98,32 70,32 50,88" fill="#8E0F37" />
      <polygon points="28,12 48,12 42,26 22,26" fill="#FFFFFF" opacity="0.5" />
    </svg>
  );
}
