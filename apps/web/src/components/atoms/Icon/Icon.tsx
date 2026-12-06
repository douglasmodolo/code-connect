import assignmentIcon from '../../../assets/icons/assignment.svg'
import checkIcon from '../../../assets/icons/check.svg'
import githubIcon from '../../../assets/icons/github.svg'
import googleIcon from '../../../assets/icons/google.svg'

export type IconName = 'arrow-forward' | 'assignment' | 'check' | 'github' | 'google'

const imageIcons: Record<Exclude<IconName, 'arrow-forward'>, string> = {
  assignment: assignmentIcon,
  check: checkIcon,
  github: githubIcon,
  google: googleIcon,
}

type IconProps = {
  name: IconName
  size?: number
  className?: string
}

export function Icon({ name, size = 24, className }: IconProps) {
  // No Figma o arrow_forward é um glifo da fonte Material Icons; aqui usamos o
  // mesmo desenho em SVG (Material Icons, Apache 2.0) para herdar a cor do texto.
  if (name === 'arrow-forward') {
    return (
      <svg
        aria-hidden="true"
        data-icon={name}
        className={className}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
      </svg>
    )
  }

  return (
    <img
      src={imageIcons[name]}
      alt=""
      aria-hidden="true"
      data-icon={name}
      className={className}
      height={size}
      style={{ height: size, width: 'auto' }}
    />
  )
}
