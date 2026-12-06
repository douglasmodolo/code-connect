type FormHeadingProps = {
  title: string
  subtitle: string
}

export function FormHeading({ title, subtitle }: FormHeadingProps) {
  return (
    <header className="flex w-full flex-col gap-6">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="text-lg">{subtitle}</p>
    </header>
  )
}
