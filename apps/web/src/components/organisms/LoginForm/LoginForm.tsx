import { useState, type FormEvent } from 'react'
import { Button } from '../../atoms/Button/Button'
import { Checkbox } from '../../atoms/Checkbox/Checkbox'
import { Icon } from '../../atoms/Icon/Icon'
import { TextLink } from '../../atoms/TextLink/TextLink'
import { FormField } from '../../molecules/FormField/FormField'
import { FormHeading } from '../../molecules/FormHeading/FormHeading'
import { SocialLogin, type SocialProvider } from '../../molecules/SocialLogin/SocialLogin'

export type LoginData = {
  login: string
  password: string
  rememberMe: boolean
}

type LoginErrors = {
  login?: string
  password?: string
}

type LoginFormProps = {
  onSubmit: (data: LoginData) => void
  onSocialLogin?: (provider: SocialProvider) => void
}

export function LoginForm({ onSubmit, onSocialLogin }: LoginFormProps) {
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [errors, setErrors] = useState<LoginErrors>({})

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors: LoginErrors = {
      login: login.trim() ? undefined : 'Informe seu email ou usuário.',
      password: password ? undefined : 'Informe sua senha.',
    }
    setErrors(nextErrors)

    if (!nextErrors.login && !nextErrors.password) {
      onSubmit({ login: login.trim(), password, rememberMe })
    }
  }

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <div className="flex w-full flex-col items-center gap-8">
        <form noValidate onSubmit={handleSubmit} className="flex w-full flex-col gap-8">
          <div className="flex flex-col gap-10">
            <FormHeading title="Login" subtitle="Boas-vindas! Faça seu login." />
            <div className="flex flex-col gap-4">
              <FormField
                label="Email ou usuário"
                name="login"
                autoComplete="username"
                placeholder="usuario123"
                value={login}
                onChange={(event) => setLogin(event.target.value)}
                error={errors.login}
              />
              <div className="flex flex-col gap-2">
                <FormField
                  label="Senha"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="******"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  error={errors.password}
                />
                <div className="flex items-start justify-between gap-2">
                  <Checkbox
                    label="Lembrar-me"
                    name="rememberMe"
                    checked={rememberMe}
                    onChange={(event) => setRememberMe(event.target.checked)}
                  />
                  <TextLink to="/forgot-password">Esqueci a senha</TextLink>
                </div>
              </div>
            </div>
          </div>
          <Button type="submit" icon={<Icon name="arrow-forward" size={18} />}>
            Login
          </Button>
        </form>
        <SocialLogin onSelect={onSocialLogin} />
      </div>
      <div className="flex flex-col items-center gap-2">
        <p className="text-sm">Ainda não tem conta?</p>
        <TextLink to="/register" variant="highlight" icon={<Icon name="assignment" size={21} />}>
          Crie seu cadastro!
        </TextLink>
      </div>
    </div>
  )
}
