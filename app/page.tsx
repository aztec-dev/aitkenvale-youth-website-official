import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col dark:bg-black">
      {/* Hero content */}
      <div className="flex">
        {/* Hero text */}
        <div className="absolute flex flex-col h-full z-10 md:w-6xl justify-center">
          <h1 className="font-extrabold md:text-9xl text-white text-wrap">
            Aitkenvale Youth Website
          </h1>
          <p className="text-white md:text-7xl">Know. Grow. Show</p>
        </div>
        {/* Hero image */}
        <div className="relative w-full">
          <Image
            src="/aya-images/aya-hero-image-scaled.jpeg"
            alt="Adventist Youth Hero Image"
            width={1920}
            height={1080}
            className="inset-0 h-screen w-full"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-linear-to-r from-black to-transparent"></div>
        </div>
      </div>
    </div>
  );
}
