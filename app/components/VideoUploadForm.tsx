import React, { useState } from 'react'
import FileUpload from './FileUpload'
import { apiClient } from '@/lib/api-client'


function VideoUploadForm() {
  const [title, setTitle] = useState<string>("")
  const [description, setDescription] = useState<string>("")
  const [onSuccessRes, setOnSuccessRes] = useState<{ url: string; thumbnail_url: string } | null>(null)
  const [progress, setOnProgress] = useState<number>(0)

  const onSuccess = (res: any) => { setOnSuccessRes(res) }
  console.log("onsuccess res ", onSuccessRes)
  const onProgressUpload = (progress: number) => {
    setOnProgress(progress)
  }
  
  const uploadInDb = async(e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const video_data = {
      title,
      description,
      videoUrl: onSuccessRes?.url ?? "",
      thumbnailUrl: onSuccessRes?.thumbnail_url ?? "",
      control : true
    }
    try {
      const uploadInDbRes =  await apiClient.createVideo(video_data)

      console.log("uploadInDb res ", uploadInDbRes)
      
    } catch (error:any) {
      console.log("Failed to upload video in Db : ", error)
      throw new Error(error)
    }
  }


  return (
    <div>
      <form action="" onSubmit={uploadInDb}>
        <input
          className='border-2'
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className='border-2'
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <FileUpload onSuccess={onSuccess} onProgressUpload={onProgressUpload} fileType='video' />
        <progress value={progress} max={100} />
        <button type='submit' className='text-blue-600'>Publish Video</button>


        <h1 className='mt-96'> cvcedvdvd</h1>
      </form>
    </div>
  )
}

export default VideoUploadForm