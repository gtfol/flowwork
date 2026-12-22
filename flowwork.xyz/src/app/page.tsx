'use client';

import posthog from 'posthog-js';

if (typeof window !== 'undefined') {
  posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://app.posthog.com',
    loaded: (posthog) => {
      if (process.env.NODE_ENV === 'development') posthog.debug();
    },
  });
}

const captureClick = (name: string) => {
  posthog.capture(name, { action: 'clicked' });
};

export default function Home() {
  return (
    <div className='flex h-full min-h-screen w-full flex-col bg-white lg:h-screen'>
      <div id='nav' className='flex w-full flex-row justify-between px-12 py-8'></div>
      <div
        id='main'
        className='mx-auto flex h-full w-full flex-col items-center justify-center gap-12 sm:px-8 lg:flex-row'
      >
        <div id='hero' className='flex flex-col gap-y-5 px-6 sm:min-w-[24rem] sm:px-0'>
          <img className='h-24 w-24 sm:h-32 sm:w-32' src='/logo.png' />
          <h1 className='text-6xl font-bold text-[#001122] sm:text-7xl'>Flow Work</h1>
          <h2 className='text-xl font-medium text-[#999999]'>
            Cowork with friends in real time,
            <br />
            find your flow, and get sh*t done.
          </h2>
          <a
            href='https://github.com/gtfol/flowwork'
            target='_blank'
            referrerPolicy='no-referrer'
            onClick={() => captureClick('github')}
            className='w-fit whitespace-nowrap rounded-xl bg-electric-blue px-5 py-3 text-lg font-medium text-white hover:bg-electric-blue-accent'
          >
            View on GitHub
          </a>
        </div>
        <div id='demo' className='aspect-auto h-auto w-full sm:w-[40rem]'>
          <video
            loop
            autoPlay
            muted
            playsInline
            onContextMenu={() => false}
            preload='auto'
            className='h-full w-full bg-black object-cover sm:rounded-lg sm:shadow-2xl'
          >
            <source src={'flowwork-demo.mp4'} type='video/mp4' />
          </video>
        </div>
      </div>
      <div id='footer' className='flex w-full flex-grow flex-row items-end justify-between px-12 py-8'>
        <p className='font-medium text-metallic-gray'>
          © 2023{' '}
          <a
            href='https://gtfol.dev'
            target='_blank'
            referrerPolicy='no-referrer'
            className='hover:underline'
            onClick={() => captureClick('gtfol')}
          >
            gtfol
          </a>
        </p>
        <div className='flex flex-row gap-x-4'>
          <a
            target='_blank'
            referrerPolicy='no-referrer'
            href='https://twitter.com/FlowWorkHQ'
            className='font-medium text-metallic-gray hover:underline'
            onClick={() => captureClick('twitter')}
          >
            Twitter
          </a>
        </div>
      </div>
    </div>
  );
}
