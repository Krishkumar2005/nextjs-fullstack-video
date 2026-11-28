import VideoFeed from "./components/VideoFeed";
import { IVideo } from "@/models/Video"


export default function Home() {
  const videos: IVideo[] = [{
    title: "string",
    description: "string",
    videoUrl: "https://ik.imagekit.io/4b7ys2thc/WIN_20240320_13_39_44_Pro_y-n4gyEiB.mp4",
    //thumbnailUrl: "https://ik.imagekit.io/4b7ys2thc/WIN_20240320_13_39_44_Pro_y-n4gyEiB.mp4/ik-thumbnail.jpg",
    controls: true,
    //userId: new ObjectId('6864f083b30fe161530359ec')
  }];

  //Todo
  //make function to get all videos from db and call this function from useEffect

  console.log("Videos", videos)
  return (
    <>
      <VideoFeed key={Date.now()} videos={videos} />
    </>

  );
}
