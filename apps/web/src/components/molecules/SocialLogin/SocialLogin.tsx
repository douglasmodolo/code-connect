import { Icon } from '../../atoms/Icon/Icon'

export type SocialProvider = 'github' | 'google'

type SocialLoginProps = {
  onSelect?: (provider: SocialProvider) => void
}

const providers: { id: SocialProvider; label: string; iconSize: number }[] = [
  { id: 'github', label: 'Github', iconSize: 32 },
  { id: 'google', label: 'Gmail', iconSize: 28 },
]

export function SocialLogin({ onSelect }: SocialLoginProps) {
  return (
    <div className="flex w-full flex-col items-center gap-2">
      <div className="flex w-full items-center gap-4 text-sm before:h-px before:flex-1 before:bg-medium-gray after:h-px after:flex-1 after:bg-medium-gray">
        <p>ou entre com outras contas</p>
      </div>
      <div className="flex items-center justify-center gap-6">
        {providers.map((provider) => (
          <button
            key={provider.id}
            type="button"
            onClick={() => onSelect?.(provider.id)}
            className="flex cursor-pointer flex-col items-center gap-1 text-label focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight-green"
          >
            <Icon name={provider.id} size={provider.iconSize} />
            {provider.label}
          </button>
        ))}
      </div>
    </div>
  )
}
