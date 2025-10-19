"use client"
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [text, setText] = useState("")
  const createTree = () => {
    router.push(`/generate?handle=${text}`)


  }
  return (
    <main>
      <section className="bg-[#254f1a] min-h-[100vh] grid grid-cols-2">
        <div className="flex items-center justify-center flex-col ml-[10vw] gap-7">
          <p className="text-yellow-500 font-bold text-8xl">A link in bio built for you.</p>
          <p className="text-yellow-500 text-xl">Join 50M+ people using Linktree for their link in bio. One link to
            help you share everything you create, curate and sell from your
            Instagram, TikTok, YouTube, Twitch, Twitch, and other social media profiles.
          </p>
          <div className="input flex gap-2 mr-[42vh]">
            <input value={text} onChange={(e) => setText(e.target.value)} className="bg-white px-2 py-2 focus:outline-green-800 rounded-md" type="text" placeholder="Enter your Handle" />
            <button onClick={() => createTree()} className="bg-pink-300 rounded-full px-4 py-4 font-semibold">Claim Your Linktree</button>

          </div>
        </div>
        <div className="flex items-center justify-center flex-col mr-[10vw]">
          <img src="/home.png" alt="homepage image" />
        </div>

      </section>
      <section className="bg-red-500 min-h-[100vh]"></section>
    </main>
  );
}
