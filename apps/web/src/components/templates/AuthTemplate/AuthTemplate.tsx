import type { ReactNode } from 'react'
import symbol from '../../../assets/symbol.svg'

export type AuthBanner = {
  desktop: string
  tablet: string
  mobile: string
  alt: string
}

type AuthTemplateProps = {
  banner: AuthBanner
  children: ReactNode
}

// Layout compartilhado pelas telas de autenticação (login e cadastro).
export function AuthTemplate({ banner, children }: AuthTemplateProps) {
  return (
    <main className="relative isolate flex min-h-svh items-center justify-center overflow-hidden px-4 py-14 md:px-15 md:py-20">
      <img
        src={symbol}
        alt=""
        aria-hidden="true"
        className="absolute top-0 left-0 -z-10 w-24 md:w-72 lg:left-[7.4%] lg:w-[407px]"
      />
      <img
        src={symbol}
        alt=""
        aria-hidden="true"
        className="absolute right-0 bottom-0 -z-10 w-24 md:w-72 lg:right-[7.4%] lg:w-[407px]"
      />
      <div className="flex w-full max-w-[648px] flex-col items-center gap-8 rounded-[32px] bg-dark-gray px-4 py-8 md:px-15 md:py-14 lg:max-w-[996px] lg:flex-row lg:justify-between lg:px-[78px]">
        <picture className="shrink-0">
          <source media="(min-width: 1024px)" srcSet={banner.desktop} />
          <source media="(min-width: 768px)" srcSet={banner.tablet} />
          <img src={banner.mobile} alt={banner.alt} className="h-auto max-w-full lg:w-[407px]" />
        </picture>
        <div className="w-full max-w-[479px] lg:max-w-[410px] lg:px-8">{children}</div>
      </div>
    </main>
  )
}
