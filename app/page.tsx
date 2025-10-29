"use client"

import Cards from "@/components/cards";
import ContactCard from "@/components/contact-card";
import Model from "@/components/model";
import { Canvas } from "@react-three/fiber";

export default function Home() {
  return (
    <div className="h-screen w-screen items-center justify-center bg-color-background font-sans dark:bg-black overflow-x-hidden">
      <header className=" flex flex-row 2xl:mt-10 bg-color-background">
        <div className="flex flex-row">
          <h2 className="text-bold font-space-mono-regular text-2xl ml-5">Full Stack Developer</h2>
          <ul className="flex justify-center 2xl:ml-[790px] xl:ml-[275px] xs:ml-[10px]">
            <li className="px-4 font-space-mono-regular underline"><a href="#">Home</a></li>
            <li className="px-4 font-space-mono-regular underline"><a href="#Projects">Projects</a></li>
            <li className="px-4 font-space-mono-regular underline"><a href="#">Contact</a></li>
          </ul>
        </div>
      </header>


      <hr className="relative w-full top-16 -mt-10 border-color-foreground border border-accent-foreground"></hr>


      <main className="flex h-full w-full max-w max-h flex-col items-center justify-between bg-color-background dark:bg-black sm:items-start">
        <div className="flex flex-col w-full h-full">
          <div className="relative pl-10 size-40 h-20 top-4/6 lg:top-3/4 md:-mt-[5vh]">
            <h1 className="text-color-foreground text-8xl font-bold font-space-mono-regular 2xl:mt-[10vh] xl:mt-[10vh] md:mb-[5vh]">Jared Garcia</h1>
          </div>

          <hr className="relative w-[90%] ml-7 hidden md:block md:ml-10 md:mt-[5vh] 2xl:block 2xl:ml-28 2xl:mt-[10vh] border-color-foreground border border-accent-foreground top-full"></hr>

          <div id="Projects" className="relative top-full -mt-[15vh] md:mt-[5vh] 2xl:mt-[1.5vh] 2xl:mb-[1.5vh]">
            <p className="font-space-mono-regular text-2xl pl-10">Projects</p>
          </div>

          <div className="flex flex-col gap-2 md:flex-row 2xl:flex-row 2xl:gap-10 xl:gap-20 relative ml-4 top-full md:ml-10">
            <Cards title="AI Stock Market Predictor" description="🧠 AI Market Predictor A smart analytics tool that uses real-time data and machine learning to forecast market trends, helping you make confident and informed investment decisions." image="/images/Stock.png" link="https://github.com/Jaredgg4/StockMarketPredictor"/>
            <Cards title="AI Youtube Note Taker" description="🎧 YouTube AI Note-Taker An intelligent Chrome extension that automatically listens, transcribes, and summarizes YouTube videos, turning content into organized, easy-to-review notes." image="/images/Speaker.png" link="https://github.com/Jaredgg4/YoutubeNoteTaker"/>
            <Cards title="AI Bible Chatbot" description="📖 Bible Chatbot An interactive assistant that answers faith-based questions, explains verses, and helps you explore the Bible through natural conversation with AI, provides verses." image="/images/Chat.png" link="https://github.com/Jaredgg4/BibleChatbot"/>
          </div>

        </div> 


        <div className="relative 2xl:-top-2/3 2xl:ml-5 h-20 w-52 xl:-top-[90vh] -top-[91vh] -ml-[18vh] md:ml-[1vh] md:mt-[5vh]">
          <p className="text-color-foreground font-space-mono-regular">I’m a developer with a passion for creating clean, modern digital experiences. I focus on building fast, intuitive interfaces and thoughtful design systems that bring ideas to life.</p>
        </div>
        
        <div className="relative hidden xl:flex flex-row h-auto w-fit 2xl:-top-1/2 left-1/2 xl:-top-[90vh]">
          <p className="font-space-mono-regular text-2xl mr-8">Development</p>
          <ul>
            <li className="font-space-mono-regular mt-1">ReachJS</li>
            <li className="font-space-mono-regular mt-1">NextJS</li>
            <li className="font-space-mono-regular mt-1">React</li>
            <li className="font-space-mono-regular mt-1">NodeJS</li>
            <li className="font-space-mono-regular mt-1">Python</li>
            <li className="font-space-mono-regular mt-1">Java</li>
            <li className="font-space-mono-regular mt-1">SQL</li>
            <li className="font-space-mono-regular mt-1">HTML</li>
            <li className="font-space-mono-regular mt-1">CSS</li>
            <li className="font-space-mono-regular mt-1">JavaScript</li>
            <li className="font-space-mono-regular mt-1">TypeScript</li>
          </ul>
        </div>

        <div className="h-64 w-64 absolute md:-top-100 md:right-100 -top-10 right-5 2xl:-top-[4.5vh] 2xl:right-[8vh]">
            <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
                <ambientLight intensity={2}/>
                <directionalLight position={[10, 10, 10]} intensity={2} />
                <directionalLight position={[-10, -10, -10]} intensity={1} />
                <hemisphereLight intensity={1} />
                <Model position={[0, 0, 0]} />
            </Canvas>
        </div>
      </main>

      <footer className="w-full 2xl:h-20 2xl:mt-[75vh] xl:mt-[110vh] mt-[150vh] dark:bg-black">
        <hr className="relative w-[90%] ml-5 2xl:ml-28 border-color-foreground border border-accent-foreground"></hr>
        <p className="text-color-foreground font-space-mono-regular text-2xl ml-10 mt-[1.5vh] mb-[1.5vh]">Contact</p>
        <div className="flex flex-row gap-2">
          <ContactCard title="Linkedin" link="https://www.linkedin.com/in/jared-garcia-625434286/" />
          <ContactCard title="Github" link="https://github.com/Jaredgg4" />
          <ContactCard title="Email" link="mailto:jg70456898@gmail.com" />
        </div>
      </footer>
    </div>
  );
}