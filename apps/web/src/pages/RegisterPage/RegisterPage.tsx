import { TextLink } from '../../components/atoms/TextLink/TextLink'

// Página provisória: a tela de cadastro vai usar o AuthTemplate.
export function RegisterPage() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 p-4">
      <h1 className="text-2xl font-semibold">Cadastro</h1>
      <p>Em breve.</p>
      <TextLink to="/login" variant="highlight">
        Faça seu login!
      </TextLink>
    </main>
  )
}
