/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { useSystemConfig } from '@/hooks/use-system-config'
import { Skeleton } from '@/components/ui/skeleton'

type AuthLayoutProps = {
  children: React.ReactNode
}

/**
 * 认证页面布局组件
 * 提供与主页风格一致的背景效果和布局
 */
export function AuthLayout({ children }: AuthLayoutProps) {
  const { t } = useTranslation()
  const { systemName, logo, loading } = useSystemConfig()

  return (
    <div className='relative grid h-svh max-w-none overflow-hidden'>
      {/* 渐变背景 - 与主页Hero保持一致 */}
      <div
        aria-hidden
        className='pointer-events-none absolute inset-0 -z-10 opacity-30 dark:opacity-[0.15]'
        style={{
          background: [
            'radial-gradient(ellipse 60% 50% at 20% 20%, oklch(0.72 0.18 250 / 80%) 0%, transparent 70%)',
            'radial-gradient(ellipse 50% 40% at 80% 15%, oklch(0.65 0.15 200 / 60%) 0%, transparent 70%)',
            'radial-gradient(ellipse 40% 35% at 40% 80%, oklch(0.70 0.12 280 / 40%) 0%, transparent 70%)',
          ].join(', '),
        }}
      />
      
      {/* 网格图案背景 - 与主页Hero保持一致 */}
      <div
        aria-hidden
        className='absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_30%,black_20%,transparent_100%)] bg-[size:4rem_4rem] opacity-[0.08]'
      />

      {/* Logo 链接 */}
      <Link
        to='/'
        className='absolute top-4 left-4 z-10 flex items-center gap-2 transition-all hover:opacity-80 sm:top-8 sm:left-8'
      >
        <div className='relative h-8 w-8'>
          {loading ? (
            <Skeleton className='absolute inset-0 rounded-full' />
          ) : (
            <img
              src={logo}
              alt={t('Logo')}
              className='h-8 w-8 rounded-full object-cover shadow-sm'
            />
          )}
        </div>
        {loading ? (
          <Skeleton className='h-6 w-24' />
        ) : (
          <h1 className='text-xl font-medium tracking-tight'>{systemName}</h1>
        )}
      </Link>

      {/* 主内容区域 */}
      <div className='container flex min-h-full items-center pt-16 sm:pt-0'>
        <div className='mx-auto flex w-full flex-col justify-center px-4 py-8 sm:w-[480px] sm:p-8'>
          {/* 卡片式容器 - 玻璃拟态效果 */}
          <div
            className='landing-animate-scale-in group relative overflow-hidden rounded-3xl border border-border/40 bg-gradient-to-br from-card/95 via-card/90 to-card/80 p-8 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05),0_2px_4px_-2px_rgba(0,0,0,0.05),0_10px_40px_rgba(0,0,0,0.06)] backdrop-blur-xl transition-all duration-300 hover:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.08),0_2px_4px_-2px_rgba(0,0,0,0.05),0_20px_60px_rgba(0,0,0,0.08)] dark:border-border/20 dark:from-card/80 dark:via-card/70 dark:to-card/60'
            style={{ animationDelay: '100ms' }}
          >
            {/* 卡片顶部装饰线 */}
            <div className='pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent' />
            
            {/* 卡片内容 */}
            <div className='relative z-10'>
              {children}
            </div>

            {/* 底部渐变光晕 */}
            <div
              aria-hidden
              className='pointer-events-none absolute -bottom-20 -right-20 h-40 w-40 rounded-full opacity-10 blur-3xl'
              style={{
                background: 'radial-gradient(circle, oklch(0.65 0.15 200 / 60%) 0%, transparent 70%)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}