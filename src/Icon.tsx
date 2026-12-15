const paths = {
  mountain: <><path d="m2 19 7-12 4 6 2-3 7 9H2Z" /><path d="m7 11 2 2 2-2" /></>,
  up: <><path d="m6 12 6-6 6 6" /><path d="M12 6v12" /></>,
  down: <><path d="m6 12 6 6 6-6" /><path d="M12 18V6" /></>,
  comment: <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.4-3.4A7.5 7.5 0 1 1 20 11.5Z" />,
  share: <><path d="M12 15V3m-4 4 4-4 4 4" /><path d="M5 11v9h14v-9" /></>,
  reply: <><path d="m9 5-5 5 5 5" /><path d="M4 10h9a6 6 0 0 1 6 6v2" /></>,
  chevron: <path d="m9 6 6 6-6 6" />,
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  compass: <><circle cx="12" cy="12" r="9" /><path d="m16 8-2.5 5.5L8 16l2.5-5.5L16 8Z" /></>,
  tent: <><path d="m4 19 8-14 8 14H4Z" /><path d="m9 19 3-6 3 6" /></>,
}

type IconProps = {
  name: keyof typeof paths
  size?: 'sm' | 'md' | 'lg'
}

export function Icon({ name, size = 'md' }: IconProps) {
  return (
    <svg className={`icon icon--${size}`} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}
