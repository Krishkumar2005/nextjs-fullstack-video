import React from 'react'
import { IKVideo } from 'imagekitio-next'
import { IVideo, VIDEO_DIMENSIONS } from "@/models/Video"
import Link from 'next/link'
import { Video } from '@imagekit/next'


export default function VideoComponent({ video }: { video: IVideo }) {
  return (
    <div className="card bg-base-100 shadow hover:shadow-lg transition-all duration-300">
      <figure className="relative px-4 pt-4">
        <Link href={`/videos/${video._id}`}>
          <div
            className="rounded-xl overflow-hidden relative w-full"
            style={{ aspectRatio: "9/16" }}
          >
            {/* <IKVideo
              path={video.videoUrl}
              transformation={[
                {
                  height: 1920,
                  width: 1080
                },
              ]}
              controls={video.controls}
              className="w-full h-full object-cover"
            /> */}
            <Video
            urlEndpoint={process.env.NEXT_PUBLIC_URL_ENDPOINT}
              src={video.videoUrl}
              controls={true}
              width={1920}
              height={1080}
              transformation={[
                {
                  height: 1920,
                  width: 1080
                },
              ]}

            />
          </div>
        </Link>
      </figure>
      <div className="card-body p-4">
        <Link
          href={`/videos/${video._id}`}
          className="hover:opacity-80 transition-opacity"
        >
          <h2 className="card-title text-lg">{video.title}</h2>
        </Link>

        <p className="text-sm text-base-content/70 line-clamp-2">
          {video.description}
        </p>
      </div>
    </div>
  )
}

