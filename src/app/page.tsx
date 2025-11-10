import Image from 'next/image'
import { ModeToggle } from './_components/mode-toggle'

export default function Home() {
  return (
    <main className="">
      
      <section id='intro' className='space-y-6 py-8 md:py-12 lg:py-32'>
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
