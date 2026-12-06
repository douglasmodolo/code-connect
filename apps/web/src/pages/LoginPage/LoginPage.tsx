import loginDesktop from '../../assets/banners/login-desktop.png'
import loginMobile from '../../assets/banners/login-mobile.png'
import loginTablet from '../../assets/banners/login-tablet.png'
import { LoginForm, type LoginData } from '../../components/organisms/LoginForm/LoginForm'
import { AuthTemplate, type AuthBanner } from '../../components/templates/AuthTemplate/AuthTemplate'

const banner: AuthBanner = {
  desktop: loginDesktop,
  tablet: loginTablet,
  mobile: loginMobile,
  alt: 'CodeConnect: pessoa programando em um notebook, cercada por telas conectadas',
}

export function LoginPage() {
  function handleSubmit(_data: LoginData) {
    // TODO: chamar a API quando existir o endpoint de autenticação.
  }

  return (
    <AuthTemplate banner={banner}>
      <LoginForm onSubmit={handleSubmit} />
    </AuthTemplate>
  )
}
