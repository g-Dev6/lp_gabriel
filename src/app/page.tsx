import Image from 'next/image'
import { ModeToggle } from './_components/mode-toggle'
import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'

export default function Home() {
  return (
    <main className="">

      <section id='intro' className='space-y-6 py-8 md:py-12 lg:py-32 relative'>
        <svg
          viewBox='0 0 1024 1024'
          className='
      absolute -z-10 
      w-[60vw] h-[60vw] max-w-[16rem] max-h-[16rem]
      sm:w-[70vw] sm:h-[70vw] sm:max-w-[24rem] sm:max-h-[24rem]
      md:w-[80vw] md:h-[80vw] md:max-w-[40rem] md:max-h-[40rem]
      lg:w-[90vw] lg:h-[90vw] lg:max-w-[54rem] lg:max-h-[54rem]
      left-1/2 top-1/2 
      -translate-x-1/2 -translate-y-1/2
      [mask-image:radial-gradient(closest-side,white,transparent)]
    '
          aria-hidden='true'
        >
          <circle r="512" cx="512" cy="512" fill="url(#759c1415-0410-454c-8f7c-9a820de03641)" fill-opacity="0.7" />
          <defs>
            <radialGradient id="759c1415-0410-454c-8f7c-9a820de03641">
              <stop stopColor="#7775D6" />
              <stop offset="1" stopColor="#E935C1" />
            </radialGradient>
          </defs>
        </svg>
        <div className="container flex max-w-[100%] flex-col items-center text-center gap-4">
          <span className='rounded-2xl bg-muted px-4 py-1.5 text-sm font-medium flex items-center'>
            Desenvolvedor Full Stack - Laravel & NextJS
            <ModeToggle />
          </span>
          <h1 className='font-heading text-4xl md:text-6xl lg:text-7xl'>
            Olá, eu sou Gabriel Santana
            <br />
            Desenvolvedor Full-<span className='text-primary'>Stack</span>
          </h1>
          <p className='max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8'>
            Sou um desenvolvedor full-stack apaixonado por criar soluções web eficientes e escaláveis. Com experiência em <span className='text-primary'>Laravel & Next.js</span>, estou sempre em busca de novos desafios para aprimorar minhas habilidades e contribuir para projetos inovadores.
          </p>
          <div className='space-x-4'>
            <a href='#feature' className='bg-primary py-2 px-4 text-md text-white rounded shadow-lg font-bold'>Veja meus projetos</a>
            <a href='#faq' className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}>Contato</a>
          </div>
        </div>
        <h1 className='text-primary'>Gabriel LP</h1>
      </section>

      <section id='about'>
        <h1 className='text-primary'>Sobre</h1>
      </section>

      <section id='feature'>
        <h1 className='text-primary'>Tech Stack</h1>
      </section>

      <section id='stacks'>
        <h1 className='text-primary'>Languages</h1>
      </section>

      <section id='faq'>
        <h1 className='text-primary'>faq</h1>
      </section>


    </main>
  )
}
