import { IVideo } from "@/models/Video"
import {IKVideo} from "imagekitio-next"

export type VideoFormData = Omit<IVideo, "_id">

type FetchOptions = {
    method? : "GET" | "POST" | "PUT" | "DELETE" 
    body? : any
    headers? : Record<string,string>
}

class ApiClient{
    private async fetch<T>(
        endPoint: string,
        options: FetchOptions = {}
    ): Promise<T>{
        const {method = "GET", body = undefined, headers = {}} = options 

        const defaultHeaders = {
            "Content-Type": "application/json",
            ...headers
        }

        const apiRes = await fetch(`/api${endPoint}`, {
            method,
            headers: defaultHeaders,
            body: JSON.stringify(body)
        })

        console.log("api response : ", apiRes)
        if(!apiRes.ok){
            const error = await apiRes.text()
            throw new Error(error)
        }

        return await apiRes.json()
    }

    async getVideos(){
        return this.fetch("/video")
    }

    async createVideo(videoData: VideoFormData){
        return this.fetch("/video", {
            method: "POST",
            body: videoData
        })
    }
}

// const apiClient = new ApiClient();
// export default apiClient;

export const apiClient = new ApiClient()