import { motion } from 'motion/react';
import { education } from '@/constant';
import { fadeUp, staggerContainer } from '@/lib/animations';
import { CalendarDays, GraduationCap, SparkleIcon } from 'lucide-react';

export function Resume() {
  return (
    <motion.section
      id='resume'
      initial='hidden'
      whileInView='visible'
      viewport={{ once: true, amount: 0.2 }}
      variants={staggerContainer(0.1)}
      className='py-10'
    >
      <motion.p
        variants={fadeUp}
        className='flex w-fit items-center gap-2 rounded-sm border border-neutral-600 px-3 py-1 text-sm text-neutral-300'
      >
        <SparkleIcon aria-hidden='true' className='size-4' /> <span>Resume</span>
      </motion.p>
      <motion.h2
        variants={fadeUp}
        className='mb-8 mt-4 text-3xl font-bold md:text-4xl'
      >
        Education
      </motion.h2>
      {education.map((item) => (
        <motion.article
          key={`${item.institution}-${item.startDate}`}
          variants={fadeUp}
          className='rounded-lg border border-neutral-600 bg-neutral-900 p-6 sm:p-8'
        >
          <div className='mb-5 flex size-12 items-center justify-center rounded-lg border border-neutral-700 bg-neutral-800'>
            <GraduationCap aria-hidden='true' className='size-6 text-neutral-200' />
          </div>
          <p className='text-sm font-medium uppercase tracking-wide text-neutral-400'>
            Degree
          </p>
          <h3 className='mt-2 text-xl font-semibold leading-snug'>{item.title}</h3>
          <p className='mt-2 text-sm text-neutral-300'>School: {item.institution}</p>
          <p className='mt-4 flex items-center gap-2 text-sm text-neutral-400'>
            <CalendarDays aria-hidden='true' className='size-4 shrink-0' />
            <span>Started: {item.startDate} - Ended: {item.endDate}</span>
          </p>
          <p className='mt-5 border-t border-neutral-700 pt-5 text-sm leading-7 text-neutral-300'>
            {item.description}
          </p>
        </motion.article>
      ))}
    </motion.section>
  );
}
