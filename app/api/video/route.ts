import { authOptions } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import Video, { IVideo, VIDEO_DIMENSIONS } from "@/models/Video";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";


export async function GET() {
    try {
        await connectToDatabase();
        //In Mongoose, .lean() tells Mongoose to skip creating full Mongoose documents 
        // (with methods, virtuals, getters/setters, etc.) and instead return plain JavaScript objects.
        const videos = await Video.find({}).sort({ createdAt: -1 }).lean();

        console.log("get videos : ", videos)

        if (!videos || videos.length === 0) {
            return NextResponse.json(
                { message: "No videos found", videos: [] },
                { status: 404 }
            )
        }

        return NextResponse.json(
            { message: "Videos fetched successfully", videos: videos },
            { status: 200 }
        )
    } catch (error: any) {
        console.error("Error in GET /api/video: ", error);
        return NextResponse.json(
            { message: "Error fetching videos", error: error.message },
            { status: 500 }
        )
    }
}

export async function POST(request: NextRequest) {
    try {

        const session = await getServerSession(authOptions);
        if(!session){
            return NextResponse.json(
                { message: "Unauthorized" },
                { status: 401 }
            )
        }

        await connectToDatabase();

        const body : IVideo = await request.json();

        if(!body.title || !body.description || !body.videoUrl || !body.thumbnailUrl){
            return NextResponse.json(
                { message: "Title, description and videoUrl are required" },
                { status: 400 }
            )
        }

        const videoData = {
            ...body,
            controls: body?.controls ?? true,
            transformation: {
                height: VIDEO_DIMENSIONS.height,
                width: VIDEO_DIMENSIONS.width,
                quality: body.transformation?.quality ?? 100 //ye imagekit me upload karne ke baad aayega
            }
        }

        const newVideo = await Video.create(videoData)

        console.log(newVideo)
        return NextResponse.json(
            {message: "Video uploaded Successfully", newVideo: newVideo},
            {status: 200}
        )

    } catch (error: any) {
        console.error("Error in POST /api/video: ", error);
        return NextResponse.json(
            { message: "Error uploading video", error: error.message },
            { status: 500 }
        )

    }
}