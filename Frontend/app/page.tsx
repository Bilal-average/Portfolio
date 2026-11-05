import { Moon } from "pixelarticons/react";

export default function Home() {
  return (
    <main className="min-h-screen bg-foreground p-6 md:p-12">
      <div className="relative w-full h-[calc(100vh-3rem)] md:h-[calc(100vh-6rem)] border-0 bg-background rounded-2xl overflow-hidden flex flex-col md:flex-row">
        <div className="absolute inset-0 bg-dot-matrix opacity-30 pointer-events-none" />
        <section className="flex-1 p-8 flex flex-col relative z-10">
          <Moon width={64} height={64} className="text-foreground"></Moon>
          <div>
            <h1 className="font-pixel  text-7xl">Bilal Nour</h1>
            <p className="font-pixel text-2xl mt-4 w-[60%]">
              Building the best website I can, so that one day they can be pixel
              perfect.
            </p>
          </div>
          <div className="flex-self-end"></div>

          <div className="icons"></div>
        </section>
        <section
          className="relative z-10 flex-1 h-full min-h-0 p-8 flex flex-col w-full overflow-y-auto
          [&::-webkit-scrollbar]:w-1
          [&::-webkit-scrollbar-track]:bg-gray-200 
          [&::-webkit-scrollbar-thumb]:bg-blue-500 
          [&::-webkit-scrollbar-thumb]:border-4 
          [&::-webkit-scrollbar-thumb]:border-solid 
          [&::-webkit-scrollbar-thumb]:border-gray-200 
          [&::-webkit-scrollbar-thumb]:bg-clip-padding"
        >
          <div className="w-[90%]">
            <p className="font-pixel text-3xl mt-4 w-full ">
              I started my programming journey back in 2023 where as a student i
              felt it would be interesting to learn a skill that would allow me
              to create amazing and unique projects, with a limitless amount of
              creativity. I was drawn to web dev as unlike other forms of
              programming it is much more visual (at least the front-end).
            </p>
            <p className="font-pixel text-3xl mt-4 w-full ">
              This is my portfolio and honestly the real start of my journey i
              hope to fill this page with all the cool projects i do across as
              the many languages i will learn ( not Prolog ).
            </p>
            <p className="font-pixel text-3xl mt-4 w-full ">
              I am currently a student studying at Leiden university who
              competes competitively in track and field. i major in data science
              and artificial intelligence. Thank you for reading and i hope you
              like some of the cool projects i have done.
            </p>
            <div className="h-375 border-2 shrink-0 border-dashed border-gray-400 p-4 rounded-lg flex items-center justify-center bg-gray-50/50">
              <span className="text-gray-500">
                Content is now 1500px tall. Scroll down to see your custom
                square scrollbar.
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
