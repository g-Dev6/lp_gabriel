'use client';
import { Fragment } from 'react';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import Image from 'next/image';

const Separator = ({ className = '' }: { className?: string }) => (
    <hr className={className} />
);

const content = [
    {
        id: 1,
        title: '2018',
        episodes: [
            { id: 1, title: 'Estudando no SENAC' },
            { id: 2, title: 'Primeiro contato com PHP' },
            { id: 3, title: 'Algoritimos em C#' },
            { id: 4, title: 'HTML e CSS básico' },
            { id: 5, title: 'Sempre estudando e se aprimorando' },
        ],
    },
    {
        id: 2,
        title: '2020',
        episodes: [
            { id: 1, title: 'Formado e primeiro contato com mercado de trabalho' },
            { id: 2, title: 'Aprendendo Linux e começando a desenvoler automatizações em Bash' },
            { id: 3, title: 'Estudando JavaScript e React.js' },
            { id: 4, title: 'Iniciando estudos em Laravel' },
        ],
    },
    {
        id: 3,
        title: '2022',
        episodes: [
            { id: 1, title: 'Primeira oportunidade como dev atuando com Laravel' },
            { id: 2, title: 'Primeiro contato com Docker e aprendendo sobre mais virtualização' },
            { id: 3, title: 'Conhecendo o TailwindCSS' },
            { id: 4, title: 'Dominando Linux e conhecendo outras Distros' },
            { id: 5, title: 'Primeiro contato com Postman' },
            { id: 6, title: 'Dominando o protocolo HTTP' },
            { id: 7, title: 'Criando APIS estruturadas com padroes REST-Full' },
            { id: 8, title: 'Alimentando meu github com projetos pessoais' },
        ],
    },
    {
        id: 4,
        title: '2023 & 2024',
        episodes: [
            { id: 1, title: 'Nova oportunidade atuando como Dev...' },
            { id: 2, title: 'Conhecendo sobre segurança da informação (RedTeam)' },
            { id: 3, title: 'Realização dos primeiros CTFS ' },
            { id: 4, title: 'Atuei em um e-Commerce com C# e ASP .NET' },
            { id: 5, title: 'Iniciando estudos em Next.js' },
            { id: 6, title: 'Estudando sobre Cloud Computing e AWS' },
            { id: 7, title: 'Tabralhando com práticas DevOps e CI/CD' },
            { id: 8, title: 'Primeiro contato com Arduino' },
            { id: 9, title: 'Sempre estudando e se aprimorando...' },
        ],
    },
    {
        id: 5,
        title: 'Livros que constituem minha base de conhecimento',
        episodes: [],
    },
];

