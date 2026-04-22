import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col dark:bg-black">
      {/* Hero content */}
      <div className="">
        <h1 className="font-extrabold text-5xl absolute text-white">
          Aitkenvale Youth Website
        </h1>
        <Image
          src="/aya-images/aya-hero-image-scaled.jpeg"
          alt="Adventist Youth Hero Image"
          width={1920}
          height={1080}
        />
      </div>
    </div>
  );
}
