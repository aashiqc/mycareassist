import type { Service } from "@/lib/site";

type IconProps = { className?: string };

export function HandHeartIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M24 13.4c2.1-3 6.6-3.6 9.3-1 2.6 2.5 2.6 6.4.3 9L24.9 30a1.9 1.9 0 0 1-2.7 0l-8.8-8.6c-2.3-2.6-2.3-6.5.3-9 2.7-2.6 7.2-2 9.3 1Z"
      />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7 30.5c2.3-1.4 4.6-1.3 7 .3l4 2.6c.9.6 1.9.9 3 .9h5.4c1.7 0 2.7 2 1.6 3.3-.5.6-1.2 1-2 1l-6 .4M41 28.5l-7.5 6.2"
      />
    </svg>
  );
}

function ElderlyIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="17" cy="9.5" r="3.5" />
      <path d="M17 14c-2.6 0-4.5 2-4.5 4.7V28h2.5l1 13h6l1-13" />
      <circle cx="33" cy="9.5" r="3.5" />
      <path d="M33 14c-2.8 0-4.7 2-4.7 4.8 0 3 1.2 6 3.4 9.2L33 41h4l-1.4-13" />
      <path d="M40 16v26" />
    </svg>
  );
}

function PatientIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="15" cy="20" r="3.5" />
      <path d="M6 38v-8a4 4 0 0 1 4-4h14a8 8 0 0 1 8 8v4M6 33h28M42 38V20" />
      <path d="M33 9h6M36 6v6" />
      <circle cx="36" cy="9" r="7.5" />
    </svg>
  );
}

function ClockIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle
        cx="24"
        cy="22"
        r="15"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
      />
      <path
        d="M24 13v9l6 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="24"
        y="40.5"
        textAnchor="middle"
        fontSize="9"
        fontWeight="700"
        fill="currentColor"
      >
        24/7
      </text>
    </svg>
  );
}

function NursingIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="24" cy="11" r="5" />
      <path d="M22 9h4M24 7v4" />
      <path d="M14 41V26a10 10 0 0 1 20 0v15" />
      <path d="M14 30h20" />
      <circle cx="24" cy="34" r="3" />
      <path d="M24 37v4" />
    </svg>
  );
}

function HomeIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 22 24 9l15 13" />
      <path d="M12 20v19h24V20" />
      <path d="M24 39v-9M19 30h10" />
      <path d="M21 26.5 24 24l3 2.5" />
    </svg>
  );
}

function ShieldIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
        d="M24 6 9 11v11c0 9.5 6.4 17.7 15 20 8.6-2.3 15-10.5 15-20V11L24 6Z"
      />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m18 24 4 4 9-9"
      />
    </svg>
  );
}

export function CheckIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 13l4 4L19 7" />
    </svg>
  );
}

export const serviceIcon: Record<
  Service["icon"],
  (p: IconProps) => React.ReactElement
> = {
  elderly: ElderlyIcon,
  patient: PatientIcon,
  clock: ClockIcon,
  nursing: NursingIcon,
  home: HomeIcon,
  shield: ShieldIcon,
};