function FeatureSection() {
    return (
        <section
            id='feature'
            className='bg-slate-50 dark:bg-transparent container mx-auto space-y-6 py-8 md:py-12 lg:py-24'
        >
            <div className='mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center'>
                <h2 className='font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl'>
                    Tech Stack
                </h2>
                <p className='max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7'>
                    Abaixo as tecnologias que eu trabalho
                </p>
            </div>

            <div className='mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3'>
                <div className='relative overflow-hidden rounded-lg border bg-background p-2'>
                    <div className='flex h-[180px] flex-col justify-between rounded-md p-6'>
                        <svg viewBox='0 0 24 24' className='h-12 w-12 fill-current'>
                            <path d='M11.572 0c-.176 0-.31.001-.358.007a19.76 19.76 0 0 1-.364.033C7.443.346 4.25 2.185 2.228 5.012a11.875 11.875 0 0 0-2.119 5.243c-.096.659-.108.854-.108 1.747s.012 1.089.108 1.748c.652 4.506 3.86 8.292 8.209 9.695.779.25 1.6.422 2.534.525.363.04 1.935.04 2.299 0 1.611-.178 2.977-.577 4.323-1.264.207-.106.247-.134.219-.158-.02-.013-.9-1.193-1.955-2.62l-1.919-2.592-2.404-3.558a338.739 338.739 0 0 0-2.422-3.556c-.009-.002-.018 1.579-.023 3.51-.007 3.38-.01 3.515-.052 3.595a.426.426 0 0 1-.206.214c-.075.037-.14.044-.495.044H7.81l-.108-.068a.438.438 0 0 1-.157-.171l-.05-.106.006-4.703.007-4.705.072-.092a.645.645 0 0 1 .174-.143c.096-.047.134-.051.54-.051.478 0 .558.018.682.154.035.038 1.337 1.999 2.895 4.361a10760.433 10760.433 0 0 0 4.735 7.17l1.9 2.879.096-.063a12.317 12.317 0 0 0 2.466-2.163 11.944 11.944 0 0 0 2.824-6.134c.096-.66.108-.854.108-1.748 0-.893-.012-1.088-.108-1.747-.652-4.506-3.859-8.292-8.208-9.695a12.597 12.597 0 0 0-2.499-.523A33.119 33.119 0 0 0 11.573 0zm4.069 7.217c.347 0 .408.005.486.047a.473.473 0 0 1 .237.277c.018.06.023 1.365.018 4.304l-.006 4.218-.744-1.14-.746-1.14v-3.066c0-1.982.01-3.097.023-3.15a.478.478 0 0 1 .233-.296c.096-.05.13-.054.5-.054z' />
                        </svg>
                        <div className='space-y-2'>
                            <h3 className='font-bold'>Next.js 14</h3>
                            <p className='text-sm text-muted-foreground'>
                                App dir, Routing, Layouts, Loading UI e API routes.
                            </p>
                        </div>
                    </div>
                </div>

                <div className='relative overflow-hidden rounded-lg border bg-background p-2'>
                    <div className='flex h-[180px] flex-col justify-between rounded-md p-6'>
                        <svg viewBox='0 0 24 24' className='h-12 w-12 fill-current'>
                            <path d='M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38a2.167 2.167 0 0 0-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44a23.476 23.476 0 0 0-3.107-.534A23.892 23.892 0 0 0 12.769 4.7c1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442a22.73 22.73 0 0 0-3.113.538 15.02 15.02 0 0 1-.254-1.42c-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87a25.64 25.64 0 0 1-4.412.005 26.64 26.64 0 0 1-1.183-1.86c-.372-.64-.71-1.29-1.018-1.946a25.17 25.17 0 0 1 1.013-1.954c.38-.66.773-1.286 1.18-1.868A25.245 25.245 0 0 1 12 8.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933a25.952 25.952 0 0 0-1.345-2.32zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493a23.966 23.966 0 0 0-1.1-2.98c.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98a23.142 23.142 0 0 0-1.086 2.964c-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39a25.819 25.819 0 0 0 1.341-2.338zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143a22.005 22.005 0 0 1-2.006-.386c.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295a1.185 1.185 0 0 1-.553-.132c-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z' />
                        </svg>
                        <div className='space-y-2'>
                            <h3 className='font-bold'>React 18</h3>
                            <p className='text-sm text-muted-foreground'>
                                Server e Client Components. Uso de Hooks.
                            </p>
                        </div>
                    </div>
                </div>

                <div className='relative overflow-hidden rounded-lg border bg-background p-2'>
                    <div className='flex h-[180px] flex-col justify-between rounded-md p-6'>
                        <svg viewBox='0 0 24 24' className='h-12 w-12 fill-current'>
                            <path d='M0 12C0 5.373 5.373 0 12 0c4.873 0 9.067 2.904 10.947 7.077l-15.87 15.87a11.981 11.981 0 0 1-1.935-1.099L14.99 12H12l-8.485 8.485A11.962 11.962 0 0 1 0 12Zm12.004 12L24 12.004C23.998 18.628 18.628 23.998 12.004 24Z' />
                        </svg>
                        <div className='space-y-2'>
                            <h3 className='font-bold'>Database</h3>
                            <p className='text-sm text-muted-foreground'>
                                ORM usando Prisma publicados no PlanetScale.
                            </p>
                        </div>
                    </div>
                </div>

                <div className='relative overflow-hidden rounded-lg border bg-background p-2'>
                    <div className='flex h-[180px] flex-col justify-between rounded-md p-6'>
                        <svg viewBox='0 0 24 24' className='h-12 w-12 fill-current'>
                            <path d='M23.642 5.43a.364.364 0 01.014.1v5.149c0 .135-.073.26-.189.326l-4.323 2.49v4.934a.378.378 0 01-.188.326L9.93 23.949a.316.316 0 01-.066.027c-.008.002-.016.008-.024.01a.348.348 0 01-.192 0c-.011-.002-.02-.008-.03-.012-.02-.008-.042-.014-.062-.025L.533 18.755a.376.376 0 01-.189-.326V2.974c0-.033.005-.066.014-.098.003-.012.01-.02.014-.032a.369.369 0 01.023-.058c.004-.013.015-.022.023-.033l.033-.045c.012-.01.025-.018.037-.027.014-.012.027-.024.041-.034H.53L5.043.05a.375.375 0 01.375 0L9.93 2.647h.002c.015.01.027.021.04.033l.038.027c.013.014.02.03.033.045.008.011.02.021.025.033.01.02.017.038.024.058.003.011.01.021.013.032.01.031.014.064.014.098v9.652l3.76-2.164V5.527c0-.033.004-.066.013-.098.003-.01.01-.02.013-.032a.487.487 0 01.024-.059c.007-.012.018-.02.025-.033.012-.015.021-.03.033-.043.012-.012.025-.02.037-.028.014-.01.026-.023.041-.032h.001l4.513-2.598a.375.375 0 01.375 0l4.513 2.598c.016.01.027.021.042.031.012.01.025.018.036.028.013.014.022.03.034.044.008.012.019.021.024.033.011.02.018.04.024.06.006.01.012.021.015.032zm-.74 5.032V6.179l-1.578.908-2.182 1.256v4.283zm-4.51 7.75v-4.287l-2.147 1.225-6.126 3.498v4.325zM1.093 3.624v14.588l8.273 4.761v-4.325l-4.322-2.445-.002-.003H5.04c-.014-.01-.025-.021-.04-.031-.011-.01-.024-.018-.035-.027l-.001-.002c-.013-.012-.021-.025-.031-.04-.10-.011-.021-.022-.028-.036h-.002c-.008-.014-.013-.031-.02-.047-.006-.016-.014-.027-.018-.043a.49.49 0 01-.008-.057c-.002-.014-.006-.027-.006-.041V5.789l-2.18-1.257zM5.23.81L1.47 2.974l3.76 2.164 3.758-2.164zm1.956 13.505l2.182-1.256V3.624l-1.58.91-2.182 1.255v9.435zm11.581-10.95l-3.76 2.163 3.76 2.163 3.759-2.164zm-.376 4.978L16.21 7.087 14.63 6.18v4.283l2.182 1.256 1.58.908zm-8.65 9.654l5.514-3.148 2.756-1.572-3.757-2.163-4.323 2.489-3.941 2.27z' />
                        </svg>
                        <div className='space-y-2'>
                            <h3 className='font-bold'>Laravel</h3>
                            <p className='text-sm text-muted-foreground'>
                                Backend robusto com Eloquent, Blade, Queues e API RESTful.
                            </p>
                        </div>
                    </div>
                </div>

                <div className='relative overflow-hidden rounded-lg border bg-background p-2'>
                    <div className='flex h-[180px] flex-col justify-between rounded-md p-6'>
                        <svg viewBox='0 0 24 24' className='h-12 w-12 fill-current'>
                            <path d='M17.61.455a3.41 3.41 0 0 0-3.41 3.41 3.41 3.41 0 0 0 3.41 3.41 3.41 3.41 0 0 0 3.41-3.41 3.41 3.41 0 0 0-3.41-3.41zM12.92.8C8.923.777 5.137 2.941 3.148 6.451a4.5 4.5 0 0 1 .26-.007 4.92 4.92 0 0 1 2.585.737A8.316 8.316 0 0 1 12.688 3.6 4.944 4.944 0 0 1 13.723.834 11.008 11.008 0 0 0 12.92.8zm9.226 4.994a4.915 4.915 0 0 1-1.918 2.246 8.36 8.36 0 0 1-.273 8.303 4.89 4.89 0 0 1 1.632 2.54 11.156 11.156 0 0 0 .559-13.089zM3.41 7.932A3.41 3.41 0 0 0 0 11.342a3.41 3.41 0 0 0 3.41 3.409 3.41 3.41 0 0 0 3.41-3.41 3.41 3.41 0 0 0-3.41-3.41zm2.027 7.866a4.908 4.908 0 0 1-2.915.358 11.1 11.1 0 0 0 7.991 6.698 11.234 11.234 0 0 0 2.422.249 4.879 4.879 0 0 1-.999-2.85 8.484 8.484 0 0 1-.836-.136 8.304 8.304 0 0 1-5.663-4.32zm11.405.928a3.41 3.41 0 0 0-3.41 3.41 3.41 3.41 0 0 0 3.41 3.41 3.41 3.41 0 0 0 3.41-3.41 3.41 3.41 0 0 0-3.41-3.41z' />
                        </svg>
                        <div className='space-y-2'>
                            <h3 className='font-bold'>Linux</h3>
                            <p className='text-sm text-muted-foreground'>
                                Servidores Ubuntu, CLI, Docker e deploy com PM2.
                            </p>
                        </div>
                    </div>
                </div>

                <div className='relative overflow-hidden rounded-lg border bg-background p-2'>
                    <div className='flex h-[180px] flex-col justify-between rounded-md p-6'>
                        <svg viewBox='0 0 24 24' className='h-12 w-12 fill-current'>
                            <path d='M3.414 0h17.172l-8.586 14.146zM0 3.414l10.146 10.146 10.146-10.146h-20.292zM24 20.586l-10.146-10.146-10.146 10.146v-20.172h20.292z' />
                        </svg>
                        <div className='space-y-2'>
                            <h3 className='font-bold'>C#</h3>
                            <p className='text-sm text-muted-foreground'>
                                .NET Core, APIs REST, Entity Framework e Blazor.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className='mx-auto text-center md:max-w-[58rem]'>
                <p className='leading-normal text-muted-foreground sm:text-lg sm:leading-7 mb-4'>
                    Um pouco da minha historia de aprendizado e evolução como desenvolvedor:
                </p>
                <Accordion type='single' collapsible className='w-full'>
                    {content.map((item) => (
                        <AccordionItem value={`item-${item.id}`} key={item.id}>
                            <AccordionTrigger>
                                <div className='space-y-1 text-left'>
                                    <h4 className='text-sm font-medium leading-none'>
                                        {item.title}
                                    </h4>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className='text-left'>
                                {item.id === 5 ? (
                                    <div className='flex flex-wrap justify-center gap-4'>
                                        <Image
                                            src="/livro_1.jpg"
                                            alt="Livro 1"
                                            width={150}
                                            height={200}
                                            className="object-cover rounded-md"
                                        />
                                        <Image
                                            src="/livro_2.jpg"
                                            alt="Livro 2"
                                            width={150}
                                            height={200}
                                            className="object-cover rounded-md"
                                        />
                                        <Image
                                            src="/livro_3.jpg"
                                            alt="Livro 3"
                                            width={150}
                                            height={200}
                                            className="object-cover rounded-md"
                                        />
                                        <Image
                                            src="/livro_4.jpg"
                                            alt="Livro 3"
                                            width={150}
                                            height={200}
                                            className="object-cover rounded-md"
                                        />
                                        <Image
                                            src="/livro_5.jpg"
                                            alt="Livro 3"
                                            width={150}
                                            height={200}
                                            className="object-cover rounded-md"
                                        />
                                    </div>
                                ) : (
                                    item.episodes.map((episode, index) => (
                                        <Fragment key={episode.id}>
                                            <div className='text-sm'>
                                                <li>{episode.title}</li>
                                            </div>
                                            {index < item.episodes.length - 1 && <Separator className='my-2' />}
                                        </Fragment>
                                    ))
                                )}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    );
}

export default FeatureSection;
