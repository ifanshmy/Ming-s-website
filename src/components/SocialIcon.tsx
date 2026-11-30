/** Simple monochrome brand marks for the social links (drawn in currentColor). */
const paths: Record<string, React.ReactNode> = {
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5.5" fill="none" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" />
    </>
  ),
  Facebook: (
    <path
      fill="currentColor"
      d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4a21 21 0 0 0-2.3-.1c-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z"
    />
  ),
  WhatsApp: (
    <>
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        d="M3.6 20.4 4.8 16A8.6 8.6 0 1 1 8 19.3l-4.4 1.1Z"
      />
      <path
        fill="currentColor"
        d="M9.1 7.6c.2 0 .4 0 .5.4l.7 1.6c.1.2.1.4 0 .5l-.4.6c-.1.2-.2.3 0 .5.4.7 1 1.4 1.7 1.9.4.3.8.5 1.2.7.2.1.4.1.5-.1l.6-.8c.2-.2.3-.2.5-.1l1.6.8c.2.1.4.2.4.3 0 .5-.1 1.1-.6 1.5-.5.5-1.3.7-2 .6-1.1-.2-2.4-.8-3.6-1.9-1-1-1.8-2.1-2.1-3.2-.2-.8 0-1.6.5-2.2.2-.3.5-.5.9-.5h.5Z"
      />
    </>
  ),
  LinkedIn: (
    <path
      fill="currentColor"
      d="M5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3.3 9h3.4v11.5H3.3V9Zm5.6 0h3.3v1.6h.1c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.4v6.4h-3.4V15c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3v5.6H8.9V9Z"
    />
  ),
};

export function SocialIcon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className}>
      {paths[name]}
    </svg>
  );
}
