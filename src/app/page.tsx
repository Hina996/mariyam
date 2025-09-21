import Image from "next/image";

const Home = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to My Next.js 15 Website</h1>
      <p className="mb-6 text-lg">This is a simple homepage built with Next.js and Tailwind CSS.</p>
      <Image
        src="/hero.jpg"
        alt="Hero Image"
        width={600}
        height={400}
        className="mx-auto rounded-lg shadow-lg"
      />
    </div>
  );
};

export default Home;
