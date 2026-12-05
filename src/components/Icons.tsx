import type { Specialty } from '../types'

export interface IconProps {
  size?: number
  className?: string
}

function baseProps(size: number, className?: string) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true,
    focusable: false,
  }
}

export function LogoMark({ size = 34, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="1" y="1" width="30" height="30" rx="9" fill="currentColor" />
      <path d="M16 8.5V23.5M8.5 16H23.5" stroke="white" strokeWidth="3" strokeLinecap="round" />
      <circle cx="24.5" cy="7.5" r="2.5" fill="white" opacity="0.25" />
      <circle cx="7.5" cy="24.5" r="2" fill="white" opacity="0.18" />
    </svg>
  )
}

export function SearchIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  )
}

export function MapPinIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.7" />
    </svg>
  )
}

export function StarIcon({ size = 18, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9L12 2.6Z" />
    </svg>
  )
}

export function HeartIcon({
  size = 20,
  className,
  filled = false,
}: IconProps & { filled?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8Z" />
    </svg>
  )
}

export function CalendarIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M8 3.5v3M16 3.5v3M3.5 9.5h17" />
    </svg>
  )
}

export function ClockIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  )
}

export function VideoIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="3" y="6.5" width="12.5" height="11" rx="2.5" />
      <path d="m15.5 10.5 5-2.7v8.4l-5-2.7" />
    </svg>
  )
}

export function HomeVisitIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="m3.5 10.5 8.5-7 8.5 7" />
      <path d="M5.5 9.5v9.5h13V9.5" />
      <path d="M12 12v4M10 14h4" />
    </svg>
  )
}

export function UserIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="12" cy="8" r="3.7" />
      <path d="M4.5 20.5c.7-4 3.6-6 7.5-6s6.8 2 7.5 6" />
    </svg>
  )
}

export function PhoneIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M6.5 3.5h3l1.5 4-2 1.5a14 14 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" />
    </svg>
  )
}

export function ChevronDownIcon({ size = 18, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

export function ChevronLeftIcon({ size = 18, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="m15 5-7 7 7 7" />
    </svg>
  )
}

export function SunIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" />
    </svg>
  )
}

export function MoonIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M20.5 14.3A8.5 8.5 0 0 1 9.7 3.5a8.5 8.5 0 1 0 10.8 10.8Z" />
    </svg>
  )
}

export function MenuIcon({ size = 22, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

export function CloseIcon({ size = 22, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  )
}

export function CheckIcon({ size = 18, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  )
}

export function CheckCircleIcon({ size = 22, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.2 2.8 2.8 5.4-5.7" />
    </svg>
  )
}

export function ShieldIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M12 3 5 6v5.5c0 4.5 3 8 7 9.5 4-1.5 7-5 7-9.5V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

export function AwardIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="12" cy="9" r="5.5" />
      <path d="m8.5 13.5-1 7 4.5-2.5 4.5 2.5-1-7" />
    </svg>
  )
}

export function UsersIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="9" cy="8.5" r="3.2" />
      <path d="M2.8 20c.5-3.5 2.9-5.4 6.2-5.4s5.7 1.9 6.2 5.4" />
      <path d="M16 5.6a3.2 3.2 0 0 1 0 6M17.5 14.9c2.1.6 3.4 2.3 3.7 5.1" />
    </svg>
  )
}

export function SlidersIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M4 7h6M14 7h6M4 17h10M18 17h2" />
      <circle cx="12" cy="7" r="2" />
      <circle cx="16" cy="17" r="2" />
    </svg>
  )
}

export function SparklesIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="m12 3 1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7-4.7-1.8 4.7-1.8L12 3Z" />
      <path d="m18.5 15 .8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" />
    </svg>
  )
}

export function CreditCardIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
      <path d="M2.5 9.5h19M6 15.5h4" />
    </svg>
  )
}

export function BuildingIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M5 21V4.5h9.5V21M14.5 9H20v12H5" />
      <path d="M8 8h3M8 11.5h3M8 15h3M17 12.5h1M17 16h1M2.5 21h19" />
    </svg>
  )
}

export function TrashIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13" />
      <path d="M10 11v5.5M14 11v5.5" />
    </svg>
  )
}

export function RefreshIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M20 11a8 8 0 0 0-14.6-4.6L3.5 8.5" />
      <path d="M3.5 3.5v5h5" />
      <path d="M4 13a8 8 0 0 0 14.6 4.6l1.9-2.1" />
      <path d="M20.5 20.5v-5h-5" />
    </svg>
  )
}

export function AlertIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M12 3.5 21 20H3L12 3.5Z" />
      <path d="M12 9.5v4.5M12 17.5h.01" />
    </svg>
  )
}

