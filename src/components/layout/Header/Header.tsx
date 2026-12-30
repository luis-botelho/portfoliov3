'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { localizedPath } from '@/lib/i18n'
import styles from './Header.module.scss'

export function Header() {
  const pathname = usePathname()
  const english = pathname === '/en' || pathname.startsWith('/en/')
  const locale = english ? 'en' : 'pt'
  const path = english ? pathname.slice(3) || '/' : pathname
  const [open, setOpen] = useState(false)

  const links = [
    { href: localizedPath(locale, '/#projetos'), label: english ? 'Projects' : 'Projetos' },
    { href: localizedPath(locale, '/sobre'), label: english ? 'About' : 'Sobre' },
    { href: localizedPath(locale, '/artigos'), label: english ? 'Articles' : 'Artigos' },
    { href: localizedPath(locale, '/certificados'), label: english ? 'Certificates' : 'Certificados' },
    { href: localizedPath(locale, '/#contato'), label: english ? 'Contact' : 'Contato' },
  ]

  return (
    <>
      <a className="skip-link" href="#conteudo">
        {english ? 'Skip to content' : 'Pular para o conteúdo'}
      </a>
      <header className={styles.header}>
        <div className={styles.bar}>
          <Link href={localizedPath(locale, '/')} className={styles.brand} onClick={() => setOpen(false)}>
            LUIS FELLYPE BOTELHO<span>.</span>
          </Link>
          <nav
            id="navegacao-principal"
            aria-label={english ? 'Main navigation' : 'Navegação principal'}
            className={`${styles.nav} ${open ? styles.navOpen : ''}`}
          >
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            <a
              className={styles.resume}
              href={`/cv/luis-botelho-${english ? 'resume' : 'curriculo'}.pdf`}
              download
            >
              {english ? 'Resume PDF ↓' : 'Currículo PDF ↓'}
            </a>
            <span
              className={styles.social}
              aria-label={english ? 'Professional profiles' : 'Perfis profissionais'}
            >
              <a href="https://github.com/luis-botelho" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href="https://linkedin.com/in/luis-botelho" target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </span>
          </nav>
          <div className={styles.controls}>
            <nav aria-label={english ? 'Language' : 'Idioma'} className={styles.languages}>
              <Link
                href={path}
                hrefLang="pt-BR"
                lang="pt-BR"
                aria-current={!english ? 'page' : undefined}
                aria-label="Português"
              >
                PT
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href={localizedPath('en', path)}
                hrefLang="en"
                lang="en"
                aria-current={english ? 'page' : undefined}
                aria-label="English"
              >
                EN
              </Link>
            </nav>
            <button
              type="button"
              className={styles.menuButton}
              aria-expanded={open}
              aria-controls="navegacao-principal"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? (english ? 'Close' : 'Fechar') : 'Menu'}
              <span aria-hidden="true">{open ? '×' : '☰'}</span>
            </button>
          </div>
        </div>
      </header>
    </>
  )
}
