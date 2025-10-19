import Link from "next/link"
import clientPromise from "@/lib/mongodb"
import { notFound } from "next/navigation";
export default async function Page({ params }) {
  const { handle } = await params
  const client = await clientPromise
    const db = client.db("bittree")
    const collection = db.collection("links")
     const item = await collection.findOne({handle: handle})
     if(!item){
      notFound()
     }

  const item2 = {
    "_id": {
      "$oid": "68f3513371eb67e6ed06960e"
    },
    "links": [
      {
        "link": "instagram",
        "linktext": "https://www.instagram.com/sazid____7/"
      },
      {
        "link": "whatsapp",
        "linktext": "https://web.whatsapp.com/"
      }
    ],
    "pic": "https://avatars.githubusercontent.com/u/238822245?s=400&u=487016e6f496139c4e9d327c117a3c982d857f11&v=4",
    "handle": "Sazid"
  }
  return <div className=" flex min-h-screen bg-purple-400 justify-center items-start py-10">
    <div className="photo flex justify-center flex-col items-center gap-4">
      <img src={item.pic} alt="" className="w-32 h-32 rounded-full object-cover" />
      <span className="font-bold text-xl">@{item.handle}</span>
      <span className="desc text-center w-80">{item.desc}</span>
      <div className="links">
        {item.links.map((item, index) => {
          return <Link key={index} href={item.linktext}><div className="bg-purple-100 py-4 shadow-lg px-2 min-w-96 flex justify-center rounded-md my-3">
            {item.link}

          </div></Link>

        })}
      </div>

    </div>

  </div>
}