export function QuoteIcon({ size = 24, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M9.5 5C5.8 6.5 4 9.2 4 13v6h6.5v-7H7.2c.2-2.4 1.1-4 2.9-5L9.5 5Zm10 0C15.8 6.5 14 9.2 14 13v6h6.5v-7h-3.3c.2-2.4 1.1-4 2.9-5L19.5 5Z" />
    </svg>
  )
}

export function InfoIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5M12 7.7h.01" />
    </svg>
  )
}

export function SpecialtyIcon({
  specialty,
  size = 24,
  className,
}: IconProps & { specialty: Specialty }) {
  switch (specialty) {
    case 'باطنة':
      return (
        <svg {...baseProps(size, className)}>
          <path d="M6 3v5a4 4 0 0 0 8 0V3" />
          <path d="M10 12v2.5a5 5 0 0 0 10 0V11" />
          <circle cx="20" cy="9" r="2" />
        </svg>
      )
    case 'أطفال':
      return (
        <svg {...baseProps(size, className)}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M8.5 10h.01M15.5 10h.01M9 14.5c.9 1.2 1.9 1.8 3 1.8s2.1-.6 3-1.8" />
          <path d="M12 3.5c0-1 .7-1.5 1.5-1.5" />
        </svg>
      )
    case 'أسنان':
      return (
        <svg {...baseProps(size, className)}>
          <path d="M12 3.5c2.5 0 3.2 1.3 4.8 1.3 2 0 3.4 1.8 3.4 4.4 0 3.3-1.4 4.5-2.2 7.1-.7 2.2-1.1 4.2-2.5 4.2-1.4 0-1.2-2.8-1.8-4.4-.3-.9-.8-1.1-1.7-1.1s-1.4.2-1.7 1.1c-.6 1.6-.4 4.4-1.8 4.4-1.4 0-1.8-2-2.5-4.2C5.2 14 3.8 12.8 3.8 9.2c0-2.6 1.4-4.4 3.4-4.4 1.6 0 2.3-1.3 4.8-1.3Z" />
        </svg>
      )
    case 'جلدية':
      return (
        <svg {...baseProps(size, className)}>
          <path d="M6 14c0-3.9 3.1-6.5 6.7-6.5 2.7 0 5.3 1.5 5.3 4.2 0 2.4-1.8 3.6-3.4 3.6-1.4 0-2.3-.8-2.3-2" />
          <path d="M6 14c0 3.3 2.7 6 6 6 1.4 0 2.7-.5 3.7-1.3" />
          <path d="M18.5 4v3M17 5.5h3" />
        </svg>
      )
    case 'عيون':
      return (
        <svg {...baseProps(size, className)}>
          <path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      )
    case 'نساء وتوليد':
      return (
        <svg {...baseProps(size, className)}>
          <circle cx="12" cy="8.5" r="5" />
          <path d="M12 13.5v7M9 17.5h6" />
        </svg>
      )
    case 'عظام':
      return (
        <svg {...baseProps(size, className)}>
          <path d="m8.2 15.8-4-4a3 3 0 1 1 4.2-4.2l5.4 5.4a3 3 0 1 1 4.2 4.2l-4-4" />
          <path d="M15.8 8.2a3 3 0 1 1 4.2-4.2l-4 4M8.2 15.8a3 3 0 1 1-4.2 4.2l4-4" />
          <path d="m9.5 9.5 5 5" />
        </svg>
      )
    case 'قلب':
      return (
        <svg {...baseProps(size, className)}>
          <path d="M20.4 5a5.2 5.2 0 0 0-7.4 0L12 6l-1-1a5.2 5.2 0 0 0-7.4 7.4L12 20.8l8.4-8.4A5.2 5.2 0 0 0 20.4 5Z" />
          <path d="M4.5 12h4l1.5-2.5 2.2 5 1.8-3h5.5" />
        </svg>
      )
    case 'نفسية':
      return (
        <svg {...baseProps(size, className)}>
          <path d="M9 20.5V18a6.5 6.5 0 1 1 6.5-6.5c0 2.6-1.4 4.2-3 5.3v3.7" />
          <path d="M10 10.5c.7-1.2 1.5-1.8 2.5-1.8 1.3 0 2.3.9 2.3 2.1 0 1.1-.7 1.6-1.7 2.2-.8.5-1.1 1-1.1 1.8" />
          <path d="M12 17.5h.01" />
        </svg>
      )
    case 'أنف وأذن وحنجرة':
      return (
        <svg {...baseProps(size, className)}>
          <path d="M7 9a5 5 0 0 1 10 0v2.5a4 4 0 0 1-1.2 2.9c-.9.9-1.3 1.4-1.3 2.4V19a2.5 2.5 0 0 1-5 0" />
          <path d="M10 9a2 2 0 0 1 4 0c0 1.3-1 1.8-2 2.3" />
        </svg>
      )
    default:
      return (
        <svg {...baseProps(size, className)}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 8v8M8 12h8" />
        </svg>
      )
  }
}